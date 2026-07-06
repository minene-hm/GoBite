import React, { useState, useEffect, useRef } from 'react';
import './Contact.css';

const Contact = ({id}) => {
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
    <section className="contact-section" ref={sectionRef} id={id}>
      <div className={`contact-container ${isVisible ? 'visible' : ''}`}>
        <div className="contact-header">
          <span className="contact-pill">CONTACT</span>
          <h2 className="contact-headline">
            Come say <span className="contact-highlight">ciao.</span>
          </h2>
          <p className="contact-intro">
            Reservations, catering, or just a question about the menu — we'd love to hear from you.
          </p>
        </div>

        <div className="contact-middle">
          <div className="contact-cards-grid">
            <div className="contact-info-item">
              <span className="contact-info-icon"><i className="fas fa-map-marker-alt"></i></span>
              <div className="contact-info-text">
                <span className="contact-info-label">VISIT</span>
                <span className="contact-info-detail">Boulvard - Blida , Algeria</span>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon"><i className="fas fa-phone-alt"></i></span>
              <div className="contact-info-text">
                <span className="contact-info-label">CALL</span>
                <span className="contact-info-detail">028664897</span>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon"><i className="fas fa-envelope"></i></span>
              <div className="contact-info-text">
                <span className="contact-info-label">EMAIL</span>
                <span className="contact-info-detail">hello@gobite.com</span>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon"><i className="fas fa-clock"></i></span>
              <div className="contact-info-text">
                <span className="contact-info-label">OPEN</span>
                <span className="contact-info-detail">Mon–Sun · 11:00 AM – 11:00 PM</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <div className="contact-form-card">
              <h3 className="contact-form-title">Send a message</h3>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="contact-form-row">
                  <div className="contact-form-group">
                    <label htmlFor="contact-name">Name</label>
                    <input type="text" id="contact-name" placeholder="Your Name" />
                  </div>
                  <div className="contact-form-group">
                    <label htmlFor="contact-phone">Phone</label>
                    <input type="tel" id="contact-phone" placeholder="028664897" />
                  </div>
                </div>

                <div className="contact-form-group contact-full-width">
                  <label htmlFor="contact-email">Email</label>
                  <input type="email" id="contact-email" placeholder="you@gmail.com" />
                </div>

                <div className="contact-form-group contact-full-width">
                  <label htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" rows="4" placeholder="What's on your mind?"></textarea>
                </div>

                <button type="submit" className="contact-submit-btn">Send message</button>
              </form>
            </div>
          </div>
        </div>

        <div className="contact-map-wrapper">
          <div className="contact-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3198.342166565773!2d2.8735!3d36.4804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e78c2b2e6c4b3%3A0x6a4a2b3c5d7f8e9!2sBlida%2C%20Algeria!5e0!3m2!1sen!2sfr!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Carte de Blida, Algérie"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;