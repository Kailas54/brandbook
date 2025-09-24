import React from 'react';
import './Why.css'; // Assuming you have a CSS file for styling

const BrandBookSection = () => {
  return (
    <div className="brand-book-section">
      <div className="text-content">
        <h1>Why <span style={{color:"#00ffff"}}>Brand Book?</span></h1>
        <p>Because Brands Deserve More Than Just Aesthetic – They Deserve Alignment.</p>
      </div>
      <div className="features-list">
        <ul>
          <li><span className="icon">⚙️</span> AI-Integrated Workflows</li>
          <li><span className="icon">🌍</span> Multicultural Perspective</li>
          <li><span className="icon">🚀</span> Unified Creative-Technology Team</li>
          <li><span className="icon">🎯</span> Brand-Led, Goal-Driven</li>
          <li><span className="icon">🔄</span> Agile, Adaptive & Scalable</li>
        </ul>
      </div>
    </div>
  );
};

export default BrandBookSection;