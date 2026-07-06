import React, { useRef, useEffect, useState } from 'react';
import './About.css';
import centerImg from '../../assets/about-center.jpg';
import leftImg from '../../assets/about-left.jpg';
import rightImg from '../../assets/about-right.jpg';

const About = ({id}) => {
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
      { threshold: 0.5 } 
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" ref={sectionRef} id={id}>
      <div className="about-container">
        <div className="about-text">
          <span className={`about-badge ${isVisible ? 'animate-badge' : ''}`}>
            About Us
          </span>
          <h2 className={`about-headline ${isVisible ? 'animate-headline' : ''}`}>
            Great taste, fresh ingredients, <br />
            and exceptional service—that's <br />
            what makes every visit special.
          </h2>
          <p className={`about-body ${isVisible ? 'animate-body' : ''}`}>
            At Pizza House, we're passionate about creating delicious meals that
            bring people together. Our menu features a wide variety of freshly
            prepared favorites, from handcrafted pizzas and juicy burgers to
            crispy fries, sandwiches, refreshing drinks, and more—all made with
            carefully selected, high-quality ingredients.
          </p>
        </div>

        <div className="about-collage">
          <img
            className={`collage-center ${isVisible ? 'animate-center' : ''}`}
            src={centerImg}
            alt="Our restaurant interior"
          />
          <img
            className="collage-left rotate-left"
            src={leftImg}
            alt="Signature dish"
          />
          <img
            className="collage-right rotate-right"
            src={rightImg}
            alt="Fresh side dish"
          />
        </div>
      </div>
    </section>
  );
};

export default About;