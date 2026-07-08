import React, { useEffect, useState } from 'react';
import { liveNotifications } from '../data/mock';
import { Sparkles, X, ChevronRight } from 'lucide-react';

export const StickyCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-orange-500/20 bg-[#0a0605]/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex w-11 h-11 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/40 items-center justify-center shrink-0">
            <div className="w-5 h-5 rounded-sm bg-gradient-to-br from-orange-400 to-amber-500 rotate-45"></div>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-black text-sm md:text-base text-white truncate">ULTIMATE MEGA BUNDLE</span>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-md px-1.5 py-0.5 shrink-0">90% OFF</span>
            </div>
            <div className="text-[11px] md:text-xs text-white/60 truncate">₹199 only • Lifetime Access • 1M+ Digital Assets</div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block text-right leading-tight">
            <div className="text-[10px] tracking-widest text-white/50">TOTAL VALUE: <span className="line-through">₹ 2000</span></div>
            <div className="font-black text-white">
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">₹199</span>
              <span className="text-xs text-white/60 ml-1">only</span>
            </div>
          </div>
          <button onClick={() => document.getElementById('final')?.scrollIntoView({ behavior: 'smooth' })} className="group flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold px-4 md:px-5 py-3 rounded-lg text-sm shadow-lg shadow-orange-500/30 transition-all">
            Grab Access Now
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const LivePurchase = () => {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % liveNotifications.length);
        setVisible(true);
      }, 400);
    }, 5500);
    return () => clearInterval(t);
  }, [dismissed]);

  if (dismissed) return null;
  const n = liveNotifications[idx];

  return (
    <div className={`fixed bottom-20 md:bottom-24 left-4 z-40 max-w-xs rounded-xl border border-orange-500/25 bg-[#120904]/95 backdrop-blur-xl p-3 pr-8 shadow-2xl shadow-orange-900/40 transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
      <button onClick={() => setDismissed(true)} className="absolute top-2 right-2 text-white/40 hover:text-white">
        <X className="w-3.5 h-3.5" />
      </button>
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-black" />
        </div>
        <div>
          <div className="text-[9px] tracking-[0.2em] text-orange-300/70 font-bold">LIVE PURCHASES</div>
          <div className="text-xs text-white mt-0.5 leading-snug">
            <span className="font-bold">{n.name}</span> from <span className="text-orange-300">{n.city}</span> {n.action}
          </div>
        </div>
      </div>
    </div>
  );
};
