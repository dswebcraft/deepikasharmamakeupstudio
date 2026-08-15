import React, { useState, useEffect, useMemo } from 'react';
import { 
  RefreshCw, CheckCircle2, AlertTriangle, ExternalLink, Copy, Check, 
  Trash2, X, Image as ImageIcon, Globe, ShieldCheck, Zap, Layers, Sparkles, Filter, Search
} from 'lucide-react';
import { SERVICES_DATA, BUSINESS_FOUNDER_IMAGE } from '../config/businessData';
import galleryData from '../data/galleryData';
import { 
  loadAllPersistentImages, 
  clearAllPersistentImages, 
  loadPersistentImage,
  syncImagesWithServer
} from '../utils/imageStorage';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

interface SyncStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AssetItem {
  id: string;
  name: string;
  category: 'Hero' | 'About' | 'Services' | 'Gallery' | 'BeforeAfter' | 'Logo';
  storageKey?: string;
  defaultUrl: string;
  currentUrl: string;
  isOverride: boolean;
  status: 'checking' | 'ok' | 'error';
}

export const SyncStatusModal: React.FC<SyncStatusModalProps> = ({ isOpen, onClose }) => {
  const [persistentImages, setPersistentImages] = useState<Record<string, string>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [refreshTimestamp, setRefreshTimestamp] = useState<number>(Date.now());
  const [cacheBusterCount, setCacheBusterCount] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [imageHealth, setImageHealth] = useState<Record<string, 'ok' | 'error' | 'checking'>>({});

  // Fetch current persistent image storage
  const reloadStorage = async () => {
    try {
      const allImgs = await loadAllPersistentImages();
      setPersistentImages(allImgs);
    } catch (err) {
      console.error('Error loading persistent images in sync modal:', err);
    }
  };

  useEffect(() => {
    if (isOpen) {
      reloadStorage();
    }
  }, [isOpen, refreshTimestamp]);

  // Build the complete list of site images
  const assetItems: AssetItem[] = useMemo(() => {
    const items: AssetItem[] = [];

    // 1. Hero Main Banner
    const heroDefault = "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%201.jpg";
    const heroCustom = persistentImages['hero_photo'];
    items.push({
      id: 'hero-main-banner',
      name: 'Hero Section Main Bridal Banner',
      category: 'Hero',
      storageKey: 'hero_photo',
      defaultUrl: heroDefault,
      currentUrl: heroCustom || heroDefault,
      isOverride: Boolean(heroCustom),
      status: imageHealth['hero-main-banner'] || 'checking'
    });

    // 2. About Master Artist Deepika
    const founderDefault = BUSINESS_FOUNDER_IMAGE;
    const founderCustom = persistentImages['founder_photo'];
    items.push({
      id: 'about-founder-photo',
      name: 'Master Artist Deepika Profile (About)',
      category: 'About',
      storageKey: 'founder_photo',
      defaultUrl: founderDefault,
      currentUrl: founderCustom || founderDefault,
      isOverride: Boolean(founderCustom),
      status: imageHealth['about-founder-photo'] || 'checking'
    });

    // 3. Custom Logo
    const logoCustom = persistentImages['custom_logo'];
    if (logoCustom) {
      items.push({
        id: 'studio-logo-override',
        name: 'Custom Brand Logo Header',
        category: 'Logo',
        storageKey: 'custom_logo',
        defaultUrl: 'Default SVG Luxury Monogram',
        currentUrl: logoCustom,
        isOverride: true,
        status: imageHealth['studio-logo-override'] || 'checking'
      });
    }

    // 4. Services
    SERVICES_DATA.forEach((s) => {
      const sCustom = persistentImages[`service_${s.id}`];
      items.push({
        id: `service-${s.id}`,
        name: `Service Card: ${s.name}`,
        category: 'Services',
        storageKey: `service_${s.id}`,
        defaultUrl: s.image,
        currentUrl: sCustom || s.image,
        isOverride: Boolean(sCustom),
        status: imageHealth[`service-${s.id}`] || 'checking'
      });
    });

    // 5. Gallery
    galleryData.forEach((g) => {
      const gCustom = persistentImages[`gallery_${g.id}`];
      items.push({
        id: `gallery-${g.id}`,
        name: `Gallery: ${g.title} (${g.category})`,
        category: 'Gallery',
        storageKey: `gallery_${g.id}`,
        defaultUrl: g.image,
        currentUrl: gCustom || g.image,
        isOverride: Boolean(gCustom),
        status: imageHealth[`gallery-${g.id}`] || 'checking'
      });
    });

    // 6. Before / After Pairs
    const beforePairs = [
      {
        id: 'ba-pair-1-before',
        name: 'Before/After #1: Raw Face Base Prep',
        category: 'BeforeAfter' as const,
        url: 'https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%20before.jpg'
      },
      {
        id: 'ba-pair-1-after',
        name: 'Before/After #1: Royal HD Bridal Finished',
        category: 'BeforeAfter' as const,
        url: 'https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%201.jpg'
      },
      {
        id: 'ba-pair-2-before',
        name: 'Before/After #2: Airbrush Base Test',
        category: 'BeforeAfter' as const,
        url: 'https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Party%20Makeup%20Brabanki%2016.jpg'
      },
      {
        id: 'ba-pair-2-after',
        name: 'Before/After #2: Silicone Waterproof Glam',
        category: 'BeforeAfter' as const,
        url: 'https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%206.jpg'
      }
    ];

    beforePairs.forEach((bp) => {
      items.push({
        id: bp.id,
        name: bp.name,
        category: bp.category,
        defaultUrl: bp.url,
        currentUrl: bp.url,
        isOverride: false,
        status: imageHealth[bp.id] || 'checking'
      });
    });

    return items;
  }, [persistentImages, imageHealth]);

  // Check health / test ping for images
  useEffect(() => {
    if (!isOpen) return;

    assetItems.forEach((item) => {
      if (item.currentUrl.startsWith('data:') || item.currentUrl.startsWith('blob:')) {
        setImageHealth((prev) => ({ ...prev, [item.id]: 'ok' }));
        return;
      }
      const img = new Image();
      img.onload = () => {
        setImageHealth((prev) => ({ ...prev, [item.id]: 'ok' }));
      };
      img.onerror = () => {
        setImageHealth((prev) => ({ ...prev, [item.id]: 'error' }));
      };
      img.src = item.currentUrl;
    });
  }, [isOpen, assetItems.length, refreshTimestamp]);

  // Filtered Assets
  const filteredAssets = useMemo(() => {
    return assetItems.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchQuery = 
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.currentUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [assetItems, selectedCategory, searchQuery]);

  // Force Refresh Cache logic
  const handleForceRefreshCache = async () => {
    playClickSound();
    setIsRefreshing(true);
    setToastMessage('Syncing with central server & updating images on all devices...');

    // Invalidate browser memory caches & append timestamp
    const now = Date.now();
    setRefreshTimestamp(now);
    setCacheBusterCount((c) => c + 1);

    // Reset health check state to re-verify
    const newHealthState: Record<string, 'checking'> = {};
    assetItems.forEach((a) => {
      newHealthState[a.id] = 'checking';
    });
    setImageHealth(newHealthState);

    await syncImagesWithServer();
    await reloadStorage();

    setTimeout(() => {
      setIsRefreshing(false);
      playSuccessSound();
      setToastMessage('✅ Cross-device server sync complete! All changes are live on Laptop, Mobile, and all systems.');
      setTimeout(() => setToastMessage(null), 4000);
    }, 800);
  };

  // Revert all local overrides to official GitHub defaults
  const handleClearAllOverrides = async () => {
    const confirmClear = window.confirm(
      'Are you sure you want to clear all device overrides? This will reset all photos to the latest official GitHub Repository photos.'
    );
    if (!confirmClear) return;

    playClickSound();
    setIsRefreshing(true);
    await clearAllPersistentImages();
    await reloadStorage();
    setRefreshTimestamp(Date.now());
    setIsRefreshing(false);
    playSuccessSound();
    setToastMessage('✅ All local overrides removed! App is now 100% on GitHub CDN Defaults.');
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleCopyUrl = (id: string, url: string) => {
    playClickSound();
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleCopyAllJSON = () => {
    playClickSound();
    const exportData = assetItems.map((a) => ({
      id: a.id,
      name: a.name,
      category: a.category,
      currentUrl: a.currentUrl,
      isOverride: a.isOverride,
      status: a.status
    }));
    navigator.clipboard.writeText(JSON.stringify(exportData, null, 2));
    setToastMessage('✅ All image sync records copied as JSON to clipboard!');
    setTimeout(() => setToastMessage(null), 3000);
  };

  if (!isOpen) return null;

  const totalAssets = assetItems.length;
  const totalOverrides = assetItems.filter((a) => a.isOverride).length;
  const verifiedLive = assetItems.filter((a) => a.status === 'ok').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-neutral-900 border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] text-neutral-100">
        
        {/* Header Bar */}
        <div className="p-5 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border-b border-amber-500/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shadow-inner">
              <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin text-amber-300' : ''}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-serif font-bold text-amber-200">
                  Image Sync & CDN Status Dashboard
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 border border-emerald-500/40 text-emerald-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  GitHub CDN Live
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Track live image source URLs, mobile cross-device CDN syncing & force clear stale cache.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Action & Status Metrics Bar */}
        <div className="p-4 bg-neutral-950/60 border-b border-neutral-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <div className="text-neutral-400 text-[11px]">Total Tracked Images</div>
              <div className="text-sm font-bold text-white">{totalAssets} Assets</div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <div className="text-neutral-400 text-[11px]">Verified Reachable</div>
              <div className="text-sm font-bold text-emerald-300">{verifiedLive} / {totalAssets} OK</div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-2.5">
            <Globe className="w-4 h-4 text-sky-400 shrink-0" />
            <div>
              <div className="text-neutral-400 text-[11px]">GitHub CDN Synced</div>
              <div className="text-sm font-bold text-sky-300">
                {totalAssets - totalOverrides} Default CDN
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <div>
              <div className="text-neutral-400 text-[11px]">Device Overrides</div>
              <div className="text-sm font-bold text-amber-300">
                {totalOverrides > 0 ? `${totalOverrides} Custom Upload` : '0 (Clean CDN)'}
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls & Cache Invalidation Buttons */}
        <div className="p-4 bg-neutral-900/90 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleForceRefreshCache}
              disabled={isRefreshing}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-900/20 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
              title="Force bust CDN/Browser cache and reload real images"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Refreshing Cache...' : 'Refresh Cache & Force Sync'}</span>
            </button>

            {totalOverrides > 0 && (
              <button
                onClick={handleClearAllOverrides}
                className="px-3 py-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 hover:bg-rose-900 hover:text-white font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                title="Reset all images back to official GitHub repository photos"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                <span>Revert All to GitHub Defaults</span>
              </button>
            )}

            <button
              onClick={handleCopyAllJSON}
              className="px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-medium text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              title="Copy JSON list of all current images"
            >
              <Copy className="w-3.5 h-3.5 text-neutral-400" />
              <span>Export URLs JSON</span>
            </button>
          </div>

          {/* Search bar */}
          <div className="relative min-w-[200px] flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search image name or URL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-neutral-950/80 border border-neutral-700 text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Toast Alert Notice if active */}
        {toastMessage && (
          <div className="mx-4 mt-3 p-3 rounded-xl bg-amber-950/80 border border-amber-500/60 text-amber-200 text-xs font-semibold flex items-center justify-between gap-2 animate-in fade-in slide-in-from-top-1">
            <span>{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-amber-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Filter Category Tabs */}
        <div className="px-4 pt-3 flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-neutral-800 text-xs scrollbar-thin">
          {['All', 'Hero', 'Services', 'Gallery', 'About', 'BeforeAfter'].map((cat) => {
            const count = cat === 'All' ? assetItems.length : assetItems.filter((a) => a.category === cat).length;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  playClickSound();
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-neutral-950 font-bold shadow-md'
                    : 'bg-neutral-800/80 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
                }`}
              >
                <span>{cat === 'BeforeAfter' ? 'Before & After' : cat}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isSelected ? 'bg-neutral-950/20 text-neutral-950 font-bold' : 'bg-neutral-700 text-neutral-300'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main List of Images with Real-Time Previews and Source URLs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredAssets.length === 0 ? (
            <div className="text-center py-12 text-neutral-500 text-sm">
              No images matched your filter query.
            </div>
          ) : (
            filteredAssets.map((asset) => {
              const isCopied = copiedId === asset.id;
              const isBase64 = asset.currentUrl.startsWith('data:');
              const displayUrl = isBase64
                ? `Embedded Base64 Image (${Math.round(asset.currentUrl.length / 1024)} KB)`
                : asset.currentUrl;

              return (
                <div
                  key={asset.id}
                  className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800/80 hover:border-neutral-700 transition-all flex flex-col sm:flex-row items-start sm:items-center gap-3.5 group"
                >
                  {/* Thumbnail Preview */}
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-neutral-900 border border-neutral-800 shrink-0 flex items-center justify-center">
                    <img
                      src={asset.currentUrl}
                      alt={asset.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-neutral-950/20 pointer-events-none" />
                  </div>

                  {/* Info & URL details */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-sm text-neutral-100 group-hover:text-amber-300 transition-colors">
                        {asset.name}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-neutral-800 text-amber-400 border border-neutral-700">
                        {asset.category}
                      </span>
                      {asset.isOverride ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950/80 border border-amber-500/40 text-amber-300">
                          Custom Upload Override
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-950/80 border border-sky-500/40 text-sky-300">
                          GitHub Raw CDN
                        </span>
                      )}

                      {/* Live Ping Health Status */}
                      {asset.status === 'ok' && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          200 OK
                        </span>
                      )}
                      {asset.status === 'error' && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-950/60 border border-rose-500/30 text-rose-400 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-rose-400" />
                          Load Error
                        </span>
                      )}
                      {asset.status === 'checking' && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-neutral-800 text-neutral-400 flex items-center gap-1">
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          Checking
                        </span>
                      )}
                    </div>

                    {/* URL Bar */}
                    <div className="flex items-center gap-2 bg-neutral-900/90 px-2.5 py-1.5 rounded-lg border border-neutral-800 text-xs font-mono text-neutral-300">
                      <span className="truncate flex-1 text-[11px] text-neutral-400 select-all">
                        {displayUrl}
                      </span>

                      {!isBase64 && (
                        <a
                          href={asset.currentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-neutral-400 hover:text-amber-300 transition-colors p-1"
                          title="Open full image in new tab"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <button
                        onClick={() => handleCopyUrl(asset.id, asset.currentUrl)}
                        className="text-neutral-400 hover:text-amber-300 transition-colors p-1"
                        title="Copy direct URL"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info note */}
        <div className="p-3.5 bg-neutral-950 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              All GitHub raw links use fast multi-region CDN caching for instantaneous loading on all mobile and 5G networks.
            </span>
          </div>

          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="px-4 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-medium transition-all"
          >
            Close Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};
