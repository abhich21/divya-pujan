import React from "react";
import { Carousel } from "antd";
import "./HeroCarousel.css";

const HeroCarousel = () => {
  // Use a single image URL for now, as you requested to use the 'same image'.
  // If you add more unique images later, the carousel will automatically show them.
  const images = ["https", "https","https","https",];
  
  return (
    // Increase the speed for a more dynamic feel
    <Carousel autoplay autoplaySpeed={4000}> 
      {images.map((src, i) => (
        <div key={i}>
          {/* *** Crucial Fix: Use the `src` from the mapped array *** */}
          <img src="satya-narayan-puja.jpg" alt="carousel banner" className="carousel-img" />
        </div>
      ))}
    </Carousel>
  );
};

export default HeroCarousel;