import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { FacebookFilled, InstagramFilled, TwitterSquareFilled } from "@ant-design/icons";

const Footer = () => (
  <footer className="footer text-white pt-5 pb-3">
    <div className="container">
      <div className="row">
        {/* Logo and Copyright Section */}
        <div className="col-lg-4 col-md-6 mb-4">
          <Link 
            className="d-flex align-items-center mb-3 text-white text-decoration-none footer-logo-link" 
            to="/"
          >
            {/* Replaced text logo with image */}
            <img src="/logo.png" alt="Divya Pujan Logo" className="footer-logo-img" />
          </Link>
          <p className="footer-description">
            Your trusted partner for all divine needs, from Pooja Samagri to Brahman services.
          </p>
          <p className="mb-0">© {new Date().getFullYear()} Divya Pujan</p>
          <p>All Rights Reserved.</p>
        </div>
        
        {/* Contact Details Section */}
        <div className="col-lg-4 col-md-6 mb-4">
          <h5 className="mb-3">Contact Us</h5>
          <ul className="list-unstyled footer-contact-list">
            <li><i className="fas fa-map-marker-alt me-2"></i> 123 Divine Street, Pooja Nagar, India</li>
            <li><i className="fas fa-phone me-2"></i> +91 98765 43210</li>
            <li><i className="fas fa-envelope me-2"></i> contact@divyapujan.com</li>
          </ul>
        </div>
        
        {/* Social Media Section */}
        <div className="col-lg-4 col-md-12 mb-4">
          <h5 className="mb-3">Follow Us</h5>
          <div className="social-links">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-white me-3">
              <FacebookFilled className="social-icon" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-white me-3">
              <InstagramFilled className="social-icon" />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="text-white me-3">
              <TwitterSquareFilled className="social-icon" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;