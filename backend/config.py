# Model configuration
from pathlib import Path

# Choose which model to use: 'efficientnet' or 'mobilenet'
ACTIVE_MODEL = 'efficientnet'

BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent
MODELS_DIR = PROJECT_ROOT / 'models'

# Model paths
MODELS = {
    'efficientnet': {
        'path': str(MODELS_DIR / 'best_fruit_freshness_efficientnet.pth'),
        'name': 'EfficientNet-B0 (Recommended)',
        'description': 'Balanced accuracy and speed',
        'architecture': 'efficientnet_b0',
        'input_size': 224,
    },
    'mobilenet': {
        'path': str(MODELS_DIR / 'best_fruit_freshness_mobilenet.pth'),
        'name': 'MobileNetV2',
        'description': 'Lightweight and fast',
        'architecture': 'mobilenet_v2',
        'input_size': 224,
    }
}

# Class order must match the order used during training.
FRUIT_CLASSES = {
    0: {'name': 'Fresh Apples', 'status': 'fresh', 'emoji': '🍏'},
    1: {'name': 'Fresh Banana', 'status': 'fresh', 'emoji': '🍌'},
    2: {'name': 'Fresh Oranges', 'status': 'fresh', 'emoji': '🍊'},
    3: {'name': 'Rotten Apples', 'status': 'rotten', 'emoji': '🍎'},
    4: {'name': 'Rotten Banana', 'status': 'rotten', 'emoji': '🍌'},
    5: {'name': 'Rotten Oranges', 'status': 'rotten', 'emoji': '🍊'},
}

# Image preprocessing settings
PREPROCESSING = {
    'mean': [0.485, 0.456, 0.406],
    'std': [0.229, 0.224, 0.225],
}

# Upload settings
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png'}
