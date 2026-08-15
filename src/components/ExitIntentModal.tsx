import React, { useState, useEffect } from 'react';
import { Sparkles, X, Gift, Copy, Check, Calendar, ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_WHATSAPP } from '../config/businessData';
import { playClickSound, playModalOpenSound } from '../utils/soundEffects';

interface ExitIntentModalProps {
  onClaimDiscount: (couponCode: string) => void;
}

export const ExitIntentModal: React.FC<ExitIntentModalProps> = ({ onClaimDiscount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const couponCode = 'WELCOME10';

  useEffect(() => {
    // Check if user already dismissed or claimed in this session
    const hasSeenExitModal = sessionStorage.getItem('deepika_exit_intent_shown');
    if (hasSeenExitModal) return;

    let timerId: NodeJS.Timeout;

    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger when mouse moves out of top of browser window
      if (e.clientY <= 10) {
        if (!sessionStorage.getItem('deepika_exit_intent_shown')) {
          sessionStorage.setItem('deepika_exit_intent_shown', 'true');
          playModalOpenSound();
          setIsOpen(true);
        }
      }
    };

    // Delay binding mouseleave by 4 seconds so it doesn't pop up immediately on page load
    timerId = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave);
    }, 4000);

    return () => {
      clearTimeout(timerId);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleClose = () => {
    playClickSound();
    setIsOpen(false);
  };

  const handleCopyCode = () => {
    playClickSound();
    navigator.clipboard.writeText(couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleApplyAndBook = () => {
    playClickSound();
    onClaimDiscount(couponCode);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-lg rounded-3xl bg-neutral-900 border border-amber-500/40 p-6 sm:p-8 shadow-2xl overflow-hidden space-y-6">
        
        {/* Background Decorative Gold Radial */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-neutral-950 text-neutral-400 hover:text-amber-300 hover:bg-neutral-800 border border-neutral-800 transition-all z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon & Tag */}
        <div className="space-y-3 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-600 text-neutral-950 shadow-xl shadow-amber-500/20 mx-auto">
            <Gift className="w-7 h-7" />
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
              Wait! Special Exclusive Offer
            </span>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-100 pt-1">
              Get <span className="text-amber-400">10% OFF</span> Your First Booking
            </h3>

            <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-sm mx-auto">
              Before you go, claim your 10% welcome discount on any HD Bridal or Party Makeup package at Deepika Sharma Makeup Studio.
            </p>
          </div>
        </div>

        {/* Coupon Code Display Box */}
        <div className="p-4 rounded-2xl bg-neutral-950 border border-amber-500/40 space-y-2 text-center relative">
          <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
            Your First Booking Coupon Code
          </div>

          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl font-mono font-black text-amber-300 tracking-widest select-all">
              {couponCode}
            </span>

            <button
              onClick={handleCopyCode}
              className="p-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-1 transition-all"
              title="Copy code"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={handleApplyAndBook}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-xl shadow-amber-500/20 active:scale-95"
          >
            <Calendar className="w-4 h-4" />
            <span>Apply 10% Discount & Book Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent('Hello Deepika Studio! I received the WELCOME10 coupon code for 10% OFF my first booking. I would like to inquire about date availability.')}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="w-full py-3 px-6 rounded-2xl bg-neutral-950 hover:bg-neutral-800 border border-amber-500/30 text-amber-300 font-semibold text-xs flex items-center justify-center gap-2 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Claim Offer on WhatsApp</span>
          </a>
        </div>

        {/* No Thanks Dismiss */}
        <div className="text-center pt-1">
          <button
            onClick={handleClose}
            className="text-[11px] text-neutral-500 hover:text-neutral-300 transition-colors underline"
          >
            No thanks, I will pay full price
          </button>
        </div>

      </div>
    </div>
  );
};
