import React, { useState, useEffect, useRef } from 'react';
import './Hero.css';
import slide1 from '../../assets/hero-pizza.jpg';
import slide2 from '../../assets/hero-burger.jpg';
import slide3 from '../../assets/hero-side.jpg';

const slides = [slide1, slide2, slide3];
const slideDuration = 5000; 

const CinematicHero = ({ id }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const progressRef = useRef(null);
  const sectionRef = useRef(null);
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const startProgress = () => {
    setProgress(0);
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / slideDuration) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        progressRef.current = requestAnimationFrame(step);
      } else {
        goToNext();
      }
    };
    progressRef.current = requestAnimationFrame(step);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const goToSlide = (index) => {
    if (index === currentSlide) return;
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (progressRef.current) {
      cancelAnimationFrame(progressRef.current);
    }
    startProgress();
    return () => {
      if (progressRef.current) {
        cancelAnimationFrame(progressRef.current);
      }
    };
  }, [currentSlide]);

  useEffect(() => {
    return () => {
      if (progressRef.current) {
        cancelAnimationFrame(progressRef.current);
      }
    };
  }, []);

  return (
    <section className="cinematic-hero" ref={sectionRef} id={id}>
      <div className={`cinematic-container ${isVisible ? 'visible' : ''}`}>
        <div className="cinematic-text">
          <h1 className="cinematic-headline">Taste the Difference.</h1>
          <p className="cinematic-subhead">
            Discover handcrafted meals made with premium ingredients,
            bold flavors, and a passion for great food.
          </p>
          <button className="cinematic-cta" onClick={scrollToMenu}>
            Order Now
          </button>
        </div>

        <div className="cinematic-carousel">
          <div className="carousel-track">
            {slides.map((src, index) => (
              <div
                key={index}
                className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
              >
                <img src={src} alt={`Hero slide ${index + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
          <div className="carousel-indicators">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              >
                <span className="indicator-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="indicator-bar">
                  <div
                    className="indicator-fill"
                    style={{
                      width: index === currentSlide ? `${progress}%` : '0%',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicHero;