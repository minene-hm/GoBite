import React, { useState, useEffect, useRef } from 'react';
import './Delivery.css';
import deliveryImg from '../../assets/delivery-scooter.jpg'; 

const Delivery = () => {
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
      { threshold: 0.7 } 
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`delivery-section ${isVisible ? 'visible' : ''}`}
      ref={sectionRef}
    >
      <div className="delivery-container">
        <div className="delivery-image-wrapper">
          <img
            src={deliveryImg}
            alt="Delivery courier with pizza"
            className="delivery-image"
            loading="lazy"
          />
        </div>

        <div className="delivery-content">
          <div className="delivery-header">
            <span className="delivery-pill">DELIVERY</span>
            <h2 className="delivery-headline">Hot at your door.</h2>
          </div>

          <div className="delivery-grid">
            <div className="delivery-card">
              <span className="delivery-icon">
                <i className="fas fa-clock"></i>
              </span>
              <div className="delivery-card-text">
                <h3 className="delivery-card-title">25–35 min</h3>
                <p className="delivery-card-desc">Average delivery time in the city center.</p>
              </div>
            </div>

            <div className="delivery-card">
              <span className="delivery-icon">
                <i className="fas fa-map-marker-alt"></i>
              </span>
              <div className="delivery-card-text">
                <h3 className="delivery-card-title">10 mi radius</h3>
                <p className="delivery-card-desc">We deliver across downtown & nearby suburbs.</p>
              </div>
            </div>

            <div className="delivery-card">
              <span className="delivery-icon">
                <i className="fas fa-truck"></i>
              </span>
              <div className="delivery-card-text">
                <h3 className="delivery-card-title">Free over $30</h3>
                <p className="delivery-card-desc">Complimentary delivery on orders over $30.</p>
              </div>
            </div>

            <div className="delivery-card">
              <span className="delivery-icon">
                <i className="fas fa-utensils"></i>
              </span>
              <div className="delivery-card-text">
                <h3 className="delivery-card-title">Pickup ready</h3>
                <p className="delivery-card-desc">Skip the wait — collect in 15 minutes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Delivery;