import React from 'react';
import { Flame, Star, ChevronRight, Play, Download, Shield, HeartHandshake, Infinity as InfinityIcon, Users, Package, Zap, KeyRound } from 'lucide-react';

const Hero = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 -left-40 w-[500px] h-[500px] rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="absolute top-40 right-0 w-[400px] h-[400px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left */}
        <div>
          <h1 className="font-black text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-slate-900">
            ULTIMATE ALL-IN-ONE<br />
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-400 bg-clip-text text-transparent">MEGA BUNDLE</span>
          </h1>

          <div className="mt-8 rounded-xl border border-orange-500/30 bg-gradient-to-br from-orange-500/[0.08] to-transparent p-5 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-orange-500/15 border border-orange-500/40 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="font-bold text-slate-900 tracking-wide">LIMITED TIME OFFER</div>
                <p className="text-slate-500 text-sm mt-0.5">Standard pricing returns immediately once offer ends.</p>
              </div>
            </div>
          </div>

          <div id="pricing" className="mt-5 rounded-xl border border-orange-200/60 bg-white p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-400 line-through text-lg font-semibold">₹ 2000</span>
                  <span className="text-[11px] font-bold tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-300 rounded-md px-2 py-1">90% OFF TODAY</span>
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-5xl font-black text-slate-900">₹299</span>
                  <span className="text-slate-500 font-semibold tracking-widest text-sm">ONLY</span>
                </div>
                <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  One-time payment • Lifetime access
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <div className="text-slate-600 text-sm mt-1 font-semibold">4.9/5</div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button onClick={() => window.dispatchEvent(new Event('open-purchase-modal'))} className="group flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold px-6 py-4 rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] transition-all">
              Get Instant Access Now
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => scrollTo('included')} className="flex items-center justify-center gap-2 bg-white hover:bg-orange-50 border border-orange-300 text-slate-800 font-semibold px-6 py-4 rounded-xl transition-all">
              View Everything Included
              <Play className="w-4 h-4 fill-slate-800" />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-4">
            {[
              { icon: Download, label: 'Instant Download' },
              { icon: KeyRound, label: 'Commercial Use' },
              { icon: HeartHandshake, label: 'Premium Support' },
              { icon: InfinityIcon, label: 'Lifetime Access' }
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-slate-600">
                <Icon className="w-4 h-4 text-orange-600" />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Right — bundle poster */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden border border-orange-500/25 bg-gradient-to-br from-[#1a0f04] via-[#0d0704] to-[#1a0f04] shadow-2xl shadow-orange-900/40">
            <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(251,146,60,0.25), transparent 50%), radial-gradient(circle at 70% 80%, rgba(245,158,11,0.2), transparent 50%)' }} />
            <div className="relative p-6 md:p-8">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-black text-2xl md:text-3xl leading-tight bg-gradient-to-b from-amber-200 to-orange-500 bg-clip-text text-transparent">ULTIMATE ALL-IN-ONE</div>
                  <div className="font-black text-3xl md:text-4xl leading-tight bg-gradient-to-b from-amber-200 to-orange-500 bg-clip-text text-transparent">MEGA BUNDLE</div>
                  <div className="text-xs text-slate-600 mt-2 max-w-[240px]">Everything You Need To Start, Scale & Profit From Digital Products</div>
                </div>
                <div className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-amber-300 via-orange-500 to-amber-700 flex flex-col items-center justify-center text-black border-4 border-amber-200/50 shadow-xl shadow-amber-500/40">
                  <div className="text-[9px] font-bold tracking-wider">ONLY</div>
                  <div className="font-black text-lg md:text-xl leading-none">₹299</div>
                  <div className="text-[8px] font-bold tracking-wider mt-0.5">LIMITED</div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-4 gap-2">
                {[
                  { c: '150K', l: 'Canva' },
                  { c: '100K', l: 'Graphics' },
                  { c: '80K', l: 'Reels' },
                  { c: '50K', l: 'AI Prompts' },
                  { c: '100K', l: 'T-Shirts' },
                  { c: '75K', l: 'Videos' },
                  { c: '60K', l: 'Editing' },
                  { c: '50K', l: 'Motion' },
                  { c: '40K', l: 'Presets' },
                  { c: '50K', l: 'SVG' },
                  { c: '40K', l: 'Mockups' },
                  { c: '25K', l: 'PPT' },
                  { c: '30K', l: 'Fonts' },
                  { c: '25K', l: 'Photos' },
                  { c: '20K', l: 'WP' },
                  { c: '15K', l: 'Plugins' }
                ].map((tile, i) => (
                  <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-[#2a1a08] to-[#0e0703] border border-amber-500/25 flex flex-col items-center justify-center text-center p-1">
                    <div className="text-[11px] md:text-xs font-black bg-gradient-to-b from-amber-200 to-orange-400 bg-clip-text text-transparent">{tile.c}</div>
                    <div className="text-[8px] md:text-[9px] text-slate-500 mt-0.5">{tile.l}</div>
                  </div>
                ))}
              </div>

              <button onClick={() => window.dispatchEvent(new Event('open-purchase-modal'))} className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-black font-bold text-sm tracking-wide hover:from-orange-400 hover:to-amber-400 transition-all">
                GET INSTANT ACCESS NOW
              </button>
            </div>
          </div>
          <p className="text-slate-600 text-sm mt-4 leading-relaxed">
            Everything you need to Start, Scale & Profit from digital products. Launch your digital empire overnight with over 1 Million+ high-converting ready-to-sell assets.
          </p>
        </div>
      </div>

      {/* Trust indicators row */}
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 mt-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users, tag: 'HAPPY CLIENTS', title: '15,000+ Entrepreneurs', sub: 'Rated 4.9⭐ by global creators' },
            { icon: Package, tag: 'TOTAL ASSETS', title: '1,000,000+ Premium Files', sub: 'Largest available multi-niche library' },
            { icon: Zap, tag: 'DELIVERY', title: 'Instant Direct Access', sub: 'Direct elite high speed Drive links' },
            { icon: Shield, tag: 'USAGE LICENSE', title: 'Personal & Commercial Use', sub: 'Use across your own projects and client work' }
          ].map((s, i) => (
            <div key={i} className="rounded-xl border border-orange-200/60 bg-white p-5 hover:border-orange-500/30 hover:bg-orange-500/[0.03] transition-all">
              <div className="w-10 h-10 rounded-lg bg-orange-100 border border-orange-300 flex items-center justify-center mb-3">
                <s.icon className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-[10px] tracking-[0.2em] text-orange-700 font-bold">{s.tag}</div>
              <div className="text-slate-900 font-bold mt-1">{s.title}</div>
              <div className="text-slate-500 text-xs mt-1">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
