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
import PurchaseModal from './components/PurchaseModal';
import LegalPage from './pages/LegalPage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

const Landing = () => (
  <div className="min-h-screen bg-[#fef8ee] text-slate-800 font-sans overflow-x-hidden">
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
    <PurchaseModal />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/legal/:slug" element={<LegalPage />} />
        <Route path="/privacy" element={<LegalPage slugProp="privacy" />} />
        <Route path="/terms" element={<LegalPage slugProp="terms" />} />
        <Route path="/refund" element={<LegalPage slugProp="refund" />} />
        <Route path="/shipping" element={<LegalPage slugProp="shipping" />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
