import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { isSoundMuted, setSoundMuted, playClickSound } from '../utils/soundEffects';

interface SoundToggleProps {
  variant?: 'pill' | 'icon-only';
  className?: string;
}

export const SoundToggle: React.FC<SoundToggleProps> = ({ variant = 'pill', className = '' }) => {
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());

  const handleToggle = () => {
    const newMuted = !muted;
    setMuted(newMuted);
    setSoundMuted(newMuted);
    if (!newMuted) {
      playClickSound();
    }
  };

  if (variant === 'icon-only') {
    return (
      <button
        onClick={handleToggle}
        className={`p-2 rounded-full bg-neutral-900 border border-amber-500/30 text-amber-300 hover:bg-neutral-800 hover:border-amber-400 transition-all shadow-sm ${className}`}
        title={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
        aria-label="Toggle Sound Effects"
      >
        {muted ? <VolumeX className="w-4 h-4 text-neutral-500" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
      </button>
    );
  }

  return (
    <button
      onClick={handleToggle}
      className={`group flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 hover:bg-neutral-800 text-xs font-semibold transition-all shadow-sm ${className}`}
      title={muted ? 'Unmute UI Sound Effects' : 'Mute UI Sound Effects'}
      aria-label="Toggle UI Sound Effects"
    >
      {muted ? (
        <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
      ) : (
        <Volume2 className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
      )}
      <span className="text-[11px] font-medium hidden sm:inline">
        {muted ? 'Sound Off' : 'Sound On'}
      </span>
    </button>
  );
};
