import React, { useState, useRef } from 'react';
import './UploadCard.css';

function UploadCard({ onUpload }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      onUpload(files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files[0]);
    }
  };

  const handleClickUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="upload-card-container">
      <div
        className={`upload-card ${isDragging ? 'dragging' : ''}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="upload-icon">
          <span className="icon-text">📸</span>
        </div>

        <h2 className="upload-title">Upload Your Fruit Image</h2>
        
        <p className="upload-subtitle">
          Drag and drop your fruit image here or click to browse
        </p>

        <p className="upload-formats">Supported formats: JPG, PNG (Max 5MB)</p>

        <button className="upload-button" onClick={handleClickUpload}>
          <span className="button-icon">+</span>
          Choose File
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png"
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
          aria-label="File upload input"
        />
      </div>

      <div className="upload-info">
        <div className="info-item">
          <span className="info-icon">✓</span>
          <p>AI-powered detection</p>
        </div>
        <div className="info-item">
          <span className="info-icon">✓</span>
          <p>Instant results</p>
        </div>
        <div className="info-item">
          <span className="info-icon">✓</span>
          <p>High accuracy</p>
        </div>
      </div>
    </div>
  );
}

export default UploadCard;
