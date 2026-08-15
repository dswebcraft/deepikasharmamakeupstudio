import React from 'react';
import { Sparkles, Crown } from 'lucide-react';

interface GoldDividerProps {
  className?: string;
  variant?: 'sparkle' | 'crown' | 'simple';
}

export const GoldDivider: React.FC<GoldDividerProps> = ({ className = '', variant = 'sparkle' }) => {
  return (
    <div className={`relative flex items-center justify-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 ${className}`}>
      {/* Left Gradient Line */}
      <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 via-amber-400/60 to-amber-500/80" />

      {/* Center Ornament */}
      {variant !== 'simple' && (
        <div className="mx-3 sm:mx-5 flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-[11px] font-semibold uppercase tracking-widest shadow-lg shrink-0">
          {variant === 'crown' ? (
            <Crown className="w-3.5 h-3.5 text-amber-400" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          )}
          <span className="font-serif italic text-amber-200/90 tracking-wider">Luxury Artistry</span>
        </div>
      )}

      {/* Right Gradient Line */}
      <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-amber-500/20 via-amber-400/60 to-amber-500/80" />
    </div>
  );
};
