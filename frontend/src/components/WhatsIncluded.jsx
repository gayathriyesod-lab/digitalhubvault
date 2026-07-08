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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => {
            const Icon = CATEGORY_ICONS[cat.icon] || Package;
            return (
              <div key={i} className="group relative rounded-2xl border border-orange-200/60 bg-white p-6 hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  {/* Standardized 64x64 icon slot with 32x32 icon (perfectly centered, uniform padding) */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-100 to-amber-50 border border-orange-300 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                    <Icon className="w-8 h-8 text-orange-600" />
                  </div>
                  <span className="text-xs font-bold text-orange-700 bg-orange-100 border border-orange-300 rounded-md px-2.5 py-1">{cat.count} Items</span>
                </div>
                <h3 className="font-black text-xl text-slate-900 mt-4">{cat.title}</h3>
                <p className="text-slate-500 text-sm mt-2 leading-relaxed">{cat.desc}</p>

                <div className="mt-4 pt-4 border-t border-orange-100/70">
                  <div className="text-[10px] tracking-[0.2em] text-slate-400 font-bold mb-2">FILES INCLUDE:</div>
                  <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
                    {cat.files.map((f, j) => (
                      <div key={j} className="flex items-center gap-1.5 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1 text-orange-600 text-sm font-semibold group-hover:gap-2 transition-all">
                  Ready to use <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatsIncluded;
