import React, { useState, useEffect, useRef } from 'react';
import { FiClock } from 'react-icons/fi';
import './Offer.css';
import bannerImg from '../../assets/offer-banner.jpg';
import accentImg from '../../assets/offer-accent.png';

const Offer = ({id}) => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="offer" ref={sectionRef} id = {id}>
      <div className={`offer-container ${isVisible ? 'visible' : ''}`}>
        <div className="offer-image-wrapper">
          <img
            className="offer-image"
            src={bannerImg}
            alt="Pizza, burger, fries, and drink"
            loading="lazy"
          />
        </div>

        <div className="offer-content">
          <span className={`offer-badge ${isVisible ? 'animate' : ''}`}>
            Limited Time Offer
          </span>
          <h2 className={`offer-headline ${isVisible ? 'animate' : ''}`}>
            Enjoy a Large Pizza, Burger, <br />
            Fries, and a Drink for <span className="highlight">50% OFF</span>.
          </h2>

          <div className={`offer-countdown ${isVisible ? 'animate' : ''}`}>
            <FiClock className="clock-icon" />
            <span>Offer Ends in 36 Hours</span>
          </div>

          <button className={`offer-cta ${isVisible ? 'animate' : ''}`}>
            Add to Cart
          </button>
          <img
            className={`offer-accent ${isVisible ? 'animate-entrance' : ''}`}
            src={accentImg}
            alt="Fresh ingredient"
          />
        </div>
      </div>
    </section>
  );
};

export default Offer;