import React from 'react';
import { ChevronRight, Zap, Lock, Star } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section id="final" className="relative py-20">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="relative rounded-3xl border border-orange-500/30 bg-gradient-to-b from-[#180c02] to-[#0b0503] overflow-hidden p-8 md:p-14 text-center">
          <div className="absolute -top-40 -right-32 w-96 h-96 rounded-full bg-orange-500/15 blur-[100px]" />
          <div className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full bg-amber-500/15 blur-[100px]" />

          <div className="relative">
            <div className="inline-block px-4 py-1.5 rounded-full border border-orange-400 bg-orange-100 text-orange-700 text-[11px] font-bold tracking-[0.2em]">
              CLOSING WARNING: SPECIAL ₹299 OFFER EXPIRES SOON
            </div>
            <h2 className="font-black text-3xl md:text-5xl mt-5 text-slate-900 tracking-tight">
              Launch Your <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Digital Business</span> Today
            </h2>

            <div className="mt-10 inline-flex flex-col items-center">
              <div className="text-xs tracking-[0.2em] text-slate-400 font-bold">RETAIL WORTH VALUE:</div>
              <div className="text-lg text-slate-400 line-through font-bold mt-1">₹ 2000+</div>
              <div className="text-[10px] tracking-[0.3em] text-orange-700 font-bold mt-4">TODAY&apos;S SPECIAL OUTLET PRICE:</div>
              <div className="font-black text-7xl md:text-8xl bg-gradient-to-b from-amber-200 to-orange-500 bg-clip-text text-transparent mt-2">₹299</div>
            </div>

            <button onClick={() => window.dispatchEvent(new Event('open-purchase-modal'))} className="mt-8 inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-black text-lg px-10 py-5 rounded-xl shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 hover:scale-[1.02] transition-all">
              Get Instant Access Now <ChevronRight className="w-5 h-5" />
            </button>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-600">
              <div className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-orange-600" /> Instant access</div>
              <div className="h-3 w-px bg-slate-200" />
              <div className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-orange-600" /> Secure payment</div>
              <div className="h-3 w-px bg-slate-200" />
              <div className="flex items-center gap-1.5"><Star className="w-4 h-4 text-orange-600 fill-orange-400" /> Lifetime Access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
