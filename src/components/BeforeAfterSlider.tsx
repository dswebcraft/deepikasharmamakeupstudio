import React, { useState, useRef, useCallback, useEffect } from 'react';
import { 
  Sparkles, 
  SlidersHorizontal, 
  Camera, 
  MoveHorizontal, 
  Maximize2, 
  Minimize2, 
  Sliders, 
  RotateCcw,
  Smartphone,
  Square,
  Monitor,
  Expand,
  X
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { useAdmin } from '../context/AdminContext';
import { savePersistentImage, loadAllPersistentImages, compressImageFile } from '../utils/imageStorage';
import { playClickSound } from '../utils/soundEffects';

export interface BeforeAfterPair {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  description: string;
}

export const defaultPairs: BeforeAfterPair[] = [
  {
    id: 'pair-1',
    title: 'Royal HD Bridal Transformation',
    category: 'Bridal',
    beforeImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
    description: 'Uneven skin tone corrected with 4K HD foundation base, custom cut-crease gold eye artistry, and royal lehenga draping.'
  },
  {
    id: 'pair-2',
    title: 'Silicone Airbrush Waterproof Glam',
    category: 'Airbrush',
    beforeImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop',
    description: 'Featherlight silicone airbrush finish providing 16+ hours sweat-proof, tear-resistant coverage with zero caking.'
  },
  {
    id: 'pair-3',
    title: 'Soft Peach Engagement Dewy Glow',
    category: 'Engagement',
    beforeImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop',
    description: 'Hydrating base prep with soft pink blush and subtle winged eyeliner for an effortless pre-wedding look.'
  }
];

type AspectRatioMode = 'portrait' | 'square' | 'landscape';
type FitMode = 'contain' | 'cover';

interface PairConfig {
  fitMode?: FitMode;
  aspectRatio?: AspectRatioMode;
  beforeZoom?: number;
  afterZoom?: number;
  beforePosY?: number; // 0 to 100%
  afterPosY?: number;  // 0 to 100%
}

export const BeforeAfterSlider: React.FC = () => {
  const { isAdmin } = useAdmin();
  const [selectedPairId, setSelectedPairId] = useState<string>('pair-1');
  const [sliderPos, setSliderPos] = useState<number>(50); // 0 to 100%
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [customPairs, setCustomPairs] = useState<Record<string, { before?: string; after?: string }>>({});
  
  // Custom View/Fit Settings (Default to 'contain' and 'portrait' for natural mobile camera photos)
  const [fitMode, setFitMode] = useState<FitMode>('contain');
  const [aspectRatio, setAspectRatio] = useState<AspectRatioMode>('portrait');
  const [showAdjustControls, setShowAdjustControls] = useState<boolean>(false);
  const [isFullScreenModal, setIsFullScreenModal] = useState<boolean>(false);
  
  const [pairConfigs, setPairConfigs] = useState<Record<string, PairConfig>>(() => {
    try {
      const saved = localStorage.getItem('deepika_ba_configs');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const updatePairsFromMap = (allImgs: Record<string, string>) => {
      const pairs: Record<string, { before?: string; after?: string }> = {};
      Object.keys(allImgs).forEach((key) => {
        if (key.startsWith('ba_')) {
          const parts = key.replace('ba_', '').split('_');
          const pairId = parts[0];
          const type = parts[1] as 'before' | 'after';
          if (pairId && type) {
            if (!pairs[pairId]) pairs[pairId] = {};
            pairs[pairId][type] = allImgs[key];
          }
        }
      });
      try {
        const legacy = localStorage.getItem('deepika_custom_before_after_pairs');
        if (legacy) {
          const parsed = JSON.parse(legacy);
          Object.assign(pairs, parsed);
        }
      } catch {}
      setCustomPairs(pairs);
    };

    loadAllPersistentImages().then(updatePairsFromMap);

    const handleSync = (e: any) => {
      if (e.detail?.images) {
        updatePairsFromMap(e.detail.images);
      }
    };
    window.addEventListener('studio_images_synced', handleSync as EventListener);
    return () => {
      window.removeEventListener('studio_images_synced', handleSync as EventListener);
    };
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  const activePair = defaultPairs.find(p => p.id === selectedPairId) || defaultPairs[0];
  const currentConfig: PairConfig = pairConfigs[activePair.id] || {
    fitMode: 'contain',
    aspectRatio: 'portrait',
    beforeZoom: 100,
    afterZoom: 100,
    beforePosY: 50,
    afterPosY: 50,
  };

  const updateActiveConfig = (updates: Partial<PairConfig>) => {
    setPairConfigs(prev => {
      const updated = {
        ...prev,
        [activePair.id]: {
          ...(prev[activePair.id] || {}),
          ...updates
        }
      };
      try {
        localStorage.setItem('deepika_ba_configs', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const currentBeforeImg = customPairs[activePair.id]?.before || activePair.beforeImage;
  const currentAfterImg = customPairs[activePair.id]?.after || activePair.afterImage;

  const handleMove = useCallback((clientX: number, target: HTMLDivElement | null) => {
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX, isFullScreenModal ? modalContainerRef.current : containerRef.current);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleMove(e.clientX, isFullScreenModal ? modalContainerRef.current : containerRef.current);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX, isFullScreenModal ? modalContainerRef.current : containerRef.current);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleImageUpload = async (pairId: string, type: 'before' | 'after', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && pairId) {
      try {
        const compressed = await compressImageFile(file, 1600, 0.90);
        setCustomPairs(prev => ({
          ...prev,
          [pairId]: {
            ...prev[pairId],
            [type]: compressed
          }
        }));
        await savePersistentImage(`ba_${pairId}_${type}`, compressed);
      } catch (err) {
        console.error('BeforeAfter image upload failed:', err);
      }
      e.target.value = '';
    }
  };

  // Determine Aspect Ratio and Max Viewport Height
  const activeAspect = currentConfig.aspectRatio || aspectRatio;
  const activeFit = currentConfig.fitMode || fitMode;

  // Frame container dimensions tailored for perfect non-cropped view
  let containerSizingClass = '';
  if (activeAspect === 'portrait') {
    containerSizingClass = 'w-full max-w-md sm:max-w-lg aspect-[3/4] h-[480px] sm:h-[530px] mx-auto';
  } else if (activeAspect === 'square') {
    containerSizingClass = 'w-full max-w-lg sm:max-w-xl aspect-square h-[480px] sm:h-[530px] mx-auto';
  } else {
    // Landscape Wide
    containerSizingClass = 'w-full max-w-3xl lg:max-w-4xl aspect-[16/10] sm:aspect-[16/9] h-[440px] sm:h-[500px] mx-auto';
  }

  return (
    <div className="my-8 sm:my-12 space-y-4">
      
      {/* Slider Header */}
      <ScrollReveal direction="up" delay={0.1}>
        <div className="text-center max-w-3xl mx-auto space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Interactive Before & After Studio Reveal</span>
          </div>
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-amber-100">
            Drag to Reveal Real Skin Artistry
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-xl mx-auto">
            Slide the handle left or right to compare raw prep skin against our flawless 4K HD & Airbrush finish.
          </p>
        </div>
      </ScrollReveal>

      {/* Preset Look Selection Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {defaultPairs.map((pair) => (
          <button
            key={pair.id}
            onClick={() => {
              playClickSound();
              setSelectedPairId(pair.id);
              setSliderPos(50);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border shadow-sm ${
              selectedPairId === pair.id
                ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 border-amber-300 font-bold scale-105 shadow-amber-500/20'
                : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-amber-500/40 hover:bg-neutral-800'
            }`}
          >
            {pair.title}
          </button>
        ))}
      </div>

      {/* Quick View & Fit Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
        {/* Aspect Ratio Selector */}
        <div className="flex items-center gap-1 p-0.5 rounded-xl bg-neutral-900/90 border border-neutral-800 shadow-inner">
          <button
            onClick={() => {
              playClickSound();
              setAspectRatio('portrait');
              updateActiveConfig({ aspectRatio: 'portrait' });
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activeAspect === 'portrait'
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
            title="Portrait 3:4 (Best for Phone Photos)"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Portrait</span>
          </button>

          <button
            onClick={() => {
              playClickSound();
              setAspectRatio('square');
              updateActiveConfig({ aspectRatio: 'square' });
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activeAspect === 'square'
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
            title="Square 1:1"
          >
            <Square className="w-3.5 h-3.5" />
            <span>Square</span>
          </button>

          <button
            onClick={() => {
              playClickSound();
              setAspectRatio('landscape');
              updateActiveConfig({ aspectRatio: 'landscape' });
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              activeAspect === 'landscape'
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
            title="Wide Cinema"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Wide</span>
          </button>
        </div>

        {/* Fit Mode Toggle */}
        <button
          onClick={() => {
            playClickSound();
            const nextFit = activeFit === 'contain' ? 'cover' : 'contain';
            setFitMode(nextFit);
            updateActiveConfig({ fitMode: nextFit });
          }}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border transition-all font-medium ${
            activeFit === 'contain'
              ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
              : 'bg-neutral-900/90 border-neutral-800 text-neutral-300 hover:border-amber-500/40'
          }`}
          title="Toggle Full Photo (No Crop) vs Zoom Fill"
        >
          {activeFit === 'contain' ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
          <span>{activeFit === 'contain' ? 'Full Image (No Crop)' : 'Fill / Zoom Frame'}</span>
        </button>

        {/* Fullscreen Modal View Button */}
        <button
          onClick={() => {
            playClickSound();
            setIsFullScreenModal(true);
          }}
          className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-neutral-900/90 border border-neutral-800 text-amber-300 hover:border-amber-500/40 hover:bg-neutral-800 transition-all font-medium"
          title="Open in full screen view"
        >
          <Expand className="w-3.5 h-3.5" />
          <span>Full Screen</span>
        </button>

        {/* Alignment Adjuster Toggle */}
        <button
          onClick={() => setShowAdjustControls(!showAdjustControls)}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border transition-all font-medium ${
            showAdjustControls
              ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
              : 'bg-neutral-900/90 border-neutral-800 text-neutral-400 hover:text-amber-300'
          }`}
        >
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          <span>Adjust Position / Zoom</span>
        </button>
      </div>

      {/* Main Interactive Comparison Stage Container */}
      <ScrollReveal direction="up" delay={0.2}>
        <div className="w-full flex flex-col items-center justify-center">
          
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            className={`relative ${containerSizingClass} rounded-3xl overflow-hidden select-none border-2 border-amber-500/40 shadow-2xl bg-neutral-950 touch-pan-y group cursor-ew-resize transition-all duration-300 flex items-center justify-center`}
          >
            
            {/* Ambient Background Glow Layer for contain mode */}
            {activeFit === 'contain' && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25 filter blur-xl scale-110">
                <img
                  src={currentAfterImg}
                  alt="Backdrop Ambient"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            {/* 1. AFTER Image (Full background layer) */}
            <img
              src={currentAfterImg}
              alt="Finished Makeup Look After Transformation"
              className={`absolute inset-0 w-full h-full pointer-events-none transition-transform duration-75 ${
                activeFit === 'contain' ? 'object-contain object-center' : 'object-cover'
              }`}
              style={{
                objectPosition: activeFit === 'cover' ? `center ${currentConfig.afterPosY ?? 50}%` : 'center center',
                transform: `scale(${(currentConfig.afterZoom ?? 100) / 100})`,
                transformOrigin: `center ${currentConfig.afterPosY ?? 50}%`
              }}
              referrerPolicy="no-referrer"
            />

            {/* AFTER Badge (Top Right) */}
            <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-neutral-950/85 backdrop-blur-md border border-amber-400/50 text-amber-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg pointer-events-none">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Finished Look (After)</span>
            </div>

            {/* 2. BEFORE Image (Clipped overlay with mathematically exact CSS clipPath) */}
            <img
              src={currentBeforeImg}
              alt="Raw Skin Before Transformation"
              className={`absolute inset-0 w-full h-full pointer-events-none transition-transform duration-75 ${
                activeFit === 'contain' ? 'object-contain object-center' : 'object-cover'
              }`}
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                objectPosition: activeFit === 'cover' ? `center ${currentConfig.beforePosY ?? 50}%` : 'center center',
                transform: `scale(${(currentConfig.beforeZoom ?? 100) / 100})`,
                transformOrigin: `center ${currentConfig.beforePosY ?? 50}%`
              }}
              referrerPolicy="no-referrer"
            />

            {/* BEFORE Badge (Top Left) */}
            <div 
              className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-neutral-950/85 backdrop-blur-md border border-neutral-700 text-neutral-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg pointer-events-none"
              style={{ opacity: sliderPos > 12 ? 1 : sliderPos / 12 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              <span>Raw Skin (Before)</span>
            </div>

            {/* 3. Sliding Handle Line & Handle Divider */}
            <div
              className="absolute top-0 bottom-0 z-20 w-1 bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-500 shadow-[0_0_15px_rgba(251,191,36,0.8)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              {/* Central Glowing Circular Handle */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-neutral-950 border-2 border-amber-400 text-amber-300 shadow-2xl flex items-center justify-center gap-0.5 group-hover:scale-110 transition-transform">
                <MoveHorizontal className="w-4 h-4 text-amber-300 animate-pulse" />
              </div>
            </div>

            {/* Accessible Range Input */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              aria-label="Before and after transformation slider control"
            />

            {/* Bottom Floating Hint Overlay */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-neutral-950/85 backdrop-blur-md border border-amber-500/30 text-amber-200 text-[10px] font-medium flex items-center gap-1.5 shadow-xl pointer-events-none">
              <MoveHorizontal className="w-3 h-3 text-amber-400" />
              <span>Drag to compare</span>
              <span className="text-amber-400 font-bold">{Math.round(sliderPos)}%</span>
            </div>

          </div>

          {/* Alignment Fine-Tuning Panel */}
          {showAdjustControls && (
            <div className="mt-3 p-4 rounded-2xl bg-neutral-900/95 border border-amber-500/30 max-w-xl w-full shadow-2xl space-y-3 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <h5 className="font-serif font-bold text-amber-200 text-xs">Vertical Face Position & Zoom Tuner</h5>
                </div>
                <button
                  onClick={() => updateActiveConfig({
                    beforeZoom: 100,
                    afterZoom: 100,
                    beforePosY: 50,
                    afterPosY: 50,
                  })}
                  className="inline-flex items-center gap-1 text-[10px] text-neutral-400 hover:text-amber-300 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Before Photo Adjustments */}
                <div className="space-y-2 bg-neutral-950/60 p-3 rounded-xl border border-neutral-800">
                  <span className="font-bold text-neutral-300 block text-[11px]">Raw Skin (Before):</span>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-neutral-400">
                      <span>Face Position (Top/Bottom):</span>
                      <span className="text-amber-400">{currentConfig.beforePosY ?? 50}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={currentConfig.beforePosY ?? 50}
                      onChange={(e) => updateActiveConfig({ beforePosY: Number(e.target.value) })}
                      className="w-full accent-amber-400 h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-neutral-400">
                      <span>Zoom:</span>
                      <span className="text-amber-400">{currentConfig.beforeZoom ?? 100}%</span>
                    </div>
                    <input
                      type="range"
                      min="80"
                      max="150"
                      value={currentConfig.beforeZoom ?? 100}
                      onChange={(e) => updateActiveConfig({ beforeZoom: Number(e.target.value) })}
                      className="w-full accent-amber-400 h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* After Photo Adjustments */}
                <div className="space-y-2 bg-neutral-950/60 p-3 rounded-xl border border-neutral-800">
                  <span className="font-bold text-amber-300 block text-[11px]">Finished Look (After):</span>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-neutral-400">
                      <span>Face Position (Top/Bottom):</span>
                      <span className="text-amber-400">{currentConfig.afterPosY ?? 50}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={currentConfig.afterPosY ?? 50}
                      onChange={(e) => updateActiveConfig({ afterPosY: Number(e.target.value) })}
                      className="w-full accent-amber-400 h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-neutral-400">
                      <span>Zoom:</span>
                      <span className="text-amber-400">{currentConfig.afterZoom ?? 100}%</span>
                    </div>
                    <input
                      type="range"
                      min="80"
                      max="150"
                      value={currentConfig.afterZoom ?? 100}
                      onChange={(e) => updateActiveConfig({ afterZoom: Number(e.target.value) })}
                      className="w-full accent-amber-400 h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Details & Upload Controls Bar */}
          <div className="mt-3 p-3.5 sm:p-4 rounded-2xl bg-neutral-900 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs max-w-2xl w-full">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <h4 className="font-serif font-bold text-amber-200 text-sm">{activePair.title}</h4>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-semibold">
                  {activePair.category}
                </span>
              </div>
              <p className="text-neutral-400 font-light text-[11px] leading-relaxed">
                {activePair.description}
              </p>
            </div>

            {/* Custom Photo Replace Buttons (Admin Only) */}
            {isAdmin && (
              <div className="flex items-center gap-2 shrink-0 self-start sm:self-center animate-in fade-in">
                <label
                  htmlFor={`before-upload-${activePair.id}`}
                  className="px-2.5 py-1.5 rounded-xl bg-neutral-950 border border-amber-500/30 text-neutral-300 hover:text-amber-300 hover:bg-neutral-800 transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold shadow-sm"
                  title="Upload before photo (Owner Admin)"
                >
                  <Camera className="w-3.5 h-3.5 text-amber-400" />
                  <span>Upload Before</span>
                </label>
                <input
                  id={`before-upload-${activePair.id}`}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(activePair.id, 'before', e)}
                  className="hidden"
                />

                <label
                  htmlFor={`after-upload-${activePair.id}`}
                  className="px-2.5 py-1.5 rounded-xl bg-neutral-950 border border-amber-500/30 text-neutral-300 hover:text-amber-300 hover:bg-neutral-800 transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold shadow-sm"
                  title="Upload after photo (Owner Admin)"
                >
                  <Camera className="w-3.5 h-3.5 text-amber-400" />
                  <span>Upload After</span>
                </label>
                <input
                  id={`after-upload-${activePair.id}`}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(activePair.id, 'after', e)}
                  className="hidden"
                />
              </div>
            )}

          </div>

        </div>
      </ScrollReveal>

      {/* FULL SCREEN COMPARISON LIGHTBOX MODAL */}
      {isFullScreenModal && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-3 sm:p-6 animate-in fade-in duration-200">
          
          {/* Modal Header */}
          <div className="flex items-center justify-between z-20 pb-2 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <h4 className="font-serif font-bold text-amber-200 text-base">{activePair.title}</h4>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold">
                Full Screen View
              </span>
            </div>

            <button
              onClick={() => {
                playClickSound();
                setIsFullScreenModal(false);
              }}
              className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-all border border-neutral-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Interactive Stage */}
          <div className="flex-1 flex items-center justify-center py-4 overflow-hidden">
            <div
              ref={modalContainerRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onTouchMove={handleTouchMove}
              className="relative h-full max-h-[82vh] aspect-[3/4] rounded-2xl overflow-hidden select-none border-2 border-amber-500/50 shadow-2xl bg-neutral-950 touch-pan-y cursor-ew-resize"
            >
              <img
                src={currentAfterImg}
                alt="After Look"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-neutral-950/85 backdrop-blur-md border border-amber-400/50 text-amber-300 text-xs font-bold">
                Finished Look (After)
              </div>

              <img
                src={currentBeforeImg}
                alt="Before Look"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
                referrerPolicy="no-referrer"
              />
              <div 
                className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-neutral-950/85 backdrop-blur-md border border-neutral-700 text-neutral-300 text-xs font-bold"
                style={{ opacity: sliderPos > 12 ? 1 : sliderPos / 12 }}
              >
                Raw Skin (Before)
              </div>

              <div
                className="absolute top-0 bottom-0 z-20 w-1 bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.9)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-neutral-950 border-2 border-amber-400 text-amber-300 shadow-2xl flex items-center justify-center">
                  <MoveHorizontal className="w-5 h-5 text-amber-300 animate-pulse" />
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="text-center text-xs text-neutral-400 z-20 pt-2 border-t border-neutral-800">
            <span>Slide left/right to compare transformation • Press Esc or close icon to exit</span>
          </div>

        </div>
      )}

    </div>
  );
};
