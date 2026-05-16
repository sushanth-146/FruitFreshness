# API Integration Guide

This document explains how to integrate the FruitFreshness AI frontend with a backend API.

## Current State

The application currently uses **mock predictions** with random results for demonstration purposes. The mock data is generated in `src/App.js`:

```javascript
const dummyPredictions = [
  { name: 'Fresh Apple', emoji: '🍏', status: 'fresh' },
  { name: 'Rotten Apple', emoji: '🍎', status: 'rotten' },
  { name: 'Fresh Banana', emoji: '🍌', status: 'fresh' },
  { name: 'Rotten Banana', emoji: '🍌', status: 'rotten' },
  { name: 'Fresh Orange', emoji: '🍊', status: 'fresh' },
  { name: 'Rotten Orange', emoji: '🍊', status: 'rotten' },
];
```

## Backend API Specification

### Endpoint
```
POST /api/predict
```

### Request Format

**Headers:**
```
Content-Type: multipart/form-data
```

**Body:**
- `file` (File): The uploaded fruit image (JPG or PNG)

### Response Format

**Success (200):**
```json
{
  "success": true,
  "prediction": "Fresh Apple",
  "status": "fresh",
  "confidence": 0.95,
  "message": "Fruit detected successfully"
}
```

**Error (400/500):**
```json
{
  "success": false,
  "error": "Error message here",
  "details": "Additional error details"
}
```

## Integration Steps

### Step 1: Install Axios (Already Installed)
```bash
npm install axios
```

### Step 2: Create an API Service

Create a new file `src/services/api.js`:

```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
const API_TIMEOUT = process.env.REACT_APP_API_TIMEOUT || 10000;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
});

export const predictFruit = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/api/predict', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.error || 'Failed to predict fruit freshness');
  }
};

export default api;
```

### Step 3: Update App.js

Replace the `simulatePrediction` function in `src/App.js`:

**Before (Current Mock):**
```javascript
const simulatePrediction = () => {
  setIsLoading(true);
  setPrediction(null);
  
  setTimeout(() => {
    const randomPrediction = dummyPredictions[
      Math.floor(Math.random() * dummyPredictions.length)
    ];
    setPrediction(randomPrediction);
    setIsLoading(false);
  }, 2000);
};
```

**After (With Real API):**
```javascript
import { predictFruit } from './services/api';

const simulatePrediction = async () => {
  if (!uploadedImage) return;
  
  setIsLoading(true);
  setPrediction(null);
  
  try {
    const result = await predictFruit(uploadedImage);
    setPrediction({
      name: result.prediction,
      emoji: getEmoji(result.prediction),
      status: result.status,
      confidence: result.confidence,
    });
  } catch (error) {
    console.error('Prediction failed:', error);
    setPrediction({
      name: 'Error',
      emoji: '❌',
      status: 'error',
    });
  } finally {
    setIsLoading(false);
  }
};

const getEmoji = (prediction) => {
  const emojiMap = {
    'Fresh Apple': '🍏',
    'Rotten Apple': '🍎',
    'Fresh Banana': '🍌',
    'Rotten Banana': '🍌',
    'Fresh Orange': '🍊',
    'Rotten Orange': '🍊',
  };
  return emojiMap[prediction] || '🍎';
};
```

### Step 4: Update ResultCard.js

Update to use dynamic confidence from API:

```javascript
function ResultCard({ prediction, onReset }) {
  const isFresh = prediction.status === 'fresh';
  const confidence = Math.round((prediction.confidence || 0.92) * 100);
  
  // ... rest of component
  
  <div className="confidence-value">{confidence}%</div>
  
  <div className="confidence-fill" style={{
    width: `${confidence}%`,
    backgroundColor: statusColor
  }}></div>
}
```

### Step 5: Environment Configuration

Create `.env` file in the project root:

```
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=10000
```

## Testing the Integration

### Option 1: Local Backend
1. Start your backend server on `http://localhost:5000`
2. Run the React app: `npm start`
3. Upload an image and test the prediction flow

### Option 2: Remote Backend
Update `.env`:
```
REACT_APP_API_BASE_URL=https://your-api-domain.com
```

## Error Handling

The updated API service includes error handling for:
- Network errors
- API errors (4xx, 5xx)
- Timeout errors
- Invalid file formats

Errors are caught and user-friendly messages are displayed.

## Backend Requirements

Your backend should:

1. **Accept POST requests** to `/api/predict`
2. **Handle multipart/form-data** with file upload
3. **Validate file format** (JPG, PNG only)
4. **Run ML model** to detect fruit freshness
5. **Return JSON response** with prediction, status, and confidence
6. **Implement CORS** to allow requests from frontend

## Example Backend Implementation (Python/Flask)

```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
from PIL import Image
import io

app = Flask(__name__)
CORS(app)

# Load your ML model
model = load_model('fruit_freshness_model.pth')

@app.route('/api/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'success': False, 'error': 'No file provided'}), 400
    
    file = request.files['file']
    
    try:
        # Process image
        image = Image.open(io.BytesIO(file.read()))
        
        # Run prediction
        prediction, confidence, status = model.predict(image)
        
        return jsonify({
            'success': True,
            'prediction': prediction,
            'status': status,
            'confidence': confidence,
            'message': 'Fruit detected successfully'
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

## Production Deployment

For production:

1. Set `REACT_APP_API_BASE_URL` to your production API domain
2. Use HTTPS for secure communication
3. Implement API rate limiting
4. Add authentication if needed
5. Use environment-specific `.env` files

## Monitoring & Debugging

Enable debug logging in `src/services/api.js`:

```javascript
api.interceptors.response.use(
  response => {
    console.log('API Response:', response);
    return response;
  },
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
```

---

For questions or issues, refer to the README.md or check the component documentation.
