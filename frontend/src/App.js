import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatsIncluded from './components/WhatsIncluded';
import Bonuses from './components/Bonuses';
import LimitedOffer from './components/LimitedOffer';
import ForWhom from './components/ForWhom';
import FinalCTA from './components/FinalCTA';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { StickyCTA, LivePurchase } from './components/StickyElements';

const Landing = () => (
  <div className="min-h-screen bg-[#070403] text-white font-sans overflow-x-hidden">
    <Header />
    <main>
      <Hero />
      <WhatsIncluded />
      <Bonuses />
      <LimitedOffer />
      <ForWhom />
      <FinalCTA />
      <Testimonials />
      <FAQ />
    </main>
    <Footer />
    <LivePurchase />
    <StickyCTA />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
