import React, { useState, useEffect } from 'react';
import { Gift, X, Sparkles, ArrowRight } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

export const ReferralBanner: React.FC<{ onBookNow: () => void }> = ({ onBookNow }) => {
  const [refCode, setRefCode] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('ref');
    if (code) {
      setRefCode(code.toUpperCase());
      localStorage.setItem('deepika_applied_referral_code', code.toUpperCase());
    } else {
      const stored = localStorage.getItem('deepika_applied_referral_code');
      if (stored) {
        setRefCode(stored);
      }
    }
  }, []);

  if (!refCode || dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-neutral-950 py-2.5 px-4 shadow-xl border-b border-amber-300 relative z-50 animate-in slide-in-from-top duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs">
        
        <div className="flex items-center gap-2">
          <Gift className="w-4 h-4 text-neutral-950 shrink-0 animate-bounce" />
          <span className="font-medium">
            <strong className="font-extrabold uppercase">Referral Benefit Unlocked!</strong> You were referred with code{' '}
            <span className="font-mono bg-neutral-950 text-amber-300 px-2 py-0.5 rounded-full text-[11px] font-bold">
              {refCode}
            </span>
            . Enjoy <strong className="underline">₹500 OFF</strong> on your booking!
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              playClickSound();
              onBookNow();
            }}
            className="px-3.5 py-1 rounded-full bg-neutral-950 text-amber-300 hover:bg-neutral-900 font-bold text-[11px] flex items-center gap-1 transition-all shadow-md active:scale-95"
          >
            <span>Book with ₹500 OFF</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            onClick={() => {
              playClickSound();
              setDismissed(true);
            }}
            className="p-1 text-neutral-950 hover:text-neutral-800 transition-colors"
            title="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
