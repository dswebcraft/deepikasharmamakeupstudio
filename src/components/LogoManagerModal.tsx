import React, { useState, useEffect } from 'react';
import { X, Upload, RotateCcw, Check, Sparkles, Image as ImageIcon } from 'lucide-react';
import { StudioLogo } from './StudioLogo';
import { savePersistentImage, loadPersistentImage } from '../utils/imageStorage';

interface LogoManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogoManagerModal: React.FC<LogoManagerModalProps> = ({ isOpen, onClose }) => {
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [previewBg, setPreviewBg] = useState<'dark' | 'light'>('dark');
  const [successMsg, setSuccessMsg] = useState(false);

  useEffect(() => {
    loadPersistentImage('custom_studio_logo').then((val) => {
      setLogoPreview(val || localStorage.getItem('custom_studio_logo') || '');
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const resultStr = event.target.result as string;
          setLogoPreview(resultStr);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveLogo = async () => {
    if (logoPreview) {
      try {
        await savePersistentImage('custom_studio_logo', logoPreview);
        localStorage.setItem('custom_studio_logo', logoPreview);
        window.dispatchEvent(new Event('studio_logo_updated'));
        setSuccessMsg(true);
        setTimeout(() => {
          setSuccessMsg(false);
          onClose();
        }, 1200);
      } catch (err) {
        console.error('Failed to save logo:', err);
      }
    }
  };

  const handleResetDefault = async () => {
    localStorage.removeItem('custom_studio_logo');
    await savePersistentImage('custom_studio_logo', '');
    setLogoPreview('');
    window.dispatchEvent(new Event('studio_logo_updated'));
    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-neutral-900 border border-amber-500/40 rounded-3xl shadow-2xl overflow-hidden p-6 space-y-6 text-neutral-100">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-amber-100">
                Studio Logo Customizer
              </h3>
              <p className="text-xs text-neutral-400">
                Upload your official brand logo or emblem
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-amber-300 hover:bg-neutral-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Logo Preview Box */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span className="font-semibold text-amber-200">Current Logo Preview:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPreviewBg('dark')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  previewBg === 'dark' ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-800 text-neutral-400'
                }`}
              >
                Dark View
              </button>
              <button
                onClick={() => setPreviewBg('light')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  previewBg === 'light' ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-800 text-neutral-400'
                }`}
              >
                Light View
              </button>
            </div>
          </div>

          <div
            className={`w-full h-40 rounded-2xl border border-neutral-800 flex items-center justify-center p-4 transition-all ${
              previewBg === 'dark' ? 'bg-neutral-950' : 'bg-white text-neutral-950'
            }`}
          >
            {logoPreview ? (
              <img
                src={logoPreview}
                alt="Uploaded Studio Logo"
                className="max-h-28 max-w-full object-contain rounded-full border-2 border-amber-400 shadow-xl"
              />
            ) : (
              <div className="flex items-center justify-center">
                <StudioLogo className="w-20 h-20" showText={true} />
              </div>
            )}
          </div>
        </div>

        {/* Upload Action controls */}
        <div className="space-y-3">
          <label className="cursor-pointer w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 active:scale-98 transition-all shadow-lg">
            <Upload className="w-4 h-4" />
            <span>Upload Custom Logo Image (PNG / JPG / SVG)</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {logoPreview ? (
            <div className="flex gap-3">
              <button
                onClick={handleSaveLogo}
                className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 transition-all flex items-center justify-center gap-1.5 shadow-md"
              >
                <Check className="w-4 h-4" />
                <span>Apply Logo</span>
              </button>

              <button
                onClick={handleResetDefault}
                className="py-2.5 px-4 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-300 font-semibold text-xs hover:bg-neutral-700 hover:text-amber-300 transition-all flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>
            </div>
          ) : (
            <p className="text-[11px] text-neutral-400 text-center font-light">
              Currently using the official Royal Deepika Sharma Gold Emblem.
            </p>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 text-xs font-semibold text-center flex items-center justify-center gap-2 animate-bounce">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Studio Logo updated successfully!</span>
            </div>
          )}
        </div>

        <p className="text-[10px] text-neutral-500 text-center border-t border-neutral-800/80 pt-3">
          Logo updates automatically appear in the Header Navigation, Footer, Certificates, and AI Assistant.
        </p>

      </div>
    </div>
  );
};
