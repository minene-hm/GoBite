import React, { useRef } from 'react';
import { FiChevronLeft, FiChevronRight, FiHeart } from 'react-icons/fi';
import './Menu.css';
import item1 from '../../assets/menu-item1.jpg';
import item2 from '../../assets/menu-item2.jpg';
import item3 from '../../assets/menu-item3.jpg';
import item4 from '../../assets/menu-item4.jpg';
import item5 from '../../assets/menu-item5.jpg';
import item6 from '../../assets/menu-item6.jpg';
import item7 from '../../assets/menu-item7.jpg';
import item8 from '../../assets/menu-item8.jpg';
import item9 from '../../assets/menu-item9.jpg';
import item10 from '../../assets/menu-item10.jpg';

const menuItems = [
  {
    id: 1,
    name: "Classic Mojito",
    description: "Refreshing lime and fresh mint infused cold beverage served over crushed ice.",
    price: "250 DA",
    image: item6,
  },
  {
    id: 2,
    name: "Pizza Anchovy",
    description: "Traditional Neapolitan crust topped with savory premium anchovies, black olives, and fresh mozzarella blocks.",
    price: "900 DA",
    image: item5,
  },
  {
    id: 3,
    name: "Fries",
    description: "Crispy golden fries served with ketchup.",
    price: "240 DA", 
    image: item4,
  },
  {
    id: 4,
    name: "BBQ Chicken Pizza",
    description: "Shredded chicken breast layer with smoky barbecue sauce base, melted cheese, and fresh cilantro.",
    price: "700 DA",
    image: item3,
  },
  {
    id: 5,
    name: "Crispy Chicken Burger",
    description: "Golden fried chicken breast fillet layered with cheddar, red onions, lettuce, and signature spicy house sauce.",
    price: "650 DA",
    image: item2,
  },
  {
    id: 6,
    name: "Pizza Supreme Pepperoni",
    description: "Loaded pepperoni slices with mixed sweet peppers, onions, mushrooms, and house marinara.",
    price: "800 DA",
    image: item1,
  },
  {
    id: 7,
    name: "Mint Lemonade Cold Drink",
    description: "Iced blended refreshing green mint elixir, perfect for hot summer days.",
    price: "200 DA",
    image: item10,
  },
  {
    id: 8,
    name: "Chicken Shawarma Wraps",
    description: "Toasted flatbread wraps packed with seasoned grilled chicken, fresh greens, tomatoes, and garlic cream.",
    price: "450 DA",
    image: item7,
  },
  {
    id: 9,
    name: "Premium Lamb Chops",
    description: "Flame-grilled tender lamb chops marinated in rosemary herbs, served in a clean dish.",
    price: "1,800 DA",
    image: item8,
  },
  {
    id: 10,
    name: "Loaded Cheesy Chicken Bucket",
    description: "Crispy chicken bites over a bed of fries, heavily drizzled with warm cheddar cheese sauce and BBQ lines.",
    price: "600 DA",
    image: item9,
  }
];

const Menu = ({ id })=> {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section className="menu-section" id={id}>
      <div className="menu-container">
        <h2 className="menu-title">Our Menu</h2>

        <div className="slider-wrapper">
          <button className="arrow arrow-left" onClick={scrollLeft} aria-label="Scroll left">
            <FiChevronLeft />
          </button>
          <div className="menu-slider" ref={sliderRef}>
            {menuItems.map((item) => (
              <div className="menu-card" key={item.id}>
                <div className="card-image-wrapper">
                  <img src={item.image} alt={item.name} className="card-image" />
                </div>
                <button className="heart-btn" aria-label="Add to favorites">
                  <FiHeart />
                </button>
                <div className="card-content">
                  <h3 className="card-title">{item.name}</h3>
                  <p className="card-description">{item.description}</p>
                </div>
                <div className="card-footer">
                  <span className="card-price">{item.price}</span>
                  <button className="card-add-btn">add to cart +</button>
                </div>
              </div>
            ))}
          </div>
          <button className="arrow arrow-right" onClick={scrollRight} aria-label="Scroll right">
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;