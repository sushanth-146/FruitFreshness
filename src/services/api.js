import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
const API_TIMEOUT = parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Predict fruit freshness from an image
 * @param {File} file - The image file to predict
 * @returns {Promise} - Prediction result with prediction, status, and confidence
 */
export const predictFruit = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/predict', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return {
      success: true,
      prediction: response.data.prediction,
      status: response.data.status,
      confidence: response.data.confidence,
      emoji: response.data.emoji,
      model_used: response.data.model_used,
      message: response.data.message || 'Prediction successful',
    };
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error.response?.data?.error || error.message || 'Failed to predict fruit freshness',
      details: error.response?.data?.details || null,
    };
  }
};

/**
 * Get available models
 * @returns {Promise} - List of available models
 */
export const getAvailableModels = async () => {
  try {
    const response = await api.get('/models');
    return {
      success: true,
      models: response.data.models,
      current_model: response.data.current_model,
    };
  } catch (error) {
    console.error('Error fetching models:', error);
    return {
      success: false,
      error: 'Failed to fetch available models',
    };
  }
};

/**
 * Switch to a different model
 * @param {string} modelName - Model ID to switch to
 * @returns {Promise} - Switch result
 */
export const switchModel = async (modelName) => {
  try {
    const response = await api.post('/models/switch', {
      model_name: modelName,
    });

    return {
      success: true,
      message: response.data.message,
      current_model: response.data.current_model,
      model_info: response.data.model_info,
    };
  } catch (error) {
    console.error('Model switch error:', error);
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to switch model',
    };
  }
};

/**
 * Health check - verify backend is running
 * @returns {Promise} - Health status
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return {
      success: true,
      status: response.data.status,
      model_loaded: response.data.model_loaded,
      current_model: response.data.current_model,
    };
  } catch (error) {
    console.error('Health Check Error:', error);
    return { success: false, error: 'Backend is not available' };
  }
};

export default api;
