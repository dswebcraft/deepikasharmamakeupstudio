import React, { useState, useEffect } from 'react';
import { loadPersistentImage } from '../utils/imageStorage';

interface StudioLogoProps {
  className?: string;
  showText?: boolean;
  textClassName?: string;
}

export const StudioLogo: React.FC<StudioLogoProps> = ({
  className = "w-12 h-12",
  showText = true,
  textClassName = ""
}) => {
  const [customLogoImg, setCustomLogoImg] = useState<string>(() => {
    return localStorage.getItem('custom_studio_logo') || '';
  });

  useEffect(() => {
    loadPersistentImage('custom_studio_logo').then((val) => {
      if (val) setCustomLogoImg(val);
    });

    const handleStorage = () => {
      setCustomLogoImg(localStorage.getItem('custom_studio_logo') || '');
    };
    const handleSync = (e: any) => {
      const imgs = e.detail?.images;
      if (imgs && imgs['custom_studio_logo']) {
        setCustomLogoImg(imgs['custom_studio_logo']);
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('studio_logo_updated', handleStorage);
    window.addEventListener('studio_images_synced', handleSync as EventListener);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('studio_logo_updated', handleStorage);
      window.removeEventListener('studio_images_synced', handleSync as EventListener);
    };
  }, []);

  return (
    <div className="flex items-center gap-3 group select-none">
      {/* Emblem Container */}
      <div className={`relative flex-shrink-0 ${className}`}>
        {customLogoImg ? (
          <img
            src={customLogoImg}
            alt="Deepika Sharma Studio Logo"
            className="w-full h-full object-contain rounded-full border-2 border-amber-400 shadow-md group-hover:scale-105 transition-transform"
          />
        ) : (
          <svg
            viewBox="0 0 500 500"
            className="w-full h-full drop-shadow-[0_4px_12px_rgba(217,155,38,0.25)] transition-transform duration-300 group-hover:scale-105"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
          <defs>
            <linearGradient id="dsGoldMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F7E28E" />
              <stop offset="30%" stopColor="#E5B23B" />
              <stop offset="60%" stopColor="#C88523" />
              <stop offset="100%" stopColor="#F9E69A" />
            </linearGradient>
            <linearGradient id="dsGoldLight" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF2B8" />
              <stop offset="50%" stopColor="#E2A62C" />
              <stop offset="100%" stopColor="#B87612" />
            </linearGradient>
            <linearGradient id="dsGoldGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F5D061" />
              <stop offset="100%" stopColor="#E5B23B" />
            </linearGradient>
          </defs>

          {/* Black Circular Background */}
          <circle cx="250" cy="250" r="235" fill="#030303" />

          {/* Double Concentric Gold Rings */}
          <circle cx="250" cy="250" r="232" stroke="url(#dsGoldMain)" strokeWidth="6" fill="none" />
          <circle cx="250" cy="250" r="222" stroke="url(#dsGoldLight)" strokeWidth="2" strokeDasharray="8 4" fill="none" opacity="0.9" />

          {/* Elegant Wave Accent lines at bottom of circle */}
          <path d="M 60 280 Q 180 410 435 250" stroke="url(#dsGoldMain)" strokeWidth="3" fill="none" opacity="0.75" />
          <path d="M 75 295 Q 190 420 420 265" stroke="url(#dsGoldLight)" strokeWidth="1.5" fill="none" opacity="0.5" />
          <path d="M 90 310 Q 200 430 405 280" stroke="url(#dsGoldMain)" strokeWidth="1" fill="none" opacity="0.3" />

          {/* Stylized Leaf (Left side of D) */}
          <path
            d="M 175 110 C 175 110 235 200 180 340 C 175 350 195 260 225 170 C 235 140 215 120 175 110 Z"
            fill="url(#dsGoldMain)"
          />
          <path
            d="M 175 110 C 205 150 215 220 185 300 C 175 320 165 220 175 110 Z"
            fill="url(#dsGoldLight)"
            opacity="0.85"
          />

          {/* Graceful 'D' Loop */}
          <path
            d="M 195 135 C 360 135 380 335 195 335 C 185 335 185 318 200 318 C 335 318 330 152 195 152 Z"
            fill="url(#dsGoldMain)"
          />

          {/* Interlocking Serif 'S' */}
          <text
            x="280"
            y="292"
            fontFamily="Cinzel, Cormorant Garamond, Times New Roman, serif"
            fontSize="160"
            fontWeight="bold"
            fill="url(#dsGoldLight)"
            stroke="#4A2F00"
            strokeWidth="3"
            paintOrder="stroke fill"
          >
            S
          </text>
        </svg>
        )}
      </div>

      {/* Typography side-text */}
      {showText && (
        <div className={`flex flex-col justify-center ${textClassName}`}>
          <span className="block font-serif text-lg sm:text-xl font-extrabold tracking-wider bg-gradient-to-r from-amber-100 via-amber-200 to-yellow-400 bg-clip-text text-transparent group-hover:from-amber-200 group-hover:to-yellow-300 transition-all">
            DEEPIKA SHARMA
          </span>
          <span className="block text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-amber-400/90 font-semibold font-serif">
            Makeup Studio & Academy
          </span>
        </div>
      )}
    </div>
  );
};
