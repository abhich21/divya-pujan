import React from "react";
import { Carousel } from "antd";
import "./HeroCarousel.css";

const HeroCarousel = () => {
  const images = ["https://rect.in:3000/uploads/event_img/IMG-20240126-WA0015.jpg", "https://rect.in:3000/uploads/event_img/IMG-20240126-WA0015.jpg", "https://rect.in:3000/uploads/event_img/IMG-20240126-WA0015.jpg", "https://rect.in:3000/uploads/event_img/IMG-20240126-WA0015.jpg"];
  return (
    <Carousel autoplay>
      {images.map((src, i) => (
        <div key={i}>
          <img src={src} alt="carousel" className="carousel-img" />
        </div>
      ))}
    </Carousel>
  );
};

export default HeroCarousel;
