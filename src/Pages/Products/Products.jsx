// src/pages/Products.jsx
import React, { useState } from "react";
import ProductCard from "../../components/Cards/ProductCard";
import CollectionCard from "../../components/CollectionCard/CollectionCard";
import { Pagination, Row, Col } from 'antd'; 
import { useNavigate } from 'react-router-dom';
import { useDispatch } from "react-redux"; // Import Redux hook
import { addToCart } from "../../redux/slices/cartSlice"; // Import Redux action (assuming path/name from Home.jsx)
import "./Products.css";

// Updated Dummy Data (Reflecting Product.js schema and price/stock status)
const allProducts = [
  { id: 1, name: "Brass Pooja Kalash", price: 300, originalPrice: 450, image: "/kalash.jpg", ratings: { avg: 4.5, count: 120 }, quantityRemain: 50, trending: true, category: "Brassware" },
  { id: 2, name: "Premium Coconut Samagri", price: 60, originalPrice: null, image: "/coconut.jpg", ratings: { avg: 4.8, count: 85 }, quantityRemain: 0, trending: false, category: "Essentials" },
  { id: 3, name: "Organic Roli Powder", price: 20, originalPrice: 25, image: "/roli.jpg", ratings: { avg: 4.1, count: 250 }, quantityRemain: 10, trending: true, category: "Powders" },
  { id: 4, name: "Aromatic Camphor Tablets (100g)", price: 30, originalPrice: null, image: "/camphor.jpg", ratings: { avg: 4.9, count: 98 }, quantityRemain: 5, trending: false, category: "Incense" },
  { id: 5, name: "Handcrafted Pooja Bell", price: 150, originalPrice: 200, image: "/bell.jpg", ratings: { avg: 4.4, count: 45 }, quantityRemain: 0, trending: false, category: "Brassware" },
  { id: 6, name: "Pure Cow Ghee Bottle (200ml)", price: 120, originalPrice: null, image: "/ghee.jpg", ratings: { avg: 4.7, count: 150 }, quantityRemain: 75, trending: true, category: "Essentials" },
  { id: 7, name: "Sandalwood Chandan Tika", price: 80, originalPrice: 100, image: "/chandan.jpg", ratings: { avg: 4.2, count: 32 }, quantityRemain: 2, trending: false, category: "Powders" },
  { id: 8, name: "Tulsi Jaap Mala", price: 250, originalPrice: 300, image: "/mala.jpg", ratings: { avg: 4.6, count: 60 }, quantityRemain: 12, trending: true, category: "Accessories" },
  { id: 9, name: "Terracotta Diya Set (12 pcs)", price: 200, originalPrice: 250, image: "/diya.jpg", ratings: { avg: 4.0, count: 180 }, quantityRemain: 30, trending: false, category: "Clayware" },
  { id: 10, name: "Small Brass Ganesh Idol", price: 600, originalPrice: 750, image: "/ganesh-idol.jpg", ratings: { avg: 4.9, count: 220 }, quantityRemain: 8, trending: true, category: "Idols" },
  { id: 11, name: "Copper Lota", price: 300, originalPrice: null, image: "/copper-lota.jpg", ratings: { avg: 4.3, count: 50 }, quantityRemain: 25, trending: false, category: "Copperware" },
  { id: 12, name: "Incense Sticks (Pack of 6)", price: 150, originalPrice: 180, image: "/incense.jpg", ratings: { avg: 4.5, count: 190 }, quantityRemain: 40, trending: true, category: "Incense" },
  { id: 13, name: "Pooja Thali Set (Stainless Steel)", price: 900, originalPrice: 1100, image: "/thali.jpg", ratings: { avg: 4.7, count: 70 }, quantityRemain: 15, trending: false, category: "Utensils" },
  { id: 14, name: "Pooja Kalash Set (5 pcs)", price: 450, originalPrice: 550, image: "/kalash-set.jpg", ratings: { avg: 4.1, count: 90 }, quantityRemain: 20, trending: false, category: "Brassware" },
  { id: 15, name: "Bhagwan Photo Frame", price: 350, originalPrice: null, image: "/photo-frame.jpg", ratings: { avg: 4.4, count: 65 }, quantityRemain: 10, trending: true, category: "Decor" },
];

const dummyCollections = [
  { title: "Brass & Copper Utensils", image: "/brass-collection.jpg", link: "brass-copper" },
  { title: "Festival Specific Kits", image: "/kit-collection.jpg", link: "festival-kits" },
  { title: "Idols & Decor", image: "/idol-collection.jpg", link: "idols-decor" },
];

const Products = () => {
  const pageSize = 12; // Increased page size for better viewing with 4 columns
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch(); // Initialize useDispatch

  // 1. Redux Add to Cart Functionality
  const handleAddToCart = (product) => {
    // Dispatch the product to the Redux store
    dispatch(addToCart(product));
    // Optional: Keep a notification here if you remove the message.success from the previous step
    // message.success(`Added ${product.name} to cart!`); 
  };

  // Calculate the products to display on the current page
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const productsToShow = allProducts.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top of the page on change
  };

  return (
    <div className="products-page-container py-5">
      <div className="container">
        
        <div className="text-center mb-5">
            <h1 className="products-heading">Explore All Pooja Samagri</h1>
            <p className="products-subtitle">A curated collection of authentic, high-quality spiritual essentials.</p>
        </div>

        <section className="category-section container my-5">
          <h3 className="category-section-title text-center mb-4">Shop by Category</h3>
          <Row gutter={[24, 24]} justify="center">
            {dummyCollections.map((c, i) => (
              <Col xs={24} md={8} key={i}>
                <CollectionCard 
                  title={c.title} 
                  image={c.image} 
                  link={c.link} 
                />
              </Col>
            ))}
          </Row>
        </section>


        <Row gutter={[24, 24]} justify="start" className="product-list-row">
          {productsToShow.map((p) => (
            <Col 
              lg={6}   
              md={8}   
              sm={12}  
              xs={12}  
              className="mb-4" 
              key={p.id}
            >
              <ProductCard 
                product={p} 
                onAdd={handleAddToCart} // Pass the Redux dispatch function
              />
            </Col>
          ))}
        </Row>

        <div className="d-flex justify-content-center mt-5">
          <Pagination
            current={currentPage}
            total={allProducts.length}
            pageSize={pageSize}
            onChange={handlePageChange}
            showSizeChanger={false}
          />
        </div>
      </div>
    </div>
  );
};

export default Products;