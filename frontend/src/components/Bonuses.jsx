import React from 'react';
import { bonuses } from '../data/mock';
import { Check, Gift, ArrowRight } from 'lucide-react';

const Bonuses = () => {
  return (
    <section className="relative py-20 md:py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(135deg, rgba(251,146,60,0.4) 0%, transparent 50%, rgba(245,158,11,0.3) 100%)' }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-100 text-orange-700 text-xs font-bold tracking-[0.2em]">
            <Gift className="w-4 h-4" /> EXCLUSIVE FREE BONUSES
          </div>
          <h2 className="font-black text-3xl md:text-5xl mt-4 text-slate-900 tracking-tight max-w-3xl mx-auto">
            Exclusive Bonuses Worth <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">₹2,000</span> Included Free
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Get these premium bonuses absolutely free when you purchase the Ultimate Mega Bundle today.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {bonuses.map((b, i) => (
            <div key={i} className="relative rounded-2xl border border-orange-500/25 bg-gradient-to-b from-orange-500/[0.06] to-transparent p-6 hover:border-orange-500/50 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-xs font-bold tracking-wider">Bonus {b.number}</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 rounded-md px-2 py-1 tracking-wider">FREE BONUS</span>
              </div>
              <h3 className="font-black text-2xl text-slate-900 mt-4">{b.title}</h3>
              <p className="text-slate-500 text-sm mt-2">{b.desc}</p>
              <div className="mt-5 pt-4 border-t border-orange-100/70">
                <div className="text-[10px] tracking-[0.2em] text-slate-400 font-bold mb-3">WHAT YOU GET:</div>
                <div className="space-y-2">
                  {b.items.map((it, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-orange-600 shrink-0" />
                      {it}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-orange-100/70 flex items-center justify-between">
                <span className="text-[10px] font-bold text-orange-700 tracking-widest">100% EXCLUSIVE FREEBIE</span>
                <button onClick={() => window.dispatchEvent(new Event('open-purchase-modal'))} className="flex items-center gap-1 text-orange-600 text-sm font-bold hover:gap-2 transition-all">Unlock Free <ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bonuses;
