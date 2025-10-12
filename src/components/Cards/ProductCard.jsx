// src/components/Cards/ProductCard.jsx
import React, { useState } from "react";
import { Card, Tag } from "antd"; 
import { ShoppingCartOutlined, HeartOutlined, HeartFilled, StarFilled } from "@ant-design/icons"; 
import { Link } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product, onAdd, onWishlist }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  const { 
    id, 
    name, 
    price, 
    originalPrice, 
    image, 
    ratings, 
    quantityRemain, 
    trending 
  } = product;
  
  const inStock = quantityRemain > 0;
  const hasDiscount = originalPrice && originalPrice > price;
  const ratingAvg = ratings?.avg || 0;
  const ratingCount = ratings?.count || 0;

  const handleWishlistClick = (e) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    setIsWishlisted(!isWishlisted);
    // Add Redux/API dispatch for wishlist here
    if (onWishlist) {
      onWishlist(product);
    }
  };

  const handleCartClick = (e) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    if (inStock) {
        onAdd(product); 
    }
  };

  return (
    <Link to={`/product/${id}`} className="product-card-link">
      <Card
        hoverable
        className={`product-card ${!inStock ? 'out-of-stock-card' : ''}`} 
        // Important: Remove default Ant Card padding from body
        bodyStyle={{ padding: '15px 15px 10px 15px' }} 
        cover={
          <div className="product-image-container">
            <img alt={name} src={image} className="product-image-zoom" />
            
            {/* E-commerce Standard: Wishlist Button on Image Cover */}
            <button 
              className={`wishlist-float-btn ${isWishlisted ? 'active' : ''}`}
              onClick={handleWishlistClick}
              aria-label="Add to wishlist"
            >
              {isWishlisted ? <HeartFilled /> : <HeartOutlined />}
            </button>

            {/* Tags and Overlay */}
            {(trending || hasDiscount) && (
              <div className="product-tag-container">
                  {trending && <Tag color="gold" className="product-tag trending-tag">Trending</Tag>}
                  {hasDiscount && <Tag color="red" className="product-tag discount-tag">{Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF</Tag>}
              </div>
            )}
            
            {!inStock && <div className="out-of-stock-overlay">OUT OF STOCK</div>}
          </div>
        }
      >
        <div className="product-card-content">
          <h5 className="product-title">{name}</h5>
          
          <div className="product-rating-container">
              <StarFilled className="rating-star" />
              <span className="rating-avg">{ratingAvg.toFixed(1)}</span>
              <span className="rating-count">({ratingCount} Reviews)</span>
          </div>

          <div className="product-price-container">
            {hasDiscount && (
                <span className="product-original-price">₹{originalPrice}</span>
            )}
            <span className="product-price">₹{price}</span>
            <span className="product-currency-symbol">INR</span>
          </div>
          
          {/* E-commerce Standard: Full-width Cart Button at the bottom */}
          <button 
            className={`full-width-cart-btn ${!inStock ? 'disabled' : ''}`}
            onClick={handleCartClick}
            aria-label={inStock ? "Add to cart" : "Out of Stock"}
            disabled={!inStock}
          >
            <ShoppingCartOutlined className="me-2" />
            {inStock ? 'ADD TO CART' : 'OUT OF STOCK'}
          </button>
        </div>
      </Card>
    </Link>
  );
};

export default ProductCard;