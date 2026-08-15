import React, { useState, useEffect } from 'react';
import { Gift, Copy, Check, Share2, Sparkles, MessageCircle, ArrowRight, Award, Users, Ticket } from 'lucide-react';
import { BUSINESS_WHATSAPP } from '../config/businessData';
import { playClickSound } from '../utils/soundEffects';

interface ReferralData {
  clientName: string;
  clientPhone: string;
  referralCode: string;
  referralLink: string;
  referralsCount: number;
  earnedDiscountCode: string;
}

export const ReferralProgramSection: React.FC = () => {
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [referralData, setReferralData] = useState<ReferralData | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Load existing referral data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('deepika_studio_referral');
    if (saved) {
      try {
        setReferralData(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse referral data', e);
      }
    }
  }, []);

  const generateReferralCode = (name: string) => {
    const cleanName = name.trim().toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) || 'STUDIO';
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `REF-${cleanName}-${randomNum}`;
  };

  const handleCreateReferral = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();

    if (!nameInput.trim() || !phoneInput.trim()) return;

    const code = generateReferralCode(nameInput);
    const baseUrl = window.location.origin + window.location.pathname;
    const link = `${baseUrl}?ref=${code}`;

    const newReferralData: ReferralData = {
      clientName: nameInput.trim(),
      clientPhone: phoneInput.trim(),
      referralCode: code,
      referralLink: link,
      referralsCount: 1, // Start with 1 welcome bonus referral credit
      earnedDiscountCode: `GLAM500-${code.slice(-4)}`
    };

    setReferralData(newReferralData);
    localStorage.setItem('deepika_studio_referral', JSON.stringify(newReferralData));
    setShowModal(true);
  };

  const handleCopyLink = () => {
    playClickSound();
    if (!referralData) return;
    navigator.clipboard.writeText(referralData.referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyCode = () => {
    playClickSound();
    if (!referralData) return;
    navigator.clipboard.writeText(referralData.earnedDiscountCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const whatsappShareText = referralData
    ? `Hey! Check out Deepika Sharma Makeup Studio in Barabanki for HD Bridal & Party Makeovers. Use my referral link to get ₹500 OFF on your booking: ${referralData.referralLink}`
    : '';

  return (
    <div id="referral" className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-amber-950/40 border border-amber-500/30 shadow-2xl relative overflow-hidden">
      
      {/* Decorative Gold Glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-500/20 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5 text-amber-400" />
              <span>Client Rewards Program</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-100 flex items-center gap-2">
              <span>Refer a Friend & Both Get ₹500 OFF</span>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </h3>
            <p className="text-xs text-neutral-300 font-light max-w-2xl">
              Share your love for Deepika Makeup Studio! Generate your custom referral link to invite friends. When they book, you both receive a ₹500 discount voucher on your next makeup session.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-neutral-900/90 border border-amber-500/30 px-4 py-2 rounded-2xl shrink-0 self-start md:self-center">
            <Users className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-amber-200 font-semibold">1,200+ Friends Referred</span>
          </div>
        </div>

        {/* Dynamic Content: Active Referral Card vs Link Generator Form */}
        {referralData ? (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              
              {/* Unique Link Card */}
              <div className="lg:col-span-2 p-5 rounded-2xl bg-neutral-900/90 border border-amber-500/40 space-y-3 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Your Personal Referral Link ({referralData.clientName})
                  </span>
                  <span className="text-[11px] font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
                    {referralData.referralCode}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={referralData.referralLink}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-200 text-xs font-mono select-all focus:outline-none"
                  />
                  
                  <button
                    onClick={handleCopyLink}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-800" />
                        <span>Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Earned Discount Code Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/60 to-neutral-900 border border-amber-500/40 space-y-3 flex flex-col justify-between shadow-lg">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                    <Ticket className="w-3.5 h-3.5" />
                    Unlocked Voucher
                  </div>
                  <div className="text-xl font-mono font-extrabold text-amber-200 tracking-wider">
                    {referralData.earnedDiscountCode}
                  </div>
                  <p className="text-[11px] text-neutral-300">
                    Use this discount code at online booking checkout for ₹500 OFF.
                  </p>
                </div>

                <button
                  onClick={handleCopyCode}
                  className="w-full py-2 px-3 rounded-xl bg-neutral-950 border border-amber-500/40 hover:bg-neutral-800 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{copiedCode ? 'Code Copied!' : 'Copy Coupon Code'}</span>
                </button>
              </div>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400 bg-neutral-950/60 p-3 rounded-2xl border border-neutral-800">
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Successful Referrals: <strong className="text-amber-300 font-mono text-sm">{referralData.referralsCount}</strong></span>
              </span>
              <button
                onClick={() => {
                  playClickSound();
                  setReferralData(null);
                  localStorage.removeItem('deepika_studio_referral');
                }}
                className="text-[11px] text-neutral-500 hover:text-amber-400 underline"
              >
                Generate New Referral Code
              </button>
            </div>
          </div>
        ) : (
          /* Generate Link Form */
          <form onSubmit={handleCreateReferral} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-amber-300 mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anjali Sharma"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-amber-300 mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate My Unique Referral Link</span>
                </button>
              </div>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
