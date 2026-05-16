# 🍎 FruitFreshness AI - Dual Model Setup Guide

## Your Models
You have two trained models ready to use:
- `best_fruit_freshness_efficientnet.pth` (Recommended - Better accuracy)
- `best_fruit_freshness_mobilenet.pth` (Lighter - Faster inference)

## 📁 Setup Instructions

### Step 1: Place Your Models
Copy your two model files to the `models/` folder:

```
FruitFreshness/
└── models/
    ├── best_fruit_freshness_efficientnet.pth    ← Your EfficientNet model
    └── best_fruit_freshness_mobilenet.pth       ← Your MobileNet model
```

**On Windows (from PowerShell):**
```powershell
# Copy files to models folder
Copy-Item "C:\path\to\best_fruit_freshness_efficientnet.pth" "D:\Research paper\FruitFreshness\models\"
Copy-Item "C:\path\to\best_fruit_freshness_mobilenet.pth" "D:\Research paper\FruitFreshness\models\"
```

### Step 2: Set Active Model (Optional)
Edit `backend/config.py` to choose which model loads by default:

```python
# Change this line to switch default model
ACTIVE_MODEL = 'efficientnet'  # or 'mobilenet'
```

### Step 3: Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Step 4: Run Backend Server

```bash
python app.py
```

You should see:
```
==================================================
🍎 FruitFreshness AI - Backend Server 🍎
==================================================

✓ EfficientNet loaded successfully
✓ Running on cuda

==================================================
📡 Server starting at http://localhost:5000
==================================================
```

### Step 5: Configure Frontend (in new terminal)

Create `.env` file in project root:
```
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=10000
```

### Step 6: Run Frontend

```bash
npm start
```

Frontend will open at `http://localhost:3000`

## 🎛️ Model Selection Feature

The app now has a **Model Selector** dropdown in the header:

1. **Click the Model Dropdown** - Shows available models
2. **Select EfficientNet or MobileNet** - Switches models instantly
3. **See predictions** with the selected model

### Features:
✅ Switch models without restarting  
✅ See which model is currently active  
✅ Model info and descriptions  
✅ Automatic fallback to mock predictions if backend unavailable  

## 📊 Model Comparison

| Feature | EfficientNet | MobileNet |
|---------|-------------|-----------|
| **Accuracy** | ⭐⭐⭐⭐⭐ Higher | ⭐⭐⭐⭐ Good |
| **Speed** | ⭐⭐⭐⭐ Fast | ⭐⭐⭐⭐⭐ Fastest |
| **Size** | ~50-100MB | ~15-30MB |
| **Use Case** | Best accuracy | Mobile/Edge |
| **Best For** | Desktop/Server | Mobile devices |

## 🔧 Architecture

```
Frontend (React)
    ↓
    ├─→ Model Selector (dropdown)
    ├─→ Upload Handler
    └─→ API Service
         ↓
Backend (Flask)
    ├─→ /health (status check)
    ├─→ /models (list available models)
    ├─→ /models/switch (change model)
    └─→ /predict (run inference)
         ↓
    PyTorch Models
    ├─→ best_fruit_freshness_efficientnet.pth
    └─→ best_fruit_freshness_mobilenet.pth
```

## 🧪 Testing

### 1. Check Backend Health
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "current_model": "efficientnet",
  "model_name": "EfficientNet (Recommended)",
  "device": "cuda" or "cpu"
}
```

### 2. List Available Models
```bash
curl http://localhost:5000/models
```

### 3. Switch Model
```bash
curl -X POST http://localhost:5000/models/switch \
  -H "Content-Type: application/json" \
  -d '{"model_name": "mobilenet"}'
```

### 4. Make Prediction
```bash
curl -X POST -F "file=@fruit.jpg" http://localhost:5000/predict
```

## 🚀 Quick Start Commands

**Terminal 1 - Backend:**
```bash
cd d:\Research paper\FruitFreshness\backend
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd d:\Research paper\FruitFreshness
npm start
```

## ⚠️ Troubleshooting

### Models not found error
- Ensure files are in `models/` folder with exact names
- Check file paths in `backend/config.py`

### CUDA/GPU error
- Ensure PyTorch was installed with CUDA support
- Or set `DEVICE = 'cpu'` in `app.py`

### Port already in use
- Backend: Change port in `app.py`: `app.run(port=5001)`
- Frontend: `PORT=3001 npm start`

### CORS error
- `flask-cors` is already installed
- Ensure backend server is running

### Model switch not working
- Restart backend server
- Check model file exists
- Verify model format is `.pth`

## 📈 Performance Tips

1. **Use EfficientNet** for best accuracy
2. **Use MobileNet** for faster inference on CPU
3. **Enable GPU** in backend for faster predictions
4. **Optimize images** before upload (resize to 224×224)

## 🎯 What's New

### v2.0 - Dual Model Support
✨ Model selection dropdown  
✨ Switch models without restart  
✨ Backend API endpoints  
✨ Error handling & fallbacks  
✨ Model info display  
✨ Health check endpoint  

## 📚 File Structure

```
FruitFreshness/
├── models/                           # Your trained models
│   ├── best_fruit_freshness_efficientnet.pth
│   └── best_fruit_freshness_mobilenet.pth
├── backend/
│   ├── app.py                        # Flask server with model support
│   ├── config.py                     # Model configuration
│   ├── requirements.txt              # Python dependencies
│   └── MODEL_INTEGRATION_GUIDE.md
├── src/
│   ├── components/
│   │   ├── ModelSelector.js          # NEW: Model selection UI
│   │   ├── ModelSelector.css
│   │   └── ...
│   ├── services/
│   │   └── api.js                    # Updated with model APIs
│   ├── App.js                        # Updated with model logic
│   └── ...
├── .env                              # Your configuration
└── ...
```

## 🎓 Using This in Your College Project

This setup demonstrates:
- ✅ Multiple ML model deployment
- ✅ Real-time model switching
- ✅ API-based inference
- ✅ Modern full-stack architecture
- ✅ Production-ready code structure

Perfect for your AI project presentation! 🎉

---

**Ready to go!** Upload your models and start predicting fruit freshness. 🍎🍌🍊
