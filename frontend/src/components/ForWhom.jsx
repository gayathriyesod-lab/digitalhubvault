import React from 'react';
import { forWhom } from '../data/mock';
import { GraduationCap, Briefcase, Video, Building2, TrendingUp, Palette, Clapperboard, Home } from 'lucide-react';

const iconMap = {
  'Students': GraduationCap,
  'Freelancers': Briefcase,
  'Content Creators': Video,
  'Agencies': Building2,
  'Business Owners': TrendingUp,
  'Designers': Palette,
  'Video Editors': Clapperboard,
  'Housewives': Home
};

const ForWhom = () => {
  return (
    <section className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="font-black text-3xl md:text-5xl text-slate-900 tracking-tight">
            For Whom Is <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">This Mega Bundle?</span>
          </h2>
          <p className="text-slate-500 mt-4">Perfect for anyone building or scaling an online business.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {forWhom.map((w, i) => {
            const Icon = iconMap[w] || Briefcase;
            return (
              <div key={i} className="group rounded-2xl border border-orange-200/60 bg-white p-6 text-center hover:border-orange-500/40 hover:bg-orange-500/[0.04] transition-all hover:-translate-y-1">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/5 border border-orange-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-orange-600" />
                </div>
                <div className="font-bold text-slate-900 mt-4">{w}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ForWhom;
