import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Segments from './components/Segments';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import TrustedPartners from './components/TrustedPartners';

function App() {
  return (
    <div className="font-sans text-slate-900 bg-white">
      <Navbar />
      <Hero />
      <About />
      <Segments />
      <TrustedPartners />
      <Gallery />
      <Contact />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
