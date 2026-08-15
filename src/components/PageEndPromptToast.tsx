import React, { useState, useEffect } from 'react';
import { Calendar, MessageCircle, Phone, X, Sparkles, HeartHandshake } from 'lucide-react';
import { BUSINESS_WHATSAPP, BUSINESS_PHONE } from '../config/businessData';
import { playModalOpenSound, playClickSound } from '../utils/soundEffects';

interface PageEndPromptToastProps {
  onOpenBooking?: (serviceName?: string) => void;
}

export const PageEndPromptToast: React.FC<PageEndPromptToastProps> = ({ onOpenBooking }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight;

      // Trigger when user scrolls to within 300px of the bottom of the page
      if (windowHeight + scrollY >= totalHeight - 300) {
        if (!isVisible) {
          setIsVisible(true);
          playModalOpenSound();
        }
      } else {
        // Optional: keep it visible once shown or hide when scrolled far away up
        if (scrollY < totalHeight - 800) {
          setIsVisible(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVisible, isDismissed]);

  const handleDismiss = () => {
    playClickSound();
    setIsDismissed(true);
    setIsVisible(false);
  };

  const handleBookClick = () => {
    playClickSound();
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      const bookingEl = document.getElementById('booking');
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  if (isDismissed) return null;

  return (
    <div
      aria-live="polite"
      className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 max-w-sm sm:max-w-md w-[calc(100%-2rem)] sm:w-auto transition-all duration-500 transform ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
      }`}
    >
      <div className="relative p-4 sm:p-5 rounded-2xl bg-neutral-900/95 backdrop-blur-xl border border-amber-500/40 shadow-2xl shadow-amber-500/10 text-neutral-100 overflow-hidden ring-1 ring-amber-500/20">
        
        {/* Glow Accent line at top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500" />

        {/* Close Button */}
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 p-1.5 rounded-full text-neutral-400 hover:text-amber-300 hover:bg-neutral-800 transition-colors"
          aria-label="Dismiss prompt"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Toast Content Header */}
        <div className="flex items-start gap-3 pr-6">
          <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 shrink-0">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
              <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
              <span>Ready for Your Transformation?</span>
            </div>

            <h4 className="text-sm sm:text-base font-serif font-bold text-neutral-100 leading-snug">
              Book Your Special Occasion Date
            </h4>

            <p className="text-xs text-neutral-300 leading-relaxed font-light">
              Bridal dates for this wedding season are filling fast. Secure your appointment or reach out directly with Deepika!
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center gap-2">
          <button
            onClick={handleBookClick}
            className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-95 transition-all shadow-md"
          >
            <Calendar className="w-3.5 h-3.5 fill-neutral-950" />
            <span>Book Appointment</span>
          </button>

          <a
            href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent('Hello Deepika Makeup Studio, I browsed your site and would like to inquire about booking my makeup slot!')}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-md shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
