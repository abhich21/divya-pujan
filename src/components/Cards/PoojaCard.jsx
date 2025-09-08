// src/components/Cards/PoojaCard.jsx
import React from "react";
import { Card, Button } from "antd";
import { RightOutlined } from '@ant-design/icons';
import { Link } from "react-router-dom"; // Import Link
import "./PoojaCard.css";

const PoojaCard = ({ pooja }) => (
  // Wrap the Card component with a Link.
  // The 'to' prop uses a dynamic URL with the pooja's ID.
  <Link to={`/pooja/${pooja.id}`}>
    <Card hoverable className="pooja-card" cover={<img alt={pooja.name} src={pooja.image} />}>
      <h5 className="pooja-title">{pooja.name}</h5>
      <p className="pooja-samagri-list">
        <span className="samagri-label">Samagri:</span> {pooja.samagri.join(", ")}
      </p>
      {/* The button can be removed if the whole card is a link,
          but I will keep it for now and make sure it has the same destination. */}
      <Button type="primary" className="view-details-btn">
        View Details <RightOutlined />
      </Button>
    </Card>
  </Link>
);

export default PoojaCard;
