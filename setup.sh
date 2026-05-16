#!/bin/bash
# FruitFreshness AI - Setup Script (Linux/Mac)

echo ""
echo "================================"
echo "🍎 FruitFreshness AI Setup 🍎"
echo "================================"
echo ""

# Check if models folder exists
if [ ! -d "models" ]; then
    echo "Creating models folder..."
    mkdir models
    echo "✓ Models folder created"
else
    echo "✓ Models folder already exists"
fi

# Check for model files
echo ""
echo "Checking for models..."

if [ -f "models/best_fruit_freshness_efficientnet.pth" ]; then
    echo "✓ EfficientNet model found"
else
    echo "✗ EfficientNet model NOT found"
    echo "  Please copy best_fruit_freshness_efficientnet.pth to models/ folder"
fi

if [ -f "models/best_fruit_freshness_mobilenet.pth" ]; then
    echo "✓ MobileNet model found"
else
    echo "✗ MobileNet model NOT found"
    echo "  Please copy best_fruit_freshness_mobilenet.pth to models/ folder"
fi

echo ""
echo "Backend setup..."
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cat > .env << EOF
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=10000
EOF
    echo "✓ .env file created"
else
    echo "✓ .env file already exists"
fi

echo ""
echo "================================"
echo "📋 Setup Summary"
echo "================================"
echo ""
echo "1. Place your model files in models/ folder:"
echo "   - best_fruit_freshness_efficientnet.pth"
echo "   - best_fruit_freshness_mobilenet.pth"
echo ""
echo "2. Install backend dependencies:"
echo "   cd backend"
echo "   pip install -r requirements.txt"
echo ""
echo "3. Start backend (Terminal 1):"
echo "   cd backend"
echo "   python app.py"
echo ""
echo "4. Start frontend (Terminal 2):"
echo "   npm install (if not done yet)"
echo "   npm start"
echo ""
echo "5. Open browser at http://localhost:3000"
echo ""
echo "================================"
echo ""
