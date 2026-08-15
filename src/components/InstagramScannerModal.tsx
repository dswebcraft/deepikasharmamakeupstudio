import React, { useState } from 'react';
import { X, Instagram, QrCode, ExternalLink, Sparkles, Upload } from 'lucide-react';
import { BUSINESS_INSTAGRAM_HANDLE, BUSINESS_INSTAGRAM_LINK } from '../config/businessData';
import { useAdmin } from '../context/AdminContext';

interface InstagramScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstagramScannerModal: React.FC<InstagramScannerModalProps> = ({ isOpen, onClose }) => {
  const { isAdmin } = useAdmin();
  const [customInstaQr, setCustomInstaQr] = useState<string>(() => {
    return localStorage.getItem('custom_insta_qr') || '';
  });

  const handleUploadInstaQr = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const resultStr = event.target.result as string;
          setCustomInstaQr(resultStr);
          try {
            localStorage.setItem('custom_insta_qr', resultStr);
          } catch (err) {
            console.warn('LocalStorage limit reached:', err);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearInstaQr = () => {
    setCustomInstaQr('');
    localStorage.removeItem('custom_insta_qr');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-neutral-900 border border-amber-500/30 rounded-3xl p-6 shadow-2xl overflow-hidden">
        
        {/* Background Glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-600/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-600/20 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="text-center mb-6 space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Instagram className="w-3.5 h-3.5 text-pink-400" />
            <span>Official Instagram Scanner</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-amber-100">
            Scan & Follow Studio
          </h3>
          <p className="text-xs text-neutral-400 font-light">
            Scan with your Instagram app camera or phone scanner to view latest real bride transformations & academy reels.
          </p>
        </div>

        {/* Instagram QR Scanner Frame - Matching user uploaded image gradient */}
        <div className="relative rounded-2xl p-6 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 shadow-xl flex flex-col items-center justify-center text-center">
          
          {/* White Card Container */}
          <div className="w-full bg-white rounded-2xl p-6 shadow-2xl flex flex-col items-center space-y-4 text-neutral-900">
            
            {/* Real SVG or Custom Uploaded Instagram QR Pattern */}
            <div className="relative w-56 h-56 p-3 bg-white rounded-xl flex items-center justify-center border-2 border-dashed border-indigo-200 overflow-hidden">
              {customInstaQr ? (
                <img
                  src={customInstaQr}
                  alt="Custom Instagram QR Code"
                  className="w-full h-full object-contain"
                />
              ) : (
                <svg viewBox="0 0 200 200" className="w-full h-full text-indigo-600 fill-current">
                  {/* QR Finder patterns */}
                  {/* Top-Left */}
                  <rect x="10" y="10" width="50" height="50" rx="12" fill="none" stroke="#3b82f6" strokeWidth="8" />
                  <circle cx="35" cy="35" r="12" fill="#3b82f6" />
                  {/* Top-Right */}
                  <rect x="140" y="10" width="50" height="50" rx="12" fill="none" stroke="#3b82f6" strokeWidth="8" />
                  <circle cx="165" cy="35" r="12" fill="#3b82f6" />
                  {/* Bottom-Left */}
                  <rect x="10" y="140" width="50" height="50" rx="12" fill="none" stroke="#3b82f6" strokeWidth="8" />
                  <circle cx="35" cy="165" r="12" fill="#3b82f6" />

                  {/* Center Instagram Camera Icon */}
                  <rect x="75" y="75" width="50" height="50" rx="14" fill="#3b82f6" />
                  <rect x="83" y="83" width="34" height="34" rx="9" fill="none" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="100" cy="100" r="8" fill="none" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="109" cy="91" r="2.5" fill="#ffffff" />
                </svg>
              )}
            </div>

            {/* Handle Display */}
            <div className="pt-1">
              <span className="text-lg sm:text-xl font-extrabold text-indigo-600 tracking-wide block font-mono">
                {BUSINESS_INSTAGRAM_HANDLE}
              </span>
              <span className="text-[11px] text-neutral-500 font-medium">
                Deepika Sharma Makeup Studio Barabanki
              </span>
            </div>

            {/* Upload Custom QR Option (Admin Only) */}
            {isAdmin && (
              <div className="pt-2 border-t border-neutral-200 w-full flex items-center justify-center gap-2 animate-in fade-in">
                <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold hover:brightness-110 transition-all flex items-center gap-1.5 shadow-sm">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Custom Insta QR</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadInstaQr}
                    className="hidden"
                  />
                </label>

                {customInstaQr && (
                  <button
                    onClick={handleClearInstaQr}
                    className="px-2.5 py-1.5 rounded-xl bg-neutral-200 text-neutral-700 text-xs font-semibold hover:bg-neutral-300 transition-all"
                  >
                    Reset QR
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 flex flex-col gap-2">
          <a
            href={BUSINESS_INSTAGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-semibold text-sm hover:opacity-95 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Instagram className="w-4 h-4" />
            <span>Open Profile on Instagram</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            onClick={onClose}
            className="w-full py-2.5 text-xs text-neutral-400 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
