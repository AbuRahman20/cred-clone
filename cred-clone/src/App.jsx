import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Features from './components/Features';
import Security from './components/Security';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-neutral-950 text-white min-h-screen font-sans selection:bg-white selection:text-black antialiased scroll-smooth">
      <Navbar />
      <Hero />
      <Trust />
      <Features />
      <Security />
      <Footer />
    </div>
  );
}

export default App;