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

        {/* Right — bundle poster (uploaded design) */}
        <div className="relative">
          <button onClick={() => window.dispatchEvent(new Event('open-purchase-modal'))} className="relative w-full rounded-3xl overflow-hidden border-2 border-orange-300 shadow-2xl shadow-orange-500/25 group block bg-white">
            <img
              src="https://customer-assets.emergentagent.com/job_digital-hub-168/artifacts/pvkfwr6n_WhatsApp%20Image%202026-07-08%20at%206.56.56%20PM.jpeg"
              alt="The Ultimate All-In-One Mega Bundle — ₹499"
              className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-500"
            />
          </button>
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
