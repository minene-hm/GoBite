import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#home" className="brand">
          <span className="badge">
            <i className="fa-solid fa-utensils"></i>
          </span>
          <span className="brand-text">
            <span className="pizza">Go</span>
            <span className="house">Bite</span>
          </span>
        </a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#specials">Specials</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="actions">
          <button className="cart-btn" aria-label="Shopping Cart">
            <i className="fa-solid fa-basket-shopping"></i>
          </button>
          <button className="btn-order" onClick={scrollToMenu}>
            Order Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;