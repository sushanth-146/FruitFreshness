import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <span className="logo-emoji">🍎</span>
          <div className="logo-text">
            <h1 className="app-title">FruitFreshness AI</h1>
            <p className="app-tagline">Detect fruit freshness using AI</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
