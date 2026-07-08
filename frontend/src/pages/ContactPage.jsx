import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Mail, Clock } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-[#fef8ee] font-sans">
      <Header />
      <main className="pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <Link to="/" className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-semibold text-sm mb-6">
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="text-center mb-10">
            <div className="inline-block px-4 py-1.5 rounded-full border border-orange-300 bg-orange-100 text-orange-700 text-xs font-bold tracking-[0.2em]">CONTACT US</div>
            <h1 className="font-black text-4xl md:text-5xl mt-4 text-slate-900 tracking-tight">
              Get in <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-slate-600 mt-4 max-w-xl mx-auto">
              Reach out to us via email and we&apos;ll get back to you as soon as possible.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <a
              href="mailto:digitalhubvault@gmail.com"
              className="group rounded-2xl border border-orange-200/60 bg-white p-6 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/10 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-amber-50 border border-orange-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Mail className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-[10px] tracking-[0.2em] text-orange-600 font-bold mt-4">EMAIL US</div>
              <div className="font-black text-lg text-slate-900 mt-1 break-all">digitalhubvault@gmail.com</div>
              <div className="text-slate-500 text-sm mt-2">Click to open your email client</div>
            </a>

            <div className="rounded-2xl border border-orange-200/60 bg-white p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-amber-50 border border-orange-300 flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-[10px] tracking-[0.2em] text-orange-600 font-bold mt-4">RESPONSE TIME</div>
              <div className="font-black text-lg text-slate-900 mt-1">Within 24 hours</div>
              <div className="text-slate-500 text-sm mt-2">Monday to Saturday</div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
