import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCartOutlined, UserOutlined, SearchOutlined } from '@ant-design/icons';
import { Badge, Avatar } from 'antd';
import { useSelector } from 'react-redux';
import SearchBar from '../SearchBar/SearchBar';
import './Navbar.css';

const Navbar = () => {
    const { totalQuantity } = useSelector(state => state.cart);
    const [showSearch, setShowSearch] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const searchRef = useRef(null);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Close search on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Check if the click is outside the searchRef container
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                // Also check that the click was not on the search icon itself
                if (!event.target.closest('.search-icon')) {
                    setShowSearch(false);
                }
            }
        };

        if (showSearch) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showSearch]);

    return (
        <>
            <nav className="navbar navbar-expand-lg sticky-top">
                <div className="container-fluid px-5">
                    <Link className="navbar-brand" to="/">
                        <img src="logo.png" alt="Logo" className="logo-image" />
                    </Link>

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

                    <div id="navMenu" className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            {/* Navigation links */}
                            <li className="nav-item"><Link to="/" className="nav-link nav-item-hover">Home</Link></li>
                            <li className="nav-item"><Link to="/about" className="nav-link nav-item-hover">About</Link></li>
                            <li className="nav-item"><Link to="/services" className="nav-link nav-item-hover">Services</Link></li>
                            <li className="nav-item"><Link to="/products" className="nav-link nav-item-hover">Products</Link></li>
                            <li className="nav-item"><Link to="/trending" className="nav-link nav-item-hover">Trending</Link></li>
                        </ul>

                        <div className="navbar-nav ms-lg-auto d-flex flex-row align-items-center gap-3">
                            <div className="nav-item">
                                <SearchOutlined
                                    className="search-icon"
                                    style={{ fontSize: '22px', cursor: 'pointer' }}
                                    onClick={() => setShowSearch(prev => !prev)}
                                />
                            </div>
                            <div className="nav-item">
                                <Link to="/cart" className="nav-link">
                                    <Badge count={totalQuantity}>
                                        <ShoppingCartOutlined style={{ fontSize: '22px' }} />
                                    </Badge>
                                </Link>
                            </div>
                            <div className="nav-item">
                                <Link to="/profile" className="nav-link">
                                    <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#fff6e1', color: '#e96318' }} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Wrap SearchBar in a div with the ref */}
            <div ref={searchRef}>
                <SearchBar visible={showSearch} />
            </div>
        </>
    );
};

export default Navbar;
