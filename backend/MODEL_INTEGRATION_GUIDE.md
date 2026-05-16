# Backend Setup & Model Integration Guide

## 📁 Project Structure for Model

```
FruitFreshness/
├── models/
│   └── fruit_freshness_model.pth        ← Your trained model here
├── backend/
│   ├── app.py                          ← Flask server
│   ├── requirements.txt                ← Python dependencies
│   └── README.md
├── src/
│   └── services/
│       └── api.js                      ← Frontend API calls
└── ...
```

## 🤖 Where to Place Your Model

### Option 1: PyTorch Model (.pth file)
Place your trained PyTorch model in:
```
FruitFreshness/models/fruit_freshness_model.pth
```

The model should be trained on 6 fruit classes:
- Index 0: Fresh Apple
- Index 1: Rotten Apple
- Index 2: Fresh Banana
- Index 3: Rotten Banana
- Index 4: Fresh Orange
- Index 5: Rotten Orange

### Option 2: TensorFlow Model
If using TensorFlow, update `backend/app.py`:

```python
import tensorflow as tf

model = tf.keras.models.load_model('../models/fruit_freshness_model.h5')
```

### Option 3: Other Frameworks
- **ONNX**: `ort.InferenceSession('../models/model.onnx')`
- **scikit-learn**: `joblib.load('../models/model.pkl')`

## 🚀 Backend Setup

### 1. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Place Your Model

Copy your trained model to:
```
models/fruit_freshness_model.pth
```

### 3. Run the Backend Server

```bash
python app.py
```

The server will start at `http://localhost:5000`

## 🔌 Frontend Configuration

### 1. Update Environment Variables

Create `.env` in the React project root:

```
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=10000
```

### 2. Update App.js

Replace the mock prediction with real API calls:

```javascript
import { predictFruit } from './services/api';

const simulatePrediction = async () => {
  setIsLoading(true);
  setPrediction(null);
  
  try {
    const result = await predictFruit(uploadedImage);
    
    if (result.success) {
      setPrediction({
        name: result.prediction,
        emoji: result.emoji,
        status: result.status,
        confidence: result.confidence,
      });
    } else {
      alert('Error: ' + result.error);
    }
  } catch (error) {
    console.error('Prediction error:', error);
  } finally {
    setIsLoading(false);
  }
};
```

## 📊 Model Training Checklist

Your model should be trained with:

- ✅ 6 output classes (Fresh Apple, Rotten Apple, etc.)
- ✅ Input size: 224×224 pixels
- ✅ Pre-trained on ImageNet or custom dataset
- ✅ Output: Softmax probabilities
- ✅ Tested on various fruit images

## 📁 Model File Organization

```
models/
├── fruit_freshness_model.pth          # Main model file
├── model_info.json                     # Optional: Model metadata
├── class_mapping.json                  # Optional: Class indices
└── training_config.json                # Optional: Training parameters
```

### Example model_info.json:
```json
{
  "framework": "pytorch",
  "version": "1.0.0",
  "input_size": 224,
  "classes": 6,
  "accuracy": 0.95,
  "training_date": "2026-05-16",
  "trained_on": "GPU"
}
```

## 🧪 Testing the Integration

### 1. Start Backend
```bash
cd backend
python app.py
```

### 2. Test Health Check
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "device": "cuda" or "cpu"
}
```

### 3. Test Prediction
```bash
curl -X POST -F "file=@fruit.jpg" http://localhost:5000/predict
```

Expected response:
```json
{
  "success": true,
  "prediction": "Fresh Apple",
  "status": "fresh",
  "confidence": 0.9542,
  "emoji": "🍏",
  "message": "Prediction successful"
}
```

### 4. Start Frontend
```bash
npm start
```

## 🔧 Model Customization

### If your model uses different preprocessing:

Update `backend/app.py`:

```python
transform = transforms.Compose([
    transforms.Resize((your_size, your_size)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[your_mean_values],
        std=[your_std_values]
    )
])
```

### If your model outputs different classes:

Update the `FRUIT_CLASSES` dictionary:

```python
FRUIT_CLASSES = {
    0: {'name': 'Your Class 1', 'status': 'fresh', 'emoji': '🥗'},
    # ... add your classes
}
```

## 📦 Deploying to Production

1. **Backend**: Deploy Flask app to cloud (Heroku, AWS, Google Cloud)
2. **Update API URL**: Change `REACT_APP_API_BASE_URL` to production URL
3. **Use HTTPS**: Ensure secure communication
4. **Add Rate Limiting**: Prevent abuse
5. **Monitor Performance**: Track prediction accuracy

## 🐛 Troubleshooting

### Model not found error
- Ensure model file is in `models/` folder
- Check file path in `app.py` matches your model filename

### CUDA error
- Ensure CUDA-compatible PyTorch is installed
- Or set `DEVICE = torch.device('cpu')` to use CPU

### CORS error
- `flask-cors` is already installed
- Ensure `CORS(app)` is called in `app.py`

### Timeout errors
- Increase `REACT_APP_API_TIMEOUT` in `.env`
- Optimize model size or use quantization

## 📚 Resources

- [PyTorch Model Saving](https://pytorch.org/tutorials/beginner/saving_loading_models.html)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [TensorFlow Model Export](https://www.tensorflow.org/guide/saved_model)

---

**Ready to integrate your trained model!** 🚀
