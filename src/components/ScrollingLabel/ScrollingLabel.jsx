import React from 'react';
import './ScrollingLabel.css'


const ScrollingLabel = () => {
  const content = "Use Code FIRST10 and Get 10% Off On First Order. 🔥 ";
  
  return (
    <>
  
      <div className="scrolling-label-container">
        <div className="scrolling-label-text">
          <span className="scrolling-content">{content}</span>
          <span className="scrolling-content">{content}</span>
        </div>
      </div>
    </>
  );
};

export default ScrollingLabel;