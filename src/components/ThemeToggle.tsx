import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Crown, Sparkles, Check, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playClickSound } from '../utils/soundEffects';

interface ThemeToggleProps {
  variant?: 'pill' | 'icon-only' | 'full' | 'dropdown';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ variant = 'pill', className = '' }) => {
  const { theme, toggleTheme, setTheme } = useTheme();
  const isDark = theme === 'dark';
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => {
    playClickSound();
    toggleTheme();
  };

  const handleSelectTheme = (newTheme: 'dark' | 'light') => {
    playClickSound();
    setTheme(newTheme);
    setDropdownOpen(false);
  };

  // Icon only variant (e.g. mobile bar)
  if (variant === 'icon-only') {
    return (
      <button
        onClick={handleToggle}
        className={`p-2 rounded-full transition-all duration-300 border shadow-md flex items-center justify-center ${
          isDark
            ? 'bg-neutral-900 border-amber-500/40 text-amber-300 hover:bg-neutral-800 hover:border-amber-300'
            : 'bg-stone-50 border-amber-600/40 text-amber-800 hover:bg-amber-100/50 hover:border-amber-600'
        } ${className}`}
        title={isDark ? "Switch to Minimalist Ivory & Cream Theme" : "Switch to Classic Gold & Black Theme"}
        aria-label="Toggle visual theme"
        role="switch"
        aria-checked={!isDark}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-amber-400 animate-pulse" />
        ) : (
          <Moon className="w-4 h-4 text-amber-800" />
        )}
      </button>
    );
  }

  // Full segmented control variant
  if (variant === 'full') {
    return (
      <div className={`flex items-center gap-1.5 p-1 rounded-full border shadow-md ${
        isDark ? 'bg-neutral-900/90 border-amber-500/30' : 'bg-stone-100 border-amber-600/30'
      } ${className}`}>
        <button
          onClick={() => handleSelectTheme('dark')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
            isDark
              ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 font-bold shadow-md'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Crown className="w-3.5 h-3.5" />
          <span>Classic Gold & Black</span>
        </button>

        <button
          onClick={() => handleSelectTheme('light')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
            !isDark
              ? 'bg-amber-700 text-white font-bold shadow-md'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Minimalist Ivory & Cream</span>
        </button>
      </div>
    );
  }

  // Dropdown selector variant
  if (variant === 'dropdown') {
    return (
      <div className={`relative ${className}`} ref={dropdownRef}>
        <button
          onClick={() => {
            playClickSound();
            setDropdownOpen(!dropdownOpen);
          }}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all duration-300 shadow-sm ${
            isDark
              ? 'bg-neutral-900/90 border-amber-500/40 text-amber-300 hover:bg-neutral-800'
              : 'bg-stone-50 border-amber-600/40 text-amber-900 hover:bg-amber-100/50'
          }`}
          aria-expanded={dropdownOpen}
          aria-label="Theme menu"
        >
          {isDark ? (
            <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          )}
          <span className="font-medium">
            {isDark ? 'Classic Gold & Black' : 'Minimalist Ivory & Cream'}
          </span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {dropdownOpen && (
          <div className={`absolute right-0 mt-2 w-56 rounded-2xl border shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 ${
            isDark
              ? 'bg-neutral-900 border-amber-500/40 text-neutral-100'
              : 'bg-stone-50 border-amber-600/40 text-stone-900'
          }`}>
            <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider font-extrabold text-amber-500">
              Select Studio Aesthetic
            </div>

            <button
              onClick={() => handleSelectTheme('dark')}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                isDark
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold'
                  : 'hover:bg-amber-100/60 text-stone-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-400" />
                <span>Classic Gold & Black</span>
              </div>
              {isDark && <Check className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              onClick={() => handleSelectTheme('light')}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all mt-1 ${
                !isDark
                  ? 'bg-amber-600/20 text-amber-800 border border-amber-600/30 font-bold'
                  : 'hover:bg-neutral-800 text-neutral-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-700" />
                <span>Minimalist Ivory & Cream</span>
              </div>
              {!isDark && <Check className="w-4 h-4 text-amber-700" />}
            </button>
          </div>
        )}
      </div>
    );
  }

  // Default Pill Toggle button
  return (
    <button
      onClick={handleToggle}
      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all duration-300 shadow-sm ${
        isDark
          ? 'bg-neutral-900/90 border-amber-500/40 text-amber-300 hover:bg-neutral-800 hover:border-amber-300'
          : 'bg-stone-50 border-amber-600/40 text-amber-900 hover:bg-amber-100/60 hover:border-amber-600'
      } ${className}`}
      title={isDark ? "Switch to Minimalist Ivory & Cream Light Theme" : "Switch to Classic Gold & Black Dark Theme"}
      aria-label="Toggle theme between Classic Gold & Black and Minimalist Ivory & Cream"
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="hidden xl:inline">Minimalist Ivory & Cream</span>
          <span className="xl:hidden">Ivory Theme</span>
        </>
      ) : (
        <>
          <Crown className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          <span className="hidden xl:inline">Classic Gold & Black</span>
          <span className="xl:hidden">Gold & Black</span>
        </>
      )}
    </button>
  );
};
