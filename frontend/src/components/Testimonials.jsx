import React, { useState, useEffect, useRef } from 'react';
import { testimonials } from '../data/mock';
import { Star, MapPin, BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const scrollerRef = useRef(null);
  const [index, setIndex] = useState(0);

  const scrollTo = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    if (!card) return;
    const gap = 24;
    el.scrollBy({ left: (card.clientWidth + gap) * dir, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.querySelector('[data-card]');
      if (!card) return;
      setIndex(Math.round(el.scrollLeft / (card.clientWidth + 24)));
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-100 text-orange-700 text-xs font-bold tracking-[0.2em]">TESTIMONIALS</div>
          <h2 className="font-black text-3xl md:text-5xl mt-4 text-slate-900 tracking-tight">
            Hear From Satisfied Creators <span className="block bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Real Experiences, Real Growth</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Join over 15,000 satisfied freelancers, agency owners, and digital marketers around the world.</p>
        </div>

        <div className="relative">
          <div ref={scrollerRef} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
            {testimonials.map((t, i) => (
              <div key={i} data-card className="snap-start shrink-0 w-[92%] sm:w-[70%] md:w-[46%] lg:w-[31%] rounded-2xl border border-orange-200/60 bg-white p-6 hover:border-orange-500/30 transition-all">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-slate-700 mt-4 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-6 pt-5 border-t border-orange-100/70 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 border border-orange-300 flex items-center justify-center text-black font-black text-lg">
                    {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-bold"><BadgeCheck className="w-3.5 h-3.5" /> VERIFIED BUYER</span>
                  <span className="inline-flex items-center gap-1 text-slate-400"><MapPin className="w-3 h-3" /> {t.location}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={() => scrollTo(-1)} className="w-10 h-10 rounded-full border border-orange-300/50 bg-white hover:bg-orange-500/10 hover:border-orange-500/30 text-slate-900 flex items-center justify-center transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <div key={i} className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-orange-400' : 'w-1.5 bg-slate-200'}`} />
              ))}
            </div>
            <button onClick={() => scrollTo(1)} className="w-10 h-10 rounded-full border border-orange-300/50 bg-white hover:bg-orange-500/10 hover:border-orange-500/30 text-slate-900 flex items-center justify-center transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
