import React from "react";
import { useNavigate } from "react-router-dom";
import "./CollectionCard.css";

const CollectionCard = ({ title, image, link }) => {
  const navigate = useNavigate();

  const handleClick = () => {
  navigate(`/collection/${link}`); // e.g. /collection/kerala-diya
};


  return (
    <div className="collection-card" onClick={handleClick}>
      <img src={image} alt={title} className="collection-img" />
      <div className="collection-overlay">
        <h3 className="collection-title">{title}</h3>
        <p className="collection-subtitle">Collection</p>
      </div>
    </div>
  );
};

export default CollectionCard;
