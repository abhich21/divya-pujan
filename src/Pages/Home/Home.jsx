import React, { useRef } from "react";
import HeroCarousel from "../../components/Carousel/HeroCarousel";
import ProductCard from "../../components/Cards/ProductCard";
import PoojaCard from "../../components/Cards/PoojaCard"; 
import { Button } from "antd";
import { LeftOutlined, RightOutlined } from '@ant-design/icons'; 
import "./Home.css";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice"; 
import ScrollingLabel from "../../components/ScrollingLabel/ScrollingLabel";
import Services from "../Services/Services";
import CollectionCard from "../../components/CollectionCard/CollectionCard";

const dummyPooja = [
  { id: 1, name: "Rudra Abhishek", image: "/rudra-abhishek.jpg", samagri: ["Bel Patra", "Dhatura", "Ganga Jal", "Doodh", "Shahad", "Ghee", "Sugandh"] },
  { id: 2, name: "Sunderkaand Paath", image: "/sunderkaand.jpg", samagri: ["Ladoo", "Sindoor", "Chandan", "Deepak", "Agarbatti", "Phool", "Tulsi"] },
  { id: 3, name: "Vishnu Katha", image: "/vishnu-katha.jpg", samagri: ["Kesar", "Paan", "Supari", "Elaichi", "Lavang", "Akshat", "Mooli", "Ghee", "Phool"] },
  { id: 4, name: "Ganesh Puja", image: "/ganesh-puja.jpg", samagri: ["Durva", "Modak", "Red Flower", "Sindoor", "Chandan", "Deepak", "Agarbatti"] },
  { id: 5, name: "Laxmi Puja", image: "/laxmi-puja.jpg", samagri: ["Lotus", "Kesar", "Deepak", "Agarbatti", "Coins", "Sweets", "Kalash"] },
  { id: 6, name: "Navgrah Shanti", image: "/navgrah-shanti.jpg", samagri: ["Wood", "Navgrah Yantra", "Ghee", "Milk", "Curd", "Honey", "Sugar"] },
];

const dummyProducts = [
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
];

const collections = [
  { title: "Kerala Deepam", image: "/collection-1.jpg", link: "kerala-deepam" },
  { title: "Pure Copper Samagri", image: "/collection-2.jpg", link: "copper-samagri" },
  { title: "Divine Brass Idols", image: "/collection-3.jpg", link: "brass-idols" },
];


const Home = () => {
  const trendingRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const scroll = (direction) => {
    if (trendingRef.current) {
      const scrollAmount = 300; // Adjust scroll distance
      const currentScroll = trendingRef.current.scrollLeft;
      trendingRef.current.scrollTo({
        left: currentScroll + (direction === 'left' ? -scrollAmount : scrollAmount),
        behavior: 'smooth'
      });
    }
  };

  const handleViewMore = () => {
    navigate('/all-products');
  };
  
  const handleViewMorePooja = () => {
    navigate('/all-pooja');
  };

  return (
    <div className="home-container">
      <ScrollingLabel />
      <div className="container my-4 my-lg-5">
        <HeroCarousel />
      </div>

      {/* Trending Poojas Section */}
      <section className="trending-section pooja-trending container my-5">
        
        {/* New Section Header for Title and See All Button */}
        <div className="section-header">
          <h3 className="section-title">Trending Poojas and Rituals</h3>
          <Button 
            type="link" 
            className="view-all-btn"
            onClick={handleViewMorePooja}
          >
            See All Poojas →
          </Button>
        </div>
        
        <div className="scroll-container">
          <div className="d-flex overflow-auto trending-cards-container" ref={trendingRef}>
            {dummyPooja.map((pooja) => (
              <div className="trending-card-wrapper" key={pooja.id}>
                <PoojaCard pooja={pooja} />
              </div>
            ))}
          </div>
          
          {/* Attractive Scroll Buttons */}
          <button className="scroll-button scroll-left" onClick={() => scroll('left')} aria-label="Scroll Left">
            <LeftOutlined />
          </button>
          <button className="scroll-button scroll-right" onClick={() => scroll('right')} aria-label="Scroll Right">
            <RightOutlined />
          </button>
        </div>
      </section>
      
      {/* Shop by Collections Section */}
      <section className="grid-section collection-grid container my-5 py-4">
        <h3 className="section-title text-center">Shop by Collections</h3>
        <div className="row mt-4">
          {collections.map((c, i) => (
            <div className="col-lg-4 col-md-6 mb-4" key={i}>
              <CollectionCard {...c} />
            </div>
          ))}
        </div>
      </section>

      <Services /> {/* Assuming Services is a static component */}
      
      {/* All Samagri Section as a Grid */}
      <section className="grid-section product-grid container my-5 py-4">
        <div className="section-header justify-content-center flex-column">
          <h3 className="section-title text-center">Featured Pooja Samagri</h3>
          <p className="section-subtitle text-center">Curated devotional items for your home.</p>
        </div>
        
        <div className="row">
          {dummyProducts.map((p) => (
            <div className="col-lg-3 col-md-4 col-6 mb-4" key={p.id}>
              <div
                onClick={() => navigate(`/product/${p.id}`)}
                style={{ cursor: "pointer" }}
              >
                <ProductCard product={p} onAdd={() => dispatch(addToCart(p))} />
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-4">
          <Button 
            type="primary" 
            className="view-more-btn"
            onClick={handleViewMore}
          >
            View All Samagri
          </Button>
        </div>
      </section>
      
      <section className="description-section container text-center my-5 py-4">
        <h4 className="description-heading">The Divine Pujan Experience</h4>
        <p>
          Divya Pujan is your one-stop destination for Pooja Samagri, booking Brahmans for rituals, and spiritual guidance. We ensure purity, authenticity, and timely delivery of everything you need for a divine experience at home. Our goal is to make every ritual seamless and fulfilling.
        </p>
        <Button type="primary" className="bhagwa-btn mt-3">
          Explore Our Story
        </Button>
      </section>
    </div>
  );
};

export default Home;