import React from 'react';
import './ResultCard.css';

function ResultCard({ prediction, onReset }) {
  const isFresh = prediction.status === 'fresh';
  const confidencePercent = Math.round((prediction.confidence ?? 0) * 100);
  const statusColor = isFresh ? '#22c55e' : '#ef4444';
  const statusBackground = isFresh ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)';

  return (
    <div className="result-card">
      <div className="result-header">
        <span className="result-emoji">{prediction.emoji}</span>
      </div>

      <div className="result-content">
        <div
          className="status-indicator"
          style={{
            backgroundColor: statusBackground,
            borderColor: statusColor,
          }}
        >
          <span className="status-dot" style={{ backgroundColor: statusColor }}></span>
          <span className="status-text" style={{ color: statusColor }}>
            {isFresh ? 'FRESH' : 'ROTTEN'}
          </span>
        </div>

        <h3 className="prediction-text">{prediction.name}</h3>

        <p className="prediction-description">
          {isFresh
            ? 'This fruit appears to be in excellent condition and safe for consumption.'
            : 'This fruit shows signs of deterioration. Consider using it soon or disposing it.'}
        </p>

        {typeof prediction.confidence === 'number' && (
          <div className="confidence-bar">
            <div className="confidence-label">
              <span>Confidence</span>
              <span className="confidence-value">{confidencePercent}%</span>
            </div>
            <div className="confidence-track">
              <div
                className="confidence-fill"
                style={{
                  width: `${confidencePercent}%`,
                  backgroundColor: statusColor,
                }}
              ></div>
            </div>
          </div>
        )}
      </div>

      <button className="reset-button" onClick={onReset}>
        <span className="button-icon">↻</span>
        Check Another Fruit
      </button>
    </div>
  );
}

export default ResultCard;
