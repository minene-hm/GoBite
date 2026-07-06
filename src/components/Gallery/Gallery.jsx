import React from 'react';
import './Gallery.css';
import defaultMain from '../../assets/feature-pizza-pull.jpg';
import defaultSides from '../../assets/feature-fries-ketchup.jpg';
import defaultDrinks from '../../assets/feature-cola-ice.jpg';
import defaultDelivery from '../../assets/feature-pizza-box.jpg';

const FeatureGrid = ({id, 
  mainImg = defaultMain,
  sidesImg = defaultSides,
  drinksImg = defaultDrinks,
  deliveryImg = defaultDelivery,
}) => {
  return (
    <section className="feature-grid-section" id={id}>
      <div className="feature-grid-container">
                <div className="feature-grid-header">
          <span className="feature-grid-pill">GALLERY</span>
          <h2 className="feature-grid-headline">Behind the oven</h2>
        </div>
        <div className="feature-main-card">
          <img src={mainImg} alt="Pizza slice being pulled with fork" loading="lazy" />
        </div>
        <div className="feature-right-cluster">
          <div className="feature-upper-row">
            <div className="feature-mini-card">
              <img src={sidesImg} alt="Fries with ketchup" loading="lazy" />
            </div>
            <div className="feature-mini-card">
              <img src={drinksImg} alt="Iced cola with ice cubes" loading="lazy" />
            </div>
          </div>
          <div className="feature-wide-card">
            <img src={deliveryImg} alt="Pizza delivery box" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;