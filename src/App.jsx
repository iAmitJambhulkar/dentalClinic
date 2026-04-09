import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWorks from './components/HowItWorks';
import InteractiveBeforeAfter from './components/InteractiveBeforeAfter';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <HowItWorks />
      <InteractiveBeforeAfter />
      <BookingSection />
      <Footer />
    </div>
  );
}

export default App;
