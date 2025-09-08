import React, { useRef } from "react";
import HeroCarousel from "../../components/Carousel/HeroCarousel";
import ProductCard from "../../components/Cards/ProductCard";
import PoojaCard from "../../components/Cards/PoojaCard"; // Import the new PoojaCard
import { Button } from "antd";
import { LeftOutlined, RightOutlined } from '@ant-design/icons'; // Import the icons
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
  { id: 3, name: "Vishnu Katha", image: "/vishnu-katha.jpg", samagri: ["Kesar", "Paan", "Supari", "Elaichi", "Lavang", "Akshat", "Mishri"] },
  { id: 4, name: "Satyanarayan Puja", image: "/satyanarayan.jpg", samagri: ["Kalash", "Pooja Thali", "Kala til", "Dhan", "Panchamrut", "Naivedyam", "Pushp"] },
  { id: 5, name: "Satyanarayan Puja", image: "/satyanarayan.jpg", samagri: ["Kalash", "Pooja Thali", "Kala til", "Dhan", "Panchamrut", "Naivedyam", "Pushp"] },
];

const dummyProducts = [
  { id: 1, name: "Ganesh Idol", price: 500, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
  { id: 2, name: "Diya Set", price: 200, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
  { id: 3, name: "Pooja Thali", price: 700, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
  { id: 4, name: "Incense Sticks", price: 50, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
  { id: 5, name: "Camphor", price: 30, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
  { id: 6, name: "Pooja Bell", price: 150, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
  { id: 7, name: "Ghee Bottle", price: 120, image: "https://i.pinimg.com/236x/69/b9/6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
  { id: 8, name: "Chandan Tika", price: 80, image: "https://i.pinimg.com/236x/69/b9-6a/69b96a8f2a959dba5d26b77613e17dd2.jpg" },
];

const collections = [
  {
    title: "Diya",
    image: "/kerala-diya.jpg",
    link: "kerala-diya"
  },
  {
    title: "Pooja Thali",
    image: "/pooja-thali.jpg",
    link: "pooja-thali"
  },
  {
    title: "Sankhs",
    image: "/chimney-diya.jpg",
    link: "chimney-diya"
  },
];

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleViewMore = () => {
    navigate('/products');
  };

  const scrollContainerRef = useRef(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft -= 250;
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += 250;
    }
  };

  return (
    <div className="home-container">
      <HeroCarousel />
      <ScrollingLabel />
      
      {/* Updated Trending Section */}
      <section className="samagri-section container my-5">
        <h3 className="section-title text-center">Trending Poojas of Ashwin Maas (This Month)</h3>
        
        {/* Scrollable Container with Buttons */}
        <div className="scroll-container">
          <Button
            shape="circle"
            icon={<LeftOutlined />}
            onClick={scrollLeft}
            className="scroll-button left"
          />
          <div
            ref={scrollContainerRef}
            className="d-flex overflow-auto gap-3 py-3"
            style={{ scrollBehavior: 'smooth' }}
          >
            {dummyPooja.map((p) => (
              <div style={{ minWidth: "250px" }} key={p.id}>
                <PoojaCard pooja={p} />
              </div>
            ))}
            <Button type="primary" className="see-all bhagwa-btn">See All</Button>
          </div>
          <Button
            shape="circle"
            icon={<RightOutlined />}
            onClick={scrollRight}
            className="scroll-button right"
          />
        </div>   
      </section>
      {/* Collections  */}
      <section className="container my-5">
      <h3 className="section-title text-center">Shop by Collections</h3>
      <div className="row">
        {collections.map((c, i) => (
          <div className="col-md-4 mb-3" key={i}>
            <CollectionCard {...c} />
          </div>
        ))}
      </div>
    </section>

      <Services />
      {/* All Samagri Section as a Grid */}
      <section className="grid-section container my-5">
        <h3 className="section-title text-center">All Samagri</h3>
        <div className="row">
          {dummyProducts.map((p) => (
            <div className="col-md-3 col-6 mb-3" key={p.id}>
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
            View More
          </Button>
        </div>
      </section>
      <section className="description-section container text-center my-5">
        <p>
          Divya Pujan is your one-stop destination for Pooja Samagri, booking Brahmans,
          and arranging divine rituals with authentic materials and blessings.
        </p>
      </section>
    </div>
  );
};

export default Home;