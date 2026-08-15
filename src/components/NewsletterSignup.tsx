import React, { useState } from 'react';
import { Mail, Sparkles, CheckCircle2, AlertCircle, Send, ShieldCheck } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

export const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (val: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(val.trim());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (error) {
      if (validateEmail(value)) {
        setError(null);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address (e.g. name@example.com).');
      return;
    }

    setError(null);
    setIsLoading(true);

    // Store in local storage leads list
    setTimeout(() => {
      try {
        const existing = localStorage.getItem('deepika_newsletter_subscribers');
        const subscribersList: string[] = existing ? JSON.parse(existing) : [];
        if (!subscribersList.includes(email.trim().toLowerCase())) {
          subscribersList.push(email.trim().toLowerCase());
          localStorage.setItem('deepika_newsletter_subscribers', JSON.stringify(subscribersList));
        }
      } catch (err) {
        console.error('Failed to save newsletter lead', err);
      }

      setIsLoading(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-neutral-900/90 border border-amber-500/30 shadow-xl relative overflow-hidden my-8">
      
      {/* Glow effect */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Left Info Column */}
        <div className="lg:col-span-6 space-y-2 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>VIP Beauty Insider</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-100">
            Subscribe for Seasonal Bridal Discount Updates
          </h3>

          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Be the first to receive exclusive festival makeover offers, bridal package early-bird discounts, and makeup masterclass announcements. No spam, ever.
          </p>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-6">
          {isSubmitted ? (
            <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center gap-3 animate-in fade-in duration-300">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-emerald-200">
                  Subscription Confirmed!
                </div>
                <div className="text-xs text-emerald-300/90 font-light">
                  Thank you! You will now receive early bridal discount notifications at <strong className="font-mono text-emerald-100">{email}</strong>.
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex flex-col sm:flex-row items-stretch gap-2">
                
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address (e.g. bride@gmail.com)"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-950 border text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none transition-all ${
                      error
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                        : 'border-neutral-800 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-md shrink-0 active:scale-95 disabled:opacity-50"
                >
                  {isLoading ? (
                    <span>Subscribing...</span>
                  ) : (
                    <>
                      <span>Get Discounts</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Client-Side Validation Error Message */}
              {error && (
                <div className="flex items-center gap-1.5 text-xs text-red-400 pt-1 font-medium animate-in fade-in">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5 text-[11px] text-neutral-400 pt-0.5 font-light">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>We respect your privacy. Unsubscribe anytime with 1-click.</span>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
