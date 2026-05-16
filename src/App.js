import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import UploadCard from './components/UploadCard';
import ResultCard from './components/ResultCard';
import Footer from './components/Footer';
import ModelSelector from './components/ModelSelector';
import { predictFruit, switchModel, getAvailableModels } from './services/api';
import './App.css';

function App() {
  const BACKEND_UNAVAILABLE_MESSAGE = 'Backend server not available. Start the Flask backend to get real predictions.';
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentModel, setCurrentModel] = useState('efficientnet');
  const [availableModels, setAvailableModels] = useState([]);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await getAvailableModels();
        if (response.success) {
          setAvailableModels(response.models);
          const active = response.models.find((model) => model.active);
          if (active) {
            setCurrentModel(active.id);
          }
        } else {
          setApiError(BACKEND_UNAVAILABLE_MESSAGE);
        }
      } catch (error) {
        console.error('Error fetching models:', error);
        setApiError(BACKEND_UNAVAILABLE_MESSAGE);
      }
    };

    fetchModels();
  }, []);

  const handleImageUpload = (file) => {
    if (file && file.type.startsWith('image/')) {
      setPrediction(null);
      setApiError(null);

      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target.result);
      };
      reader.readAsDataURL(file);

      makeRealPrediction(file);
    } else {
      alert('Please upload a valid image file (JPG, PNG)');
    }
  };

  const makeRealPrediction = async (file) => {
    setIsLoading(true);
    setPrediction(null);

    try {
      const result = await predictFruit(file);

      if (result.success) {
        setPrediction({
          name: result.prediction,
          emoji: result.emoji,
          status: result.status,
          confidence: result.confidence,
          modelUsed: result.model_used,
        });
      } else {
        setApiError(result.error || 'Prediction failed');
      }
    } catch (error) {
      console.error('Prediction error:', error);
      setApiError('Backend error. Unable to analyze this image right now.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleModelSwitch = async (modelName) => {
    try {
      const result = await switchModel(modelName);
      if (result.success) {
        setCurrentModel(modelName);
        setApiError(null);
      } else {
        setApiError(`Failed to switch model: ${result.error}`);
      }
    } catch (error) {
      console.error('Model switch error:', error);
      setApiError('Failed to switch model');
    }
  };

  const handleReset = () => {
    setImagePreview(null);
    setPrediction(null);
    setApiError(null);
    setIsLoading(false);
  };

  return (
    <div className="app">
      <Header />

      {availableModels.length > 0 && (
        <ModelSelector
          models={availableModels}
          currentModel={currentModel}
          onModelSwitch={handleModelSwitch}
        />
      )}

      {apiError && (
        <div className="error-banner">
          <span>{apiError}</span>
        </div>
      )}

      <main className="main-content">
        <div className="content-wrapper">
          {!imagePreview ? (
            <UploadCard onUpload={handleImageUpload} />
          ) : (
            <div className="upload-result-wrapper">
              <div className="image-preview-section">
                <div className="preview-container">
                  <img src={imagePreview} alt="Uploaded fruit" className="preview-image" />
                </div>
              </div>

              {isLoading ? (
                <div className="loading-section">
                  <div className="loading-spinner"></div>
                  <p className="loading-text">Analyzing your fruit...</p>
                  <p className="loading-subtext">Using {currentModel}</p>
                </div>
              ) : prediction ? (
                <ResultCard prediction={prediction} onReset={handleReset} />
              ) : apiError ? (
                <div className="analysis-error-card">
                  <h3>Prediction unavailable</h3>
                  <p>{apiError}</p>
                  <button className="reset-button retry-button" onClick={handleReset}>
                    Try Another Image
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
