import React from 'react';
import { categories } from '../data/mock';
import { CATEGORY_ICONS } from './CategoryIcons';
import { Check, ArrowRight, Package } from 'lucide-react';

const WhatsIncluded = () => {
  return (
    <section id="included" className="relative py-20 md:py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-orange-500/5 blur-[140px]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 rounded-full border border-orange-300 bg-orange-100 text-orange-700 text-xs font-bold tracking-[0.2em]">EVERYTHING INCLUDED</div>
          <h2 className="font-black text-3xl md:text-5xl mt-4 text-slate-900 tracking-tight">
            What&apos;s Included In <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">The Bundle?</span>
          </h2>
        </div>

        {/*
          Each card is a fixed-proportion frame (min-height 540 on md+, flex column).
          Icon panel takes ~58% of the card height, text section fills the rest.
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => {
            const Icon = CATEGORY_ICONS[cat.icon] || Package;
            return (
              <article
                key={i}
                className="group relative rounded-2xl bg-white border border-orange-200/60 shadow-sm hover:shadow-xl hover:shadow-orange-500/15 hover:border-orange-400 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col min-h-[560px]"
              >
                {/* ── Icon panel (≈58% of card height) ────────────────── */}
                <div className="relative flex-[1.4] min-h-[300px] bg-gradient-to-b from-[#fff5e2] via-[#fff1d1] to-white flex items-center justify-center overflow-hidden">
                  {/* Dotted texture backdrop */}
                  <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                      backgroundImage: 'radial-gradient(circle, #f97316 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                  />
                  {/* Radial glow behind the icon */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-56 h-56 rounded-full bg-orange-300/20 blur-3xl" />
                  </div>

                  {/* Icon frame — standardized 144×144, icon 88×88 */}
                  <div className="relative w-36 h-36 rounded-3xl bg-white border-2 border-orange-300 flex items-center justify-center shadow-lg shadow-orange-500/15 group-hover:scale-105 group-hover:rotate-[-3deg] transition-transform duration-300">
                    <Icon
                      className="w-[88px] h-[88px] text-[#F97316]"
                      strokeWidth={1.6}
                    />
                  </div>

                  {/* Count chip pinned top-right */}
                  <span className="absolute top-4 right-4 text-[11px] font-black text-white bg-gradient-to-r from-orange-500 to-amber-500 rounded-full px-3 py-1 shadow-md shadow-orange-500/30 tracking-wider">
                    {cat.count}
                  </span>

                  {/* Curved orange accent — signature poster look */}
                  <div className="absolute bottom-0 left-0 right-0 h-8">
                    <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="w-full h-full">
                      <path d="M0 40 L0 20 Q200 -10 400 20 L400 40 Z" fill="url(#grad-accent)" />
                      <defs>
                        <linearGradient id="grad-accent" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#f97316" />
                          <stop offset="100%" stopColor="#f59e0b" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>

                {/* ── Info panel (≈42%) ─────────────────────────────── */}
                <div className="relative p-6 pt-5 flex flex-col flex-1">
                  {/* Quantity — primary text below icon */}
                  <div className="text-center">
                    <div className="inline-flex items-baseline gap-1">
                      <span className="font-black text-2xl bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent leading-none">
                        {cat.count}
                      </span>
                      <span className="text-[11px] font-bold text-orange-600 tracking-widest uppercase">Items</span>
                    </div>
                    {/* Category name */}
                    <h3 className="font-black text-lg md:text-xl text-slate-900 mt-1.5 leading-tight">
                      {cat.title}
                    </h3>
                  </div>

                  {/* Description — muted secondary */}
                  <p className="text-slate-500 text-[13px] mt-3 leading-relaxed text-center">
                    {cat.desc}
                  </p>

                  {/* Files list */}
                  <div className="mt-4 pt-4 border-t border-orange-100/70">
                    <div className="text-[10px] tracking-[0.2em] text-slate-400 font-bold mb-2 text-center">
                      FILES INCLUDE
                    </div>
                    <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
                      {cat.files.map((f, j) => (
                        <div key={j} className="flex items-center gap-1.5 text-xs text-slate-600">
                          <Check className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-1 text-orange-600 text-sm font-semibold group-hover:gap-2 transition-all">
                    Ready to use <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatsIncluded;
