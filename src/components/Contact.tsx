import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, Navigation } from 'lucide-react';
import { BUSINESS_ADDRESS, BUSINESS_PHONE, BUSINESS_WHATSAPP, BUSINESS_EMAIL, BUSINESS_TIMINGS, BUSINESS_GPS_LINK, BUSINESS_MAP_IFRAME_SRC } from '../config/businessData';
import { ScrollReveal } from './ScrollReveal';

export const Contact: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', query: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-neutral-950 text-neutral-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Visit Our Studio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-amber-100 tracking-tight leading-tight">
              Contact & Studio Location
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl mx-auto">
              We are eager to welcome you! Drop by for a personal consultation, navigate using GPS, or message us directly.
            </p>
          </div>
        </ScrollReveal>

        {/* Symmetrical Equal-Height Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Unified Contact Info & Quick Callback Form */}
          <ScrollReveal direction="right" delay={0.2} className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-neutral-900 border border-amber-500/20 shadow-2xl flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              <h3 className="text-xl font-serif font-bold text-amber-100 border-b border-neutral-800 pb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-400" />
                <span>Studio Contact & Address</span>
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm text-neutral-300 font-light">
                
                <div className="flex items-start gap-3 p-3 rounded-2xl bg-neutral-950/80 border border-neutral-800">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-amber-200 text-xs uppercase tracking-wide">Studio Address</span>
                    <span className="text-xs text-neutral-300 leading-snug">{BUSINESS_ADDRESS}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-2xl bg-neutral-950/80 border border-neutral-800">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-amber-200 text-xs uppercase tracking-wide">Phone / WhatsApp</span>
                    <a href={`tel:${BUSINESS_PHONE}`} className="hover:text-amber-300 transition-colors font-bold text-amber-100 text-xs">
                      {BUSINESS_PHONE}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-2xl bg-neutral-950/80 border border-neutral-800">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-amber-200 text-xs uppercase tracking-wide">Email</span>
                    <a href={`mailto:${BUSINESS_EMAIL}`} className="hover:text-amber-300 transition-colors text-xs truncate block">
                      {BUSINESS_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-2xl bg-neutral-950/80 border border-neutral-800">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-amber-200 text-xs uppercase tracking-wide">Studio Hours</span>
                    <span className="text-xs">{BUSINESS_TIMINGS}</span>
                  </div>
                </div>

              </div>

              {/* Direct Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent('Hello Deepika Makeup Studio, I want to inquire about studio appointments.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-500 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href={`tel:${BUSINESS_PHONE}`}
                  className="flex-1 py-3 px-4 rounded-xl border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Direct Call</span>
                </a>
              </div>
            </div>

            {/* Quick Callback Request Form */}
            <div className="pt-4 border-t border-neutral-800 space-y-3">
              <h4 className="text-sm font-serif font-bold text-amber-100 flex items-center gap-2">
                <Send className="w-4 h-4 text-amber-400" />
                <span>Quick Callback Request</span>
              </h4>

              {formSubmitted ? (
                <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Thank you! Our studio coordinator will call you back shortly.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-100 text-xs focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Your Mobile Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-100 text-xs focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Short Query (e.g. Bridal quote for Nov 20)"
                    value={formData.query}
                    onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-100 text-xs focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-neutral-800 border border-amber-500/40 text-amber-200 font-bold text-xs flex items-center justify-center gap-2 hover:bg-neutral-700 transition-all shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Request Callback</span>
                  </button>
                </form>
              )}
            </div>

          </ScrollReveal>

          {/* Right Column: Full-Height Interactive Map Card */}
          <ScrollReveal direction="left" delay={0.3} className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-neutral-900 border border-amber-500/30 shadow-2xl flex flex-col justify-between space-y-4 h-full min-h-[500px]">
            
            <div className="flex items-center justify-between gap-2 border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2 text-amber-100 font-serif font-bold text-lg">
                <Navigation className="w-5 h-5 text-amber-400" />
                <span>Deepika Studio Map & Directions</span>
              </div>
              <a
                href={BUSINESS_GPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 font-bold text-xs flex items-center gap-1.5 hover:brightness-110 transition-all shadow-md shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open GPS Link</span>
              </a>
            </div>

            {/* Live Interactive Google Map Frame with full height fill */}
            <div className="w-full flex-1 min-h-[380px] rounded-2xl overflow-hidden border border-neutral-800 shadow-inner bg-neutral-950">
              <iframe
                title="Deepika Sharma Makeup Studio & Academy Map"
                src={BUSINESS_MAP_IFRAME_SRC}
                className="w-full h-full border-0 filter saturate-120 contrast-105"
                loading="lazy"
                allowFullScreen
              />
            </div>

            <div className="border-t border-neutral-800 pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400 font-light">
              <p>📍 Studio: <span className="text-amber-200 font-medium">Lakhpedabagh Rd, Barabanki, UP</span></p>
              <a
                href={BUSINESS_GPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 font-medium hover:underline flex items-center gap-1"
              >
                <span>Navigate on Google Maps</span>
              </a>
            </div>

          </ScrollReveal>

        </div>

      </div>
    </section>
  );
};

