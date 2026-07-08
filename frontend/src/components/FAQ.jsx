import React from 'react';
import { faqs } from '../data/mock';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQ = () => {
  return (
    <section id="faqs" className="relative py-20 md:py-24">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-100 text-orange-700 text-xs font-bold tracking-[0.2em]">FREQUENTLY ASKED QUESTIONS</div>
          <h2 className="font-black text-3xl md:text-5xl mt-4 text-slate-900 tracking-tight">
            Common Inquiries <span className="block bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Got Questions? We Have Answers</span>
          </h2>
          <p className="text-slate-500 mt-4">Everything you need to know about files delivery, licensing permissions, updates, and secure gateway checkouts.</p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="rounded-xl border border-orange-200/60 bg-white px-5 data-[state=open]:border-orange-500/30 data-[state=open]:bg-orange-500/[0.03] transition-all">
              <AccordionTrigger className="text-left hover:no-underline py-5">
                <div className="flex items-center gap-4">
                  <span className="text-orange-600 font-mono font-bold text-sm">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-bold text-slate-900">{f.q}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 pl-11 pb-5 leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
