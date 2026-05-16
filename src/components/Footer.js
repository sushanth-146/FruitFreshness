import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>FruitFreshness AI</h4>
          <p>Advanced AI-based fruit freshness detection system</p>
        </div>

        <div className="footer-section">
          <h4>Features</h4>
          <ul>
            <li>AI-Powered Detection</li>
            <li>Real-time Analysis</li>
            <li>High Accuracy</li>
            <li>Easy to Use</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Supported Fruits</h4>
          <ul>
            <li>🍎 Apples</li>
            <li>🍌 Bananas</li>
            <li>🍊 Oranges</li>
          </ul>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p className="footer-text">
          © {currentYear} FruitFreshness AI. All rights reserved.
        </p>
        <p className="footer-text">
          Built for AI-powered freshness detection | College Final Year Project
        </p>
      </div>
    </footer>
  );
}

export default Footer;
