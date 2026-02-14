import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Facilities from './components/Facilities.tsx';
import WhyChooseUs from './components/WhyChooseUs.tsx';
import Reviews from './components/Reviews.tsx';
import Gallery from './components/Gallery.tsx';
import Location from './components/Location.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import FloatingActions from './components/FloatingActions.tsx';

const App: React.FC = () => {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Facilities />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
};

export default App;