import React from 'react';
import { Sparkles, Star, Quote, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../config/businessData';
import { ScrollReveal } from './ScrollReveal';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-neutral-950 text-neutral-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <HeartHandshake className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Verified Client Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-amber-100 tracking-tight leading-tight">
              Loved By 1,500+ Happy Brides
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl mx-auto">
              Read genuine experiences from our brides, clients, and academy graduates.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <ScrollReveal key={t.id} direction="up" delay={0.1 * (idx % 2)}>
              <div
                className="p-8 rounded-3xl bg-neutral-900 border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 shadow-xl relative flex flex-col justify-between space-y-6 h-full"
              >
                <Quote className="w-10 h-10 text-amber-400/20 absolute top-6 right-6 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-300 text-amber-300" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-sm sm:text-base text-neutral-200 font-light italic leading-relaxed">
                    "{t.comment}"
                  </p>
                </div>

                {/* Author Footer */}
                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="flex items-center gap-1.5 font-serif font-bold text-amber-300 text-base">
                      <span>{t.name}</span>
                      <span title="Verified Client">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 inline" />
                      </span>
                    </div>
                    <span className="block text-neutral-400 text-xs">{t.event}</span>
                  </div>

                  <div className="text-right text-[11px] text-neutral-500 space-y-0.5">
                    <span className="block">{t.location}</span>
                    <span className="block">{t.date}</span>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};

