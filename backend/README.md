# Backend Server - README

## Overview
Flask-based backend server that serves the trained FruitFreshness AI model.

## Quick Start

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Place Your Model
Copy your trained model file to:
```
../models/fruit_freshness_model.pth
```

### 3. Run Server
```bash
python app.py
```

Server will start at: `http://localhost:5000`

## Endpoints

### GET `/health`
Health check endpoint. Returns server and model status.

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true,
  "device": "cuda" or "cpu"
}
```

### POST `/predict`
Make predictions on uploaded fruit images.

**Request:**
- Content-Type: `multipart/form-data`
- File: Image file (JPG, PNG)

**Response (Success):**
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

**Response (Error):**
```json
{
  "success": false,
  "error": "Error description",
  "details": "Additional details"
}
```

## Configuration

### Model Path
Edit in `app.py`:
```python
MODEL_PATH = '../models/fruit_freshness_model.pth'
```

### Device
Automatically uses GPU if available, falls back to CPU.

### Allowed File Types
- JPG
- JPEG
- PNG

## Environment Variables

Optional environment variables:

```
FLASK_ENV=development
FLASK_DEBUG=True
CUDA_VISIBLE_DEVICES=0  # For GPU selection
```

## Model Requirements

Your trained model should:
- Output 6 classes
- Accept 224×224 RGB images
- Use softmax normalization
- Be in PyTorch format (.pth)

## Development vs Production

### Development
```bash
python app.py
```

### Production
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## Frontend Integration

The React frontend expects the API at `http://localhost:5000`.

Update `.env` in the React project:
```
REACT_APP_API_BASE_URL=http://localhost:5000
```

## Logs

Server logs are printed to console. Enable detailed logging:

```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

## Performance Tips

1. **GPU Usage**: Ensure CUDA/GPU drivers are installed
2. **Batch Processing**: For multiple images, consider batch prediction
3. **Model Optimization**: Use quantization or pruning for faster inference
4. **Caching**: Cache model predictions if same images are uploaded

## Testing

Use curl to test endpoints:

```bash
# Health check
curl http://localhost:5000/health

# Predict
curl -X POST -F "file=@test_image.jpg" http://localhost:5000/predict
```

Or use Postman for GUI testing.

---

For detailed integration guide, see [MODEL_INTEGRATION_GUIDE.md](MODEL_INTEGRATION_GUIDE.md)
