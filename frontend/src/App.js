import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Equipment from './components/Equipment';
import PullupShowcase from './components/PullupShowcase';
import Programs from './components/Programs';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background min-h-screen text-white font-body">
      <Navbar />
      <Hero />
      <Equipment />
      <PullupShowcase />
      <Programs />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
