import React from 'react';
import { Sparkles, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BUSINESS_WHATSAPP } from '../config/businessData';

interface FloatingAIButtonProps {
  onClick: () => void;
}

export const FloatingAIButton: React.FC<FloatingAIButtonProps> = ({ onClick }) => {
  const whatsappUrl = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi! I have a quick inquiry for Deepika Makeup Studio & Academy.")}`;

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      
      {/* Direct WhatsApp Chat Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 border border-emerald-400/50"
        title="Direct WhatsApp Chat for Quick Inquiry"
      >
        {/* Glow halo */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-40 blur-md group-hover:opacity-80 transition-opacity animate-pulse" />

        <div className="relative flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-100"></span>
          </span>
          <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
          <span className="tracking-wide">WhatsApp Chat</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </a>

      {/* Floating Sparkle AI Button */}
      <button
        onClick={onClick}
        className="group relative flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-rose-300 text-rose-950 font-bold text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-amber-200/50"
        title="Chat with Deepika AI Assistant"
      >
        {/* Glow halo */}
        <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 opacity-60 blur-md group-hover:opacity-100 transition-opacity animate-pulse" />

        <div className="relative flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-rose-950 animate-bounce" />
          <span className="font-serif tracking-wide uppercase">✨ Deepika AI</span>
        </div>
      </button>

    </div>
  );
};

