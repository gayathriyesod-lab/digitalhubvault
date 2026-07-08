import React from 'react';
import { Zap, ChevronRight } from 'lucide-react';

const LimitedOffer = () => {
  const sold = 172;
  const total = 200;
  const remaining = total - sold;
  const pct = (sold / total) * 100;

  return (
    <section className="relative py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="relative rounded-3xl border border-orange-500/30 bg-gradient-to-b from-orange-500/[0.08] to-transparent overflow-hidden p-8 md:p-12">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-amber-500/20 blur-3xl" />

          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-400 bg-orange-100 text-orange-700 text-xs font-bold tracking-[0.2em]">
              <Zap className="w-4 h-4 fill-orange-400 text-orange-600" /> LIMITED-TIME LAUNCH OFFER
            </div>
            <h2 className="font-black text-3xl md:text-5xl mt-5 text-slate-900 tracking-tight">
              Secure <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Lifetime Access</span> Before The Price Increases
            </h2>

            <div className="mt-8 max-w-xl mx-auto">
              <div className="text-xs tracking-[0.3em] text-orange-700 font-bold">LIMITED TIME OFFER 🔥</div>
              <div className="mt-4 flex justify-between text-xs font-bold tracking-widest text-slate-600">
                <span>{total} COPIES AVAILABLE</span>
                <span>{sold} COPIES SOLD OUT</span>
              </div>
              <div className="mt-3 h-3 bg-white rounded-full overflow-hidden border border-orange-200/60">
                <div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-3 text-sm font-bold text-orange-600">🔥 Only {remaining} copies remaining</div>
            </div>

            <div className="mt-8 inline-flex flex-col items-center">
              <div className="text-xs text-slate-500">Original Value: <span className="line-through">₹2,000+</span></div>
              <div className="mt-2 text-[10px] tracking-[0.3em] text-slate-400 font-bold">TODAY&apos;S SPECIAL OFFER:</div>
              <div className="font-black text-6xl md:text-7xl bg-gradient-to-b from-amber-200 to-orange-500 bg-clip-text text-transparent mt-2">₹499</div>
            </div>

            <button onClick={() => document.getElementById('final')?.scrollIntoView({ behavior: 'smooth' })} className="mt-8 inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold px-8 py-4 rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] transition-all">
              Unlock Lifetime Access Now <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LimitedOffer;
