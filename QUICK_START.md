# 🚀 Quick Start - Dual Model Setup

## Your Models are Ready! 🎉

You have two trained models:
- ✅ `best_fruit_freshness_efficientnet.pth` (Better accuracy)
- ✅ `best_fruit_freshness_mobilenet.pth` (Faster)

## 📋 3 Steps to Run

### **Step 1: Copy Your Models**
```
Place these files in: D:\Research paper\FruitFreshness\models\
├── best_fruit_freshness_efficientnet.pth
└── best_fruit_freshness_mobilenet.pth
```

**PowerShell Command:**
```powershell
cd "D:\Research paper\FruitFreshness"
# Copy your .pth files here
Copy-Item "C:\YourPath\best_fruit_freshness_efficientnet.pth" "models\"
Copy-Item "C:\YourPath\best_fruit_freshness_mobilenet.pth" "models\"
```

### **Step 2: Start Backend (Terminal 1)**
```bash
cd D:\Research paper\FruitFreshness\backend
pip install -r requirements.txt  # First time only
python app.py
```

**Expected Output:**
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

### **Step 3: Start Frontend (Terminal 2)**
```bash
cd D:\Research paper\FruitFreshness
npm start
```

**Browser opens at:** `http://localhost:3000`

## 🎯 What You'll See

1. **Header** - FruitFreshness AI branding
2. **Model Selector** - 🤖 Dropdown to switch between EfficientNet & MobileNet
3. **Upload Area** - Drag & drop or click to upload fruit image
4. **Results** - Prediction with confidence score

## 🔄 How to Use

1. Upload a fruit image (JPG/PNG)
2. See the image preview
3. Wait for AI analysis (2-3 seconds)
4. View prediction result:
   - 🍏 Fresh or 🍎 Rotten
   - Confidence percentage
   - Which model was used

5. Click "Check Another Fruit" to test again
6. Use model dropdown to switch between EfficientNet/MobileNet

## 🎛️ Model Features

### Switch Models Anytime
- No restart needed
- Instant switching
- Displays active model

### Two Model Options
```
EfficientNet:
├─ Better accuracy
├─ Slower inference
└─ Recommended for accuracy

MobileNet:
├─ Good accuracy
├─ Faster inference
└─ Better for mobile
```

## 📁 Project Structure

```
FruitFreshness/
├── models/
│   ├── best_fruit_freshness_efficientnet.pth    ← Your model
│   └── best_fruit_freshness_mobilenet.pth       ← Your model
├── backend/
│   ├── app.py                   ← Flask server
│   ├── config.py                ← Model config
│   └── requirements.txt          ← Dependencies
├── src/
│   ├── components/
│   │   ├── ModelSelector.js     ← NEW: Model dropdown
│   │   ├── UploadCard.js
│   │   ├── ResultCard.js
│   │   ├── Header.js
│   │   └── Footer.js
│   ├── services/
│   │   └── api.js               ← Backend communication
│   ├── App.js                   ← Main component
│   └── index.js
├── .env                         ← Config file
├── package.json
└── DUAL_MODEL_SETUP.md          ← Full guide
```

## ✅ Checklist

- [ ] Copy model files to `models/` folder
- [ ] Run `pip install -r requirements.txt` in backend folder
- [ ] Start backend: `python app.py`
- [ ] Start frontend: `npm start`
- [ ] Open `http://localhost:3000`
- [ ] Test with an image
- [ ] Try switching models
- [ ] Check model selector dropdown

## 🆘 If Something Goes Wrong

### Backend won't start
```
Error: Model not found at ../models/...
→ Check if .pth files are in models/ folder with exact names
```

### Frontend can't connect to backend
```
Error: Backend server not available
→ Make sure backend is running on port 5000
→ Check http://localhost:5000/health in browser
```

### Model switch not working
```
→ Restart backend server
→ Verify model files exist
→ Check config.py has correct model names
```

### Port already in use
```
Backend: Edit app.py, change port number
Frontend: Set PORT=3001 npm start
```

## 📊 Model Info

### EfficientNet
- **Accuracy**: 95%+ (typical)
- **Speed**: ~500-800ms per image
- **Use**: Desktop, server applications
- **GPU**: 2-4GB VRAM (if using GPU)

### MobileNet
- **Accuracy**: 92%+ (typical)
- **Speed**: ~200-300ms per image
- **Use**: Mobile, edge devices, fast inference
- **GPU**: 1-2GB VRAM (if using GPU)

## 🎓 Perfect for Your Project

This demonstrates:
✅ Multiple ML models  
✅ Real-time switching  
✅ REST API backend  
✅ Modern UI/UX  
✅ Production-ready code  

## 📚 Additional Docs

- **DUAL_MODEL_SETUP.md** - Detailed setup guide
- **API_INTEGRATION.md** - API documentation
- **DESIGN_GUIDE.md** - UI/UX guidelines
- **backend/MODEL_INTEGRATION_GUIDE.md** - Backend details

## 🚀 You're All Set!

Your FruitFreshness AI application is ready to use. Just add your models and run the commands above.

**Questions?** Check the docs or see the troubleshooting section above.

---

**Happy Predicting! 🍎🍌🍊**
