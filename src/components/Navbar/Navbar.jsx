// src/components/Navbar/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCartOutlined, UserOutlined, SearchOutlined } from "@ant-design/icons";
import { Badge, Avatar } from "antd";
import { useSelector } from "react-redux";
import SearchBar from "../SearchBar/SearchBar";
import "./Navbar.css";

const Navbar = () => {
  const { totalQuantity } = useSelector((state) => state.cart);
  const [showSearch, setShowSearch] = useState(false);
  // State to manage the visibility of the collapsible menu on mobile
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to toggle the menu state
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg sticky-top gradient-nav py-3">
        <div className="container-fluid px-4">
          <Link className="navbar-brand fw-bold text-white-on-gradient" to="/">
            ॐ Divya Pujan
          </Link>
          <div className="d-flex align-items-center gap-3 order-lg-last">
            <button
              className="navbar-toggler"
              type="button"
              onClick={toggleMenu}
              aria-controls="navMenu"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
          <div id="navMenu" className={`collapse navbar-collapse justify-content-center ${isMenuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to="/" className="nav-link text-white-on-gradient nav-item-hover">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link text-white-on-gradient nav-item-hover">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/services" className="nav-link text-white-on-gradient nav-item-hover">
                  Services
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/products" className="nav-link text-white-on-gradient nav-item-hover">
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/trending" className="nav-link text-white-on-gradient nav-item-hover">
                  Trending
                </Link>
              </li>
            </ul>
            <div className="d-flex align-items-center gap-3 ms-lg-auto">
              {/* Search Icon moved to the left of the cart button for improved user experience. */}
              <SearchOutlined
                style={{ fontSize: 22, cursor: "pointer", color: "white" }}
                onClick={() => setShowSearch(!showSearch)}
              />
              <Link to="/cart">
                <Badge count={totalQuantity}>
                  <ShoppingCartOutlined style={{ fontSize: 22, color: "white" }} />
                </Badge>
              </Link>
              <Link to="/profile">
                <Avatar icon={<UserOutlined />} style={{ backgroundColor: "white", color: "var(--primary-color)" }} />
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <SearchBar visible={showSearch} />
    </>
  );
};

export default Navbar;
