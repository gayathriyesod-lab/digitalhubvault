import React, { useEffect, useState } from 'react';
import { Clock, ChevronRight, Menu, X } from 'lucide-react';

const Header = () => {
  const [time, setTime] = useState({ h: 14, m: 59, s: 45 });
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s -= 1;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 14; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const pad = (n) => n.toString().padStart(2, '0');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/85 border-b border-orange-500/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
        <button onClick={() => scrollTo('hero')} className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/40 flex items-center justify-center">
            <div className="w-5 h-5 rounded-sm bg-gradient-to-br from-orange-400 to-amber-500 rotate-45"></div>
          </div>
          <div className="text-left leading-none">
            <div className="font-black text-xl tracking-tight">
              <span className="text-slate-900">DIGITAL</span><span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">HUB</span>
            </div>
            <div className="text-[10px] tracking-[0.3em] text-orange-700 mt-1">DIGITALHUB VAULT</div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo('included')} className="text-slate-700 hover:text-orange-600 transition-colors text-sm font-medium">What&apos;s Inside</button>
          <button onClick={() => scrollTo('faqs')} className="text-slate-700 hover:text-orange-600 transition-colors text-sm font-medium">FAQs</button>
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border border-orange-500/40 bg-orange-500/5">
            <Clock className="w-4 h-4 text-orange-600" />
            <span className="text-xs font-mono font-bold text-orange-700 tracking-wider">CLOSING IN: {pad(time.h)}:{pad(time.m)}:{pad(time.s)}</span>
          </div>
          <div className="hidden md:block text-right leading-tight">
            <div className="text-[10px] tracking-[0.2em] text-slate-500">LIFETIME ACCESS</div>
            <div className="font-bold text-slate-900">
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">₹499</span>
              <span className="text-xs text-slate-500 ml-1">Only</span>
            </div>
          </div>
          <button onClick={() => window.dispatchEvent(new Event('open-purchase-modal'))} className="group hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold px-4 md:px-5 py-2.5 rounded-lg text-sm shadow-lg shadow-orange-500/30 transition-all hover:shadow-orange-500/50 hover:scale-[1.02]">
            Get Access Now
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-slate-700">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-orange-500/10 bg-white/90 px-4 py-4 space-y-3">
          <button onClick={() => scrollTo('included')} className="block w-full text-left text-slate-700 py-2">What&apos;s Inside</button>
          <button onClick={() => scrollTo('faqs')} className="block w-full text-left text-slate-700 py-2">FAQs</button>
          <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-orange-500/40 bg-orange-500/5 w-fit">
            <Clock className="w-4 h-4 text-orange-600" />
            <span className="text-xs font-mono font-bold text-orange-700">CLOSING IN: {pad(time.h)}:{pad(time.m)}:{pad(time.s)}</span>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
