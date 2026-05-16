"""
FruitFreshness AI backend with explicit model reconstruction for state_dict .pth files.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import io
import logging

import torch
import torchvision.transforms as transforms
from torchvision import models
from torch import nn
from PIL import Image

from config import ACTIVE_MODEL, MODELS, FRUIT_CLASSES, PREPROCESSING, ALLOWED_EXTENSIONS

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

DEVICE = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
CURRENT_MODEL_NAME = ACTIVE_MODEL
model = None
model_info = None

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=PREPROCESSING['mean'],
        std=PREPROCESSING['std']
    )
])


def build_model(model_name):
    """Create the architecture expected by each saved state dict."""
    num_classes = len(FRUIT_CLASSES)

    if model_name == 'efficientnet':
        network = models.efficientnet_b0(weights=None)
        in_features = network.classifier[1].in_features
        network.classifier[1] = nn.Linear(in_features, num_classes)
        return network

    if model_name == 'mobilenet':
        network = models.mobilenet_v2(weights=None)
        in_features = network.classifier[1].in_features
        network.classifier[1] = nn.Linear(in_features, num_classes)
        return network

    raise ValueError(f'Unsupported model name: {model_name}')


def load_model(model_name='efficientnet'):
    """Load the specified trained model."""
    global model, model_info, CURRENT_MODEL_NAME

    try:
        if model_name not in MODELS:
            logger.error("Unknown model: %s", model_name)
            return False

        model_config = MODELS[model_name]
        model_path = model_config['path']

        if not os.path.exists(model_path):
            logger.error("Model not found at %s", model_path)
            return False

        loaded_obj = torch.load(model_path, map_location=DEVICE)

        if isinstance(loaded_obj, dict):
            network = build_model(model_name)
            network.load_state_dict(loaded_obj)
            model = network
        else:
            model = loaded_obj

        model.to(DEVICE)
        model.eval()
        CURRENT_MODEL_NAME = model_name
        model_info = model_config
        logger.info("Loaded %s from %s on %s", model_config['name'], model_path, DEVICE)
        return True

    except Exception as exc:
        logger.exception("Error loading model: %s", exc)
        model = None
        return False


@app.before_request
def before_request():
    """Ensure a model is loaded before handling requests."""
    global model
    if model is None:
        load_model(ACTIVE_MODEL)


@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'current_model': CURRENT_MODEL_NAME,
        'model_name': model_info['name'] if model_info else 'None',
        'device': str(DEVICE),
        'available_models': list(MODELS.keys())
    }), 200


@app.route('/models', methods=['GET'])
def get_available_models():
    """Get list of available models."""
    models_list = []
    for key, config in MODELS.items():
        models_list.append({
            'id': key,
            'name': config['name'],
            'description': config['description'],
            'active': key == CURRENT_MODEL_NAME
        })

    return jsonify({
        'success': True,
        'models': models_list,
        'current_model': CURRENT_MODEL_NAME
    }), 200


@app.route('/models/switch', methods=['POST'])
def switch_model():
    """Switch to a different model."""
    try:
        data = request.get_json()
        model_name = data.get('model_name')

        if not model_name:
            return jsonify({
                'success': False,
                'error': 'No model name provided'
            }), 400

        if load_model(model_name):
            return jsonify({
                'success': True,
                'message': f'Switched to {model_info["name"]}',
                'current_model': CURRENT_MODEL_NAME,
                'model_info': model_info
            }), 200

        return jsonify({
            'success': False,
            'error': f'Failed to load model: {model_name}'
        }), 500

    except Exception as exc:
        logger.exception("Model switch error: %s", exc)
        return jsonify({
            'success': False,
            'error': str(exc)
        }), 500


@app.route('/predict', methods=['POST'])
def predict():
    """Predict fruit freshness from an uploaded image."""
    try:
        if model is None:
            return jsonify({
                'success': False,
                'error': 'Model not loaded',
                'details': 'Please ensure the model file is in the models directory'
            }), 500

        if 'file' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No file provided',
                'details': 'Please upload an image file'
            }), 400

        file = request.files['file']

        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'Empty filename',
                'details': 'Please select a valid image file'
            }), 400

        if not allowed_file(file.filename):
            return jsonify({
                'success': False,
                'error': 'Invalid file format',
                'details': 'Only JPG and PNG files are supported'
            }), 400

        image = Image.open(io.BytesIO(file.read())).convert('RGB')
        image_tensor = transform(image).unsqueeze(0).to(DEVICE)

        with torch.no_grad():
            outputs = model(image_tensor)
            probabilities = torch.nn.functional.softmax(outputs, dim=1)
            confidence, predicted_class = torch.max(probabilities, 1)

        predicted_idx = predicted_class.item()
        confidence_score = confidence.item()
        fruit_info = FRUIT_CLASSES.get(predicted_idx, {
            'name': 'Unknown',
            'status': 'unknown',
            'emoji': '❓'
        })

        logger.info(
            "Prediction: %s (class=%s, confidence=%.4f) using %s",
            fruit_info['name'],
            predicted_idx,
            confidence_score,
            CURRENT_MODEL_NAME
        )

        return jsonify({
            'success': True,
            'prediction': fruit_info['name'],
            'status': fruit_info['status'],
            'confidence': round(confidence_score, 4),
            'emoji': fruit_info['emoji'],
            'model_used': CURRENT_MODEL_NAME,
            'predicted_index': predicted_idx,
            'message': 'Prediction successful'
        }), 200

    except Exception as exc:
        logger.exception("Prediction error: %s", exc)
        return jsonify({
            'success': False,
            'error': 'Prediction failed',
            'details': str(exc)
        }), 500


def allowed_file(filename):
    """Check if file has an allowed extension."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


if __name__ == '__main__':
    print("\n" + "=" * 50)
    print("FruitFreshness AI - Backend Server")
    print("=" * 50)

    if load_model(ACTIVE_MODEL):
        print(f"\nLoaded {model_info['name']} successfully")
        print(f"Running on {DEVICE}")
    else:
        print(f"\nFailed to load {ACTIVE_MODEL} model")
        print("Make sure the model file exists in the models directory")

    print("\n" + "=" * 50)
    print("Server starting at http://localhost:5000")
    print("=" * 50 + "\n")

    app.run(debug=True, host='0.0.0.0', port=5000)
