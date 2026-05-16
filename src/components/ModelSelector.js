import React, { useState } from 'react';
import './ModelSelector.css';

function ModelSelector({ models, currentModel, onModelSwitch }) {
  const [isOpen, setIsOpen] = useState(false);

  const currentModelInfo = models.find(m => m.id === currentModel);

  const handleModelSelect = (modelId) => {
    if (modelId !== currentModel) {
      onModelSwitch(modelId);
    }
    setIsOpen(false);
  };

  return (
    <div className="model-selector-container">
      <div className="model-selector">
        <button 
          className="model-button"
          onClick={() => setIsOpen(!isOpen)}
          title="Click to change model"
        >
          <span className="model-icon">🤖</span>
          <span className="model-label">Model:</span>
          <span className="model-name">
            {currentModelInfo ? currentModelInfo.name : 'Loading...'}
          </span>
          <span className={`dropdown-icon ${isOpen ? 'open' : ''}`}>▼</span>
        </button>

        {isOpen && (
          <div className="model-dropdown">
            {models.map((model) => (
              <button
                key={model.id}
                className={`model-option ${model.active ? 'active' : ''}`}
                onClick={() => handleModelSelect(model.id)}
              >
                <span className="option-name">{model.name}</span>
                <span className="option-description">{model.description}</span>
                {model.active && <span className="active-badge">✓ Active</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ModelSelector;
