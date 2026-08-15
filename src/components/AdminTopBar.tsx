import React from 'react';
import { ShieldAlert, Lock, CheckCircle2, Sliders, Image, Sparkles, RefreshCw } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { playClickSound } from '../utils/soundEffects';

interface AdminTopBarProps {
  onOpenLogoManager?: () => void;
  onOpenSyncStatus?: () => void;
}

export const AdminTopBar: React.FC<AdminTopBarProps> = ({ onOpenLogoManager, onOpenSyncStatus }) => {
  const { isAdmin, logoutAdmin } = useAdmin();

  if (!isAdmin) return null;

  return (
    <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-neutral-950 px-4 py-2 text-xs font-semibold shadow-xl relative z-50 flex flex-wrap items-center justify-between gap-2 border-b border-amber-400">
      <div className="flex items-center gap-2">
        <span className="p-1 rounded-md bg-neutral-950 text-amber-300 font-mono font-bold text-[10px]">
          OWNER ADMIN
        </span>
        <span className="hidden sm:inline font-bold">
          Editing Mode Active:
        </span>
        <span className="text-neutral-900 font-medium">
          Photo & Logo upload buttons are now visible to you.
        </span>
      </div>

      <div className="flex items-center gap-2">
        {onOpenSyncStatus && (
          <button
            onClick={() => {
              playClickSound();
              onOpenSyncStatus();
            }}
            className="px-3 py-1 rounded-lg bg-neutral-950 text-amber-300 font-bold hover:bg-neutral-900 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            title="View image sync status and force clear stale cache"
          >
            <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
            <span>Sync Status & Cache</span>
          </button>
        )}

        {onOpenLogoManager && (
          <button
            onClick={() => {
              playClickSound();
              onOpenLogoManager();
            }}
            className="px-3 py-1 rounded-lg bg-neutral-950 text-amber-300 font-bold hover:bg-neutral-900 transition-all flex items-center gap-1 shadow-sm cursor-pointer"
          >
            <Image className="w-3.5 h-3.5" />
            <span>Manage Logo</span>
          </button>
        )}

        <button
          onClick={() => {
            playClickSound();
            logoutAdmin();
          }}
          className="px-3 py-1 rounded-lg bg-neutral-950/90 text-amber-200 hover:bg-neutral-900 hover:text-white font-bold transition-all flex items-center gap-1 shadow-sm cursor-pointer"
          title="Exit Admin Mode to see what normal visitors see"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Exit Admin Mode</span>
        </button>
      </div>
    </div>
  );
};
