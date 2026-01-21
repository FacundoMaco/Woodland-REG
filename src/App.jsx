import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoStrip from './components/LogoStrip';
import Story from './components/Story';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-woodland-dark overflow-x-hidden selection:bg-woodland-gold selection:text-woodland-navy">
      <Navbar />
      <Hero />
      <LogoStrip />
      <Story />
      <Portfolio />
      <Footer />
    </div>
  );
}

export default App;
