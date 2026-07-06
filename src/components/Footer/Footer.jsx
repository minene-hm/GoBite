import React from 'react';
import './Footer.css';

import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-column brand-column">
            <div className="brand-header">
              <span className="brand-icon">
                <i className="fa-solid fa-utensils"></i>
              </span>
              <a href="#home" className="brand-name" style={{ textDecoration: 'none', color: 'inherit' }}>
                GoBite
              </a>
            </div>
            <p className="brand-description">
              Crafted with care, served fresh,
              and made to satisfy every craving.
            </p>
            <div className="social-icons">
              <a href="#" aria-label="Facebook" className="social-icon">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="Instagram" className="social-icon">
                <FaInstagram />
              </a>
              <a href="#" aria-label="Twitter" className="social-icon">
                <FaTwitter />
              </a>
            </div>
          </div>

          <div className="footer-column links-column">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#specials">Specials</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-column newsletter-column">
            <h3 className="footer-heading">Newsletter</h3>
            <p className="newsletter-description">
              Slice-of-life stories &amp; members-only deals. No spam.
            </p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@email.com"
                className="newsletter-input"
                aria-label="Email address"
              />
              <button type="submit" className="newsletter-button">
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="copyright">
            © 2026 GoBite.
          </span>
          <div className="legal-links">
            <a href="#privacy">Privacy</a>
            <span className="separator">·</span>
            <a href="#terms">Terms</a>
            <span className="separator">·</span>
            <a href="#careers">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;