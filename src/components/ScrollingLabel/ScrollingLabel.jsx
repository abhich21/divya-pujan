import React from 'react';
import './ScrollingLabel.css'

const ScrollingLabel = () => {
  // Enhanced, engaging e-commerce content
  const content = "🎉 FREE SHIPPING on all orders over ₹999! | Use Code SAVE15 for 15% OFF! 🎁 ";
  
  return (
    <>
      <div className="scrolling-label-container">
        <div className="scrolling-label-text">
          {/* Repeat the content block multiple times (2-3) to ensure smooth transition points */}
          <span className="scrolling-content">{content}</span>
          <span className="scrolling-content">{content}</span>
          {/* Optional: Add a third copy for extra visual safety in long scrolls */}
          <span className="scrolling-content">{content}</span> 
        </div>
      </div>
    </>
  );
};

export default ScrollingLabel;