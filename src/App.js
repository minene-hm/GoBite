import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Offer from './components/Offer/Offer';
import Menu from './components/Menu/Menu';
import Gallery from './components/Gallery/Gallery';
import Testimonials from './components/Testimonials/Testimonials';
import Contact from './components/Contact/Contact';
import Delivery from './components/Delivery/Delivery';
import VideoBanner from './components/VideoBanner/VideoBanner';
import Footer from './components/Footer/Footer';
import './App.css';

const App = () => {
  return (
    <>
      <Navbar />
      <Hero id="home" />
      <About id="about" />
      <Offer id="specials" />
      <Menu id="menu"/>
      <Gallery id="gallery" />
      <VideoBanner id="video" />
      <Testimonials id="reviews" />
      <Delivery id="delivery" />
      <Contact id="contact" />
      <Footer />
    </>
  );
};

export default App;