import React, { useState, useEffect } from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past 450px (past Hero section)
      if (window.scrollY > 450) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top of page"
      className={`fixed bottom-20 right-4 sm:bottom-8 sm:right-8 z-40 p-3 sm:p-3.5 rounded-full bg-neutral-900/90 backdrop-blur-md border border-amber-500/50 text-amber-300 shadow-2xl hover:bg-neutral-800 hover:border-amber-400 hover:text-amber-200 hover:scale-110 active:scale-95 transition-all duration-300 group flex items-center justify-center ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
      title="Back to top"
    >
      <ArrowUp className="w-5 h-5 text-amber-400 group-hover:-translate-y-0.5 transition-transform" />
      <span className="sr-only">Back to top</span>
      {/* Subtle pulse ring */}
      <span className="absolute -inset-0.5 rounded-full bg-amber-400/20 animate-pulse -z-10 group-hover:bg-amber-400/30" />
    </button>
  );
};
