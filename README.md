# 🍎 FruitFreshness AI - Fruit Freshness Detection System

A modern, responsive React.js web application for AI-based fruit freshness detection. Users can upload images of fruits (apples, bananas, oranges) and get instant predictions on whether they are fresh or rotten.

## 🌟 Features

- **Modern UI Design**: Glassmorphism and soft card design with fruit-themed color palette
- **Image Upload**: Drag & drop or file picker support (JPG, PNG)
- **Image Preview**: See your uploaded image before prediction
- **AI-Powered Detection**: Mock predictions for demonstration (ready for backend integration)
- **Real-time Results**: Instant freshness analysis with visual indicators
- **Color-Coded Status**: Green for fresh, red for rotten
- **Responsive Design**: Fully responsive for mobile, tablet, and desktop
- **Smooth Animations**: Hover effects, loading animations, and smooth transitions
- **Production-Ready**: Clean code structure with component-based architecture

## 📁 Project Structure

```
FruitFreshness/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── UploadCard.js
│   │   ├── UploadCard.css
│   │   ├── ResultCard.js
│   │   ├── ResultCard.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd FruitFreshness
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 🎨 Technology Stack

- **Frontend**: React.js 18.2.0 (Functional Components)
- **Styling**: Custom CSS with Glassmorphism design
- **HTTP Client**: Axios (ready for backend integration)
- **Font**: Poppins from Google Fonts
- **Build Tool**: Create React App with React Scripts

## 📱 Supported Fruits

- 🍏 Fresh Apple
- 🍎 Rotten Apple
- 🍌 Fresh Banana
- 🍌 Rotten Banana
- 🍊 Fresh Orange
- 🍊 Rotten Orange

## 🔧 Usage

1. **Upload Image**: 
   - Click "Choose File" button or drag & drop an image
   - Supported formats: JPG, PNG (Max 5MB)

2. **View Prediction**:
   - System analyzes the image (2-second simulation)
   - Displays prediction result with status indicator
   - Shows confidence percentage

3. **Check Another Fruit**:
   - Click "Check Another Fruit" button to reset and upload a new image

## 🌐 Future Backend Integration

The application is structured to easily integrate with a backend API. Replace the mock prediction in `App.js` with an actual API call:

```javascript
const response = await axios.post('/api/predict', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
```

### Expected Backend Response Format:
```json
{
  "prediction": "Fresh Apple",
  "confidence": 0.95,
  "status": "fresh"
}
```

## 📦 Build for Production

Create an optimized production build:

```bash
npm run build
```

The build folder will contain the production-ready application.

## 🎯 Key Components

### Header Component
- Displays app title and branding
- Animated logo with pulsing effect

### UploadCard Component
- Drag & drop file upload
- File picker button
- Supported file formats info
- Feature highlights

### ResultCard Component
- Displays prediction result
- Color-coded status indicator (Green/Red)
- Confidence percentage bar
- Reset button for new predictions

### Footer Component
- Company information
- Feature list
- Supported fruits
- Copyright information

## 🎨 Design Features

- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Color Palette**: Green (#22c55e) for fresh, Red (#ef4444) for rotten
- **Animations**: Smooth transitions, pulse effects, and loading spinners
- **Responsive Breakpoints**: 
  - Desktop: Full layout (1200px+)
  - Tablet: Grid adjustments (768px - 1200px)
  - Mobile: Stacked layout (<768px)

## 📝 Notes

- Currently uses mock predictions for demonstration
- Random predictions are generated from 6 possible fruit states
- Production implementation will require backend API integration
- All styling is responsive and mobile-first

## 👨‍🎓 College Project

This application is designed as a final year college AI project, demonstrating:
- Modern React.js practices
- Responsive web design
- Component-based architecture
- Beautiful UI/UX with animations
- Production-ready code structure

## 📄 License

This project is open for educational and commercial use.

---

**Made with ❤️ for FruitFreshness AI Detection System**
