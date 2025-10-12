// src/components/Cards/PoojaCard.jsx
import React from "react";
import { Card } from "antd";
import { Link } from "react-router-dom";
import "./PoojaCard.css";

const PoojaCard = ({ pooja }) => (
  <Link to={`/pooja/${pooja.id}`} className="pooja-card-link">
    <Card 
      hoverable 
      className="pooja-card" 
      cover={
        <div className="pooja-image-container">
          <img alt={pooja.name} src={pooja.image} />
          <div className="pooja-overlay"></div>
        </div>
      }
    >
      <div className="pooja-card-content">
        <h5 className="pooja-title">{pooja.name}</h5>
        <div className="pooja-decorative-line"></div>
      </div>
    </Card>
  </Link>
);

export default PoojaCard;
