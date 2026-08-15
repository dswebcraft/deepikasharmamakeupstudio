import React from 'react';
import { Globe, Check } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';

interface LanguageToggleProps {
  variant?: 'pill' | 'full' | 'dropdown';
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ variant = 'pill', className = '' }) => {
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  if (variant === 'full') {
    return (
      <div className={`flex items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-amber-500/30 ${className}`}>
        <button
          onClick={() => setLanguage('en')}
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            language === 'en'
              ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 shadow-md'
              : 'text-neutral-400 hover:text-amber-300'
          }`}
        >
          {language === 'en' && <Check className="w-3 h-3" />}
          <span>English</span>
        </button>

        <button
          onClick={() => setLanguage('hi')}
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            language === 'hi'
              ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 shadow-md'
              : 'text-neutral-400 hover:text-amber-300'
          }`}
        >
          {language === 'hi' && <Check className="w-3 h-3" />}
          <span>हिंदी</span>
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={toggleLanguage}
      className={`group relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 hover:bg-neutral-800 text-xs font-bold transition-all shadow-sm ${className}`}
      title={language === 'en' ? 'Switch to Hindi (हिंदी में बदलें)' : 'Switch to English'}
      aria-label="Toggle language between English and Hindi"
    >
      <Globe className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-45 transition-transform" />
      <span className="uppercase tracking-wider text-[11px]">
        {language === 'en' ? 'EN | हिंदी' : 'हिंदी | EN'}
      </span>
    </button>
  );
};
