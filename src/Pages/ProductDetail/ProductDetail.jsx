// src/pages/ProductDetail.jsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Button, InputNumber, Row, Col, Typography, Tag, Rate, Divider, Tabs } from "antd";
import { 
    ShoppingCartOutlined, 
    HeartOutlined, 
    HeartFilled, 
    CheckCircleOutlined, 
    CloseCircleOutlined 
} from "@ant-design/icons";
import { addToCart } from "../../redux/slices/cartSlice";
import "./ProductDetail.css";

const { Title, Text, Paragraph } = Typography;

// --- Full Schema Compliant Dummy Product ---
const STATIC_IMAGE_URL = "https://i.ibb.co/L6V6Q5N/pooja-samagri-placeholder.jpg"; 
const dummyProducts = [
  { 
    id: 1, 
    name: "Premium Brass Pooja Kalash (Large)", 
    price: 300, 
    originalPrice: 450, // Added for discount
    image: STATIC_IMAGE_URL, 
    category: "Brassware", 
    description: "Experience the purity of traditional rituals with our handcrafted Premium Brass Pooja Kalash. Made from high-quality, polished brass, it is essential for all auspicious occasions and daily worship. The large size ensures ample capacity for holy water (Jal) or other offerings. This kalash is meticulously designed to be a centerpiece of your home altar, symbolizing abundance and wisdom.", 
    quantityRemain: 50, // Added for stock status
    trending: true, // Added for tags
    ratings: { avg: 4.5, count: 120 }, // Added for ratings
    // Additional schema details for Specifications Tab
    sku: 'BRP-KLA-001',
    weight: '750g',
    material: 'Pure Brass (Copper Alloy)',
    dimensions: 'Height: 15 cm, Diameter: 12 cm',
    features: ['Hand-polished finish', 'Anti-tarnish coating for lasting shine', 'Easy to clean and maintain', 'Heavy gauge material for durability']
  },
];

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Fetch the dummy product (in a real app, this would be an API call)
  const product = dummyProducts.find(p => p.id === Number(id)) || dummyProducts[0];

  if (!product) {
    return <div className="container py-5"><h2>Product not found</h2></div>;
  }
  
  const inStock = product.quantityRemain > 0;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const stockStatusText = inStock ? 
    (product.quantityRemain <= 10 ? 'Low Stock: Order Soon!' : 'In Stock') : 
    'Out of Stock';

  const handleAddToCart = () => {
    if (inStock) {
        dispatch(addToCart({ ...product, quantity }));
    }
  };

  // --- Tabs Content Array ---
  const tabItems = [
    {
        key: '1',
        label: 'Detailed Description',
        children: (
            <Paragraph className="detail-paragraph-detail">
                {product.description}
            </Paragraph>
        ),
    },
    {
        key: '2',
        label: 'Specifications',
        children: (
            <ul className="specifications-list-detail">
                <li><strong>SKU:</strong> {product.sku || 'N/A'}</li>
                <li><strong>Weight:</strong> {product.weight || 'N/A'}</li>
                <li><strong>Material:</strong> {product.material || 'N/A'}</li>
                <li><strong>Dimensions:</strong> {product.dimensions || 'N/A'}</li>
                <li><strong>Category:</strong> {product.category}</li>
                <li><strong>Stock Available:</strong> {product.quantityRemain} units</li>
            </ul>
        ),
    },
    {
        key: '3',
        label: `Customer Reviews (${product.ratings.count})`,
        children: (
            <div className="reviews-section-detail">
                <Paragraph>A dedicated review component would go here. Summary:</Paragraph>
                <div className="d-flex align-items-center mb-3">
                    <Title level={2} className="m-0 me-3">{product.ratings.avg.toFixed(1)}</Title>
                    <Rate disabled defaultValue={product.ratings.avg} allowHalf />
                </div>
                <Text type="secondary">Based on {product.ratings.count} verified customer ratings.</Text>
            </div>
        ),
    },
  ];

  return (
    <div className="product-detail-page-container">
      <div className="container py-5">
        <Row gutter={[40, 40]}>
          
          {/* --- Column 1: Image & Gallery (Large Image) --- */}
          <Col xs={24} md={12} lg={8} className="product-gallery-column-detail">
            <div className="main-image-wrapper-detail">
              <img src={product.image} alt={product.name} className="product-img-detail" />
            </div>
            {/* Real app would show thumbnail gallery here */}
          </Col>

          {/* --- Column 2: Product Information & Actions (Core Details) --- */}
          <Col xs={24} md={12} lg={9} className="product-info-column-detail">
            
            <Tag color="green" className="category-tag-detail mb-2">{product.category}</Tag>
            
            <Title level={1} className="product-title-detail">{product.name}</Title>
            
            {/* Ratings Bar */}
            <div className="product-rating-bar-detail d-flex align-items-center mb-3">
                <Rate disabled defaultValue={product.ratings.avg} allowHalf className="me-2" />
                <Text strong>{product.ratings.avg.toFixed(1)}</Text>
                <Text type="secondary" className="ms-2">({product.ratings.count} Reviews)</Text>
            </div>

            <Divider className="my-2" />

            {/* Price Block (with Discount) */}
            <div className="product-price-block-detail mb-3">
                {hasDiscount && (
                    <Text delete className="original-price-detail me-3">₹{product.originalPrice}</Text>
                )}
                <Text className="current-price-detail" strong>₹{product.price}</Text>
                <Text className="current-price-label-detail ms-2">INR</Text>
                {hasDiscount && (
                    <Tag color="red" className="discount-tag-detail ms-3">
                        SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </Tag>
                )}
            </div>

            <Divider className="my-2" />

            {/* Availability and Trending Tags */}
            <div className="product-status-tags-detail d-flex gap-3 align-items-center">
                <Text className={`stock-status-text-detail ${inStock ? 'in-stock-detail' : 'out-of-stock-detail'}`}>
                    {inStock ? <CheckCircleOutlined className="me-1" /> : <CloseCircleOutlined className="me-1" />}
                    {stockStatusText}
                </Text>
                {product.trending && <Tag color="gold" className="trending-tag-detail">TRENDING</Tag>}
            </div>

            {/* Key Features List */}
            <ul className="product-features-list-detail">
                {(product.features || []).map((feature, index) => (
                    <li key={index}><CheckCircleOutlined className="me-2" style={{ color: 'var(--secondary-color)' }} />{feature}</li>
                ))}
            </ul>

            <Divider />

            {/* Quantity Selector and Action Buttons */}
            <div className="product-actions-section-detail d-flex align-items-center mt-4 flex-wrap">
                <div className="quantity-control-detail me-4 mb-3">
                    <Text strong className="me-2">Quantity:</Text>
                    <InputNumber
                        min={1}
                        max={product.quantityRemain > 0 ? product.quantityRemain : 0}
                        value={quantity}
                        onChange={(value) => setQuantity(value)}
                        disabled={!inStock}
                        className="quantity-input-detail"
                    />
                </div>

                <Button 
                    type="primary" 
                    size="large" 
                    onClick={handleAddToCart}
                    disabled={!inStock}
                    className="add-to-cart-btn-detail me-3 mb-3"
                    icon={<ShoppingCartOutlined />}
                >
                    {inStock ? 'ADD TO CART' : 'SOLD OUT'}
                </Button>

                <Button 
                    size="large" 
                    icon={isWishlisted ? <HeartFilled /> : <HeartOutlined />}
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`wishlist-btn-detail mb-3 ${isWishlisted ? 'active' : ''}`}
                    aria-label="Add to wishlist"
                />
            </div>
          </Col>

          {/* --- Column 3: Additional Info (Guaranteed Delivery, Coupons, etc.) --- */}
          <Col xs={24} lg={7} className="additional-info-column-detail">
             <div className="service-box-detail">
                <Title level={4} className="box-title-detail">Why Shop With Us?</Title>
                <ul className="info-list-detail">
                    <li><CheckCircleOutlined className="me-2" style={{ color: 'var(--secondary-color)' }}/> **100% Authentic** Samagri</li>
                    <li><CheckCircleOutlined className="me-2" style={{ color: 'var(--secondary-color)' }}/> **Secure Shipping** & Insurance</li>
                    <li><CheckCircleOutlined className="me-2" style={{ color: 'var(--secondary-color)' }}/> **Cash on Delivery** Available</li>
                    <li><CheckCircleOutlined className="me-2" style={{ color: 'var(--secondary-color)' }}/> **Easy Returns** Policy</li>
                </ul>
            </div>
            
            <div className="service-box-detail mt-4">
                <Title level={4} className="box-title-detail">Coupon Available</Title>
                <Tag color="blue" style={{ fontSize: '1rem', padding: '5px 10px' }}>
                    <Text copyable={{ text: 'DIWALI20' }} strong>DIWALI20</Text>
                </Tag>
                <Paragraph type="secondary" className="mt-2 mb-0">Flat 20% OFF on all Brassware.</Paragraph>
            </div>
          </Col>
        </Row>

        {/* --- Tabs Section for Detailed Info --- */}
        <div className="mt-5 pt-3">
            <Tabs defaultActiveKey="1" items={tabItems} className="product-detail-tabs-detail" />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;