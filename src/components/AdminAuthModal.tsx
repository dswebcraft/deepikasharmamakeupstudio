import React, { useState } from 'react';
import { Lock, ShieldCheck, X, Eye, EyeOff, KeyRound, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

export const AdminAuthModal: React.FC = () => {
  const { isAdmin, isAdminModalOpen, setIsAdminModalOpen, loginAdmin, logoutAdmin } = useAdmin();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [showPin, setShowPin] = useState(false);

  if (!isAdminModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();

    if (loginAdmin(pin)) {
      playSuccessSound();
      setPin('');
      setError('');
    } else {
      setError('Incorrect Admin PIN. Please try again.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={() => setIsAdminModalOpen(false)}
    >
      <div
        className="bg-neutral-900 border border-amber-500/40 rounded-3xl max-w-md w-full p-6 shadow-2xl relative text-neutral-100 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Lock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-amber-100 text-lg">
                Owner Admin Access
              </h3>
              <p className="text-xs text-neutral-400">
                Unlock studio image & logo editing controls
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdminModalOpen(false)}
            className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-amber-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isAdmin ? (
          <div className="space-y-4 text-center py-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-emerald-300">Admin Mode is Currently Active</h4>
              <p className="text-xs text-neutral-400 mt-1">
                You can currently upload and replace photos, logos, and gallery images. Regular visitors will NOT see these buttons unless logged in.
              </p>
            </div>

            <button
              onClick={() => {
                playClickSound();
                logoutAdmin();
                setIsAdminModalOpen(false);
              }}
              className="w-full py-3 rounded-2xl bg-neutral-800 hover:bg-red-950/80 border border-red-500/30 text-red-300 font-bold text-xs transition-all"
            >
              Lock & Logout (Return to Client Mode)
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-neutral-300 leading-relaxed">
              Enter your Studio Owner Passcode to unlock photo and logo editing controls.
            </p>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-amber-200">
                Admin Passcode
              </label>
              <div className="relative">
                <input
                  type={showPin ? 'text' : 'password'}
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter Passcode"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-neutral-950 border border-neutral-800 focus:border-amber-400 text-neutral-100 text-sm outline-none transition-all"
                  autoFocus
                />
                <KeyRound className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-amber-400"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {error && <p className="text-xs text-red-400 font-medium">{error}</p>}
            </div>

            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80 text-[11px] text-neutral-400 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Restricted to Deepika Sharma Makeup Studio management only. Normal visitors cannot access editing tools.</span>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsAdminModalOpen(false)}
                className="flex-1 py-3 rounded-xl bg-neutral-800 text-neutral-300 text-xs font-semibold hover:bg-neutral-700 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 font-bold text-xs hover:brightness-110 transition-all shadow-lg"
              >
                Unlock Admin Mode
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
