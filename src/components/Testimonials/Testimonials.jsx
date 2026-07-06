import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah mohamed',
    initials: 'SM',
    role: 'Food Blogger',
    text: 'The best pizza I\'ve ever had! The crust is perfectly crispy, and the toppings are always fresh. I keep coming back for more.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Aymen Lamine',
    initials: 'AL',
    role: 'Local Guide',
    text: 'Incredible atmosphere and even better food. The staff is friendly, and the service is top‑notch.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Nora M',
    initials: 'NM',
    role: 'Restaurant Critic',
    text: 'Pizza House delivers on every level. From the wood‑fired oven to the fresh ingredients, every bite is a taste of Italy.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Ahmed L ',
    initials: 'AL',
    role: 'Regular Customer',
    text: 'My family and I love coming here. The kids adore the pepperoni pizza, and I appreciate the quality of the ingredients.',
    rating: 4,
  },
  {
    id: 5,
    name: 'Jessica Lee',
    initials: 'JL',
    role: 'Food Enthusiast',
    text: 'Absolutely delicious! The gluten‑free options are fantastic, and the staff is very accommodating. Five stars all the way.',
    rating: 5,
  },
  {
    id: 6,
    name: 'Mohamed Nadhir',
    initials: 'MN',
    role: 'Yelp Reviewer',
    text: 'Hands down the best pizza in town. The dough is light and airy, the sauce is rich, and the cheese is perfectly melted.',
    rating: 5,
  },
];

const Testimonials = ({id}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerPage = 3;

  const totalPages = Math.ceil(testimonials.length / cardsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };
  const startIdx = currentIndex * cardsPerPage;
  const visibleCards = testimonials.slice(startIdx, startIdx + cardsPerPage);

  return (
    <section className="testimonials-section" id={id}>
      <div className="testimonials-container">
        <div className="testimonials-header">
          <span className="testimonials-pill">LOVED BY</span>
          <h2 className="testimonials-headline">Words from our regulars</h2>
        </div>
        <div className="testimonials-carousel">
          <button
            className="testimonials-arrow testimonials-arrow-left"
            onClick={prevSlide}
            aria-label="Previous testimonials"
          >
            <FiChevronLeft />
          </button>
          <div className="testimonials-track">
            {visibleCards.map((item) => (
              <div className="testimonial-card" key={item.id}>
                {/* Star Rating */}
                <div className="card-stars">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`star ${i < item.rating ? 'filled' : ''}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="card-text">“{item.text}”</p>
                <div className="card-user">
                  <div className="user-avatar">{item.initials}</div>
                  <div className="user-info">
                    <span className="user-name">{item.name}</span>
                    <span className="user-role">{item.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            className="testimonials-arrow testimonials-arrow-right"
            onClick={nextSlide}
            aria-label="Next testimonials"
          >
            <FiChevronRight />
          </button>
        </div>
        <div className="testimonials-dots">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`dot ${i === currentIndex ? 'dot-active' : ''}`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to testimonial page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;