import React from 'react';
import './ScrollingLabel.css';
import Marquee from "react-fast-marquee";


const ScrollingLabel = () => {
  // Enhanced, engaging e-commerce content
  const content = "🎉 FREE SHIPPING on all orders over ₹999! | Use Code SAVE15 for 15% OFF! 🎁 ";
  
  return (
    <>
    
      {/* <div className="scrolling-label-container">
        <div className="scrolling-label-text">
          <span className="scrolling-content">{content}</span>
          <span className="scrolling-content">{content}</span>
          <span className="scrolling-content">{content}</span> 
        </div>
      </div> */}
      <Marquee 
        className="scrolling-label-container"
        speed={80}>
        <div className="scrolling-label-text">
          <span className="scrolling-content">{content}</span>
          <span className="scrolling-content">{content}</span>
          <span className="scrolling-content">{content}</span> 
        </div>
      </Marquee>
    </>
  );
};

export default ScrollingLabel;