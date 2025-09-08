// src/components/Cards/ProductCard.jsx
import React from "react";
import { Card, Button } from "antd";
import "./ProductCard.css";

const ProductCard = ({ product, onAdd }) => (
  <Card
    hoverable
    className="product-card"
    cover={<img alt={product.name} src={product.image} className="product-image-zoom" />}
  >
    <h5>{product.name}</h5>
    <p>₹{product.price}</p>
    <Button type="primary" onClick={() => onAdd(product)} className="add-to-cart-btn">Add to Cart</Button>
  </Card>
);

export default ProductCard;
