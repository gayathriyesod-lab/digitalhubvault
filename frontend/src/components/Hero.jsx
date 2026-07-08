import React from 'react';
import { Flame, Star, ChevronRight, Play, Download, Shield, HeartHandshake, Infinity as InfinityIcon, Users, Package, Zap, KeyRound } from 'lucide-react';
import { CATEGORY_ICONS } from './CategoryIcons';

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
                  <span className="text-slate-400 line-through text-lg font-semibold">₹ 5000</span>
                  <span className="text-[11px] font-bold tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-300 rounded-md px-2 py-1">90% OFF TODAY</span>
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-5xl font-black text-slate-900">₹499</span>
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

        {/* Right — bundle poster (recreated in cream + orange palette) */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden border-2 border-orange-300 bg-gradient-to-br from-[#fff8ec] via-[#fef1d4] to-[#ffe4b8] shadow-2xl shadow-orange-500/25">
            {/* Decorative ribbon */}
            <div className="absolute -top-2 right-6 w-6 h-24 bg-gradient-to-b from-orange-500 to-amber-600 rounded-b-lg shadow-md" />
            <div className="absolute -top-2 right-14 w-6 h-24 bg-gradient-to-b from-orange-500 to-amber-600 rounded-b-lg shadow-md opacity-80" />

            <div className="relative p-5 md:p-7">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="font-black text-2xl md:text-3xl leading-tight text-slate-900">THE ULTIMATE</div>
                  <div className="font-black text-2xl md:text-3xl leading-tight bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">ALL-IN-ONE</div>
                  <div className="font-black text-2xl md:text-3xl leading-tight bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">MEGA BUNDLE</div>
                  <div className="mt-3 h-0.5 w-10 bg-orange-500 rounded-full" />
                  <div className="text-[13px] text-slate-800 font-bold mt-3">Launch. Scale. Profit.</div>
                  <div className="text-[12px] text-slate-700 mt-0.5">Your digital empire <span className="text-orange-600 font-bold">starts here.</span></div>
                </div>
                <div className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-full bg-white border-4 border-orange-500 flex flex-col items-center justify-center text-slate-900 shadow-xl shadow-orange-500/30">
                  <div className="font-black text-xl md:text-2xl leading-none bg-gradient-to-b from-orange-500 to-amber-600 bg-clip-text text-transparent">₹499</div>
                  <div className="text-[8px] font-bold tracking-wider mt-1 text-orange-600">ONLY</div>
                  <div className="text-[7px] font-bold tracking-wider text-slate-500 mt-0.5">LIMITED TIME</div>
                </div>
              </div>

              {/* Product tile grid — poster-style with icon + count + label */}
              <div className="mt-5 grid grid-cols-4 gap-2">
                {[
                  { icon: 'Canva', c: '150K+', l: 'Canva Templates' },
                  { icon: 'Graphic', c: '100K+', l: 'Graphic Assets' },
                  { icon: 'Reels', c: '80K+', l: 'Reels Bundle' },
                  { icon: 'AIPrompt', c: '50K+', l: 'AI Prompts' },
                  { icon: 'Shirt', c: '100K+', l: 'T-Shirt Designs' },
                  { icon: 'Video', c: '75K+', l: 'Stock Videos' },
                  { icon: 'Edit', c: '60K+', l: 'Video Editing' },
                  { icon: 'Motion', c: '50K+', l: 'Motion Graphics' },
                  { icon: 'Lightroom', c: '40K+', l: 'Lightroom' },
                  { icon: 'Svg', c: '50K+', l: 'SVG Icons' },
                  { icon: 'Mockup', c: '40K+', l: 'Mockups' },
                  { icon: 'PowerPoint', c: '25K+', l: 'PowerPoint' },
                  { icon: 'Font', c: '30K+', l: 'Fonts' },
                  { icon: 'Image', c: '25K+', l: 'Photos' },
                  { icon: 'WordPress', c: '20K+', l: 'WordPress' },
                  { icon: 'Plugin', c: '15K+', l: 'Plugins' },
                  { icon: 'Business', c: '20K+', l: 'Business' },
                  { icon: 'Adobe', c: '15K+', l: 'Adobe' },
                  { icon: 'Premiere', c: '10K+', l: 'Premiere Pro' },
                  { icon: 'AfterEffects', c: '10K+', l: 'After Effects' },
                ].map((t, i) => {
                  const Icon = CATEGORY_ICONS[t.icon];
                  return (
                    <div
                      key={i}
                      className="relative aspect-[3/4] rounded-md bg-white border border-orange-200 flex flex-col overflow-hidden shadow-sm"
                    >
                      {/* Icon slot — top ~55% */}
                      <div className="flex-[1.4] flex items-center justify-center bg-gradient-to-b from-orange-50/60 to-white">
                        {Icon && (
                          <Icon
                            className="w-6 h-6 md:w-7 md:h-7 text-[#F97316]"
                            strokeWidth={1.8}
                          />
                        )}
                      </div>
                      {/* Curved orange accent */}
                      <div className="relative h-1.5">
                        <svg
                          viewBox="0 0 100 6"
                          preserveAspectRatio="none"
                          className="w-full h-full"
                        >
                          <path
                            d="M0 6 L0 3 Q50 -2 100 3 L100 6 Z"
                            fill="url(#tileAccent)"
                          />
                          <defs>
                            <linearGradient
                              id="tileAccent"
                              x1="0"
                              y1="0"
                              x2="1"
                              y2="0"
                            >
                              <stop offset="0%" stopColor="#f97316" />
                              <stop offset="100%" stopColor="#f59e0b" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                      {/* Text slot — count + label */}
                      <div className="flex-1 flex flex-col items-center justify-center px-1 py-1 bg-white">
                        <div className="text-[10px] md:text-[11px] font-black text-orange-600 leading-none">
                          {t.c}
                        </div>
                        <div className="text-[7px] md:text-[8px] text-slate-700 mt-0.5 leading-tight font-semibold uppercase tracking-tight text-center">
                          {t.l}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Highlight strip */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {['2,000GB+ Courses', 'Business Bundle', 'Creator Toolkit', 'Growth Bundle'].map((label, i) => (
                  <div key={i} className="rounded-md bg-gradient-to-br from-orange-500 to-amber-500 text-white text-[9px] md:text-[10px] font-bold text-center py-2 px-1 leading-tight shadow-sm">
                    {label}
                  </div>
                ))}
              </div>

              {/* Feature highlights — no PLR / no MRR / no resell */}
              <div className="mt-4 rounded-lg bg-white border border-orange-200 p-3">
                <div className="text-[10px] font-black tracking-widest text-orange-700 mb-2">WHAT YOU GET</div>
                <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
                  {['Lifetime Access', 'Instant Download', 'Commercial Use', 'Beginner Friendly', 'One-Time Payment', 'Regular Updates'].map((f, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-700 font-semibold">
                      <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth="4"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </div>
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={() => window.dispatchEvent(new Event('open-purchase-modal'))} className="mt-4 w-full py-3 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-black text-sm tracking-wide shadow-lg shadow-orange-500/30 transition-all">
                GET INSTANT ACCESS NOW
              </button>
            </div>
          </div>
          <p className="text-slate-600 text-sm mt-4 leading-relaxed">
            Everything you need to Start, Scale &amp; Profit from digital products. Launch your digital empire overnight with over 1 Million+ high-converting ready-to-use assets.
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
