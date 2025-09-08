import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Button, InputNumber } from "antd";
import { addToCart } from "../../redux/slices/cartSlice";
import Footer from "../../components/Footer/Footer";
import "./ProductDetail.css";

// Dummy products (same structure as in Home)
const dummyProducts = [
  { id: 1, name: "Ganesh Idol", price: 500, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg", description: "Beautiful Ganesh Idol for home puja." },
  { id: 2, name: "Diya Set", price: 200, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg", description: "Traditional brass diya set." },
  { id: 3, name: "Pooja Thali", price: 700, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg", description: "Decorated thali for all rituals." },
];

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);

  const product = dummyProducts.find(p => p.id === Number(id));

  if (!product) {
    return <div className="container py-5"><h2>Product not found</h2></div>;
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
  };

  return (
    <div className="product-detail container py-5">
      <div className="row">
        {/* Left - Image */}
        <div className="col-md-6 text-center">
          <img src={product.image} alt={product.name} className="product-detail-img" />
        </div>

        {/* Right - Details */}
        <div className="col-md-6">
          <h2 className="product-title">{product.name}</h2>
          <h4 className="product-price">₹{product.price}</h4>

          <div className="d-flex align-items-center my-3">
            <span className="me-2">Quantity:</span>
            <InputNumber
              min={1}
              value={quantity}
              onChange={(value) => setQuantity(value)}
            />
          </div>

          <div className="d-flex gap-3 mb-4">
            <Button type="primary" onClick={handleAddToCart}>
              Add to Cart
            </Button>
            <Button danger>Buy Now</Button>
          </div>

          <h5>Description</h5>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
