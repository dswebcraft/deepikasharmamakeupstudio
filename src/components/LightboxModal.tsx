import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Move,
  Maximize,
  Minimize,
  Sparkles
} from 'lucide-react';
import { GalleryItem } from '../data/galleryData';
import { BUSINESS_WHATSAPP } from '../config/businessData';
import { playClickSound } from '../utils/soundEffects';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (newItem: GalleryItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  onClose,
  onNavigate,
}) => {
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Touch gesture state
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const initialPinchDistRef = useRef<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);

  // Reset zoom & pan when active item changes
  useEffect(() => {
    setZoomScale(1);
    setPanOffset({ x: 0, y: 0 });

    if (thumbsRef.current && item) {
      const activeThumb = thumbsRef.current.querySelector(`[data-thumb-id="${item.id}"]`);
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [item?.id]);

  const currentIndex = item ? items.findIndex((i) => i.id === item.id) : -1;

  const handlePrev = () => {
    if (!item || items.length === 0) return;
    playClickSound();
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onNavigate(items[prevIndex]);
  };

  const handleNext = () => {
    if (!item || items.length === 0) return;
    playClickSound();
    const nextIndex = (currentIndex + 1) % items.length;
    onNavigate(items[nextIndex]);
  };

  // Zoom controls
  const handleZoomIn = () => {
    playClickSound();
    setZoomScale((prev) => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = () => {
    playClickSound();
    setZoomScale((prev) => {
      const nextScale = Math.max(prev - 0.5, 1);
      if (nextScale === 1) setPanOffset({ x: 0, y: 0 });
      return nextScale;
    });
  };

  const handleResetZoom = () => {
    playClickSound();
    setZoomScale(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handleDoubleClick = () => {
    playClickSound();
    if (zoomScale > 1) {
      setZoomScale(1);
      setPanOffset({ x: 0, y: 0 });
    } else {
      setZoomScale(2.5);
    }
  };

  const toggleFullscreen = () => {
    playClickSound();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Mouse Wheel Zooming
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      setZoomScale((prev) => Math.min(prev + 0.25, 4));
    } else {
      setZoomScale((prev) => {
        const nextScale = Math.max(prev - 0.25, 1);
        if (nextScale === 1) setPanOffset({ x: 0, y: 0 });
        return nextScale;
      });
    }
  };

  // Drag / Pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomScale <= 1) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - panOffset.x,
      y: e.clientY - panOffset.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || zoomScale <= 1) return;
    setPanOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        time: Date.now(),
      };
      if (zoomScale > 1) {
        setIsDragging(true);
        setDragStart({
          x: e.touches[0].clientX - panOffset.x,
          y: e.touches[0].clientY - panOffset.y,
        });
      }
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      initialPinchDistRef.current = dist;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && zoomScale > 1 && isDragging) {
      setPanOffset({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y,
      });
    } else if (e.touches.length === 2 && initialPinchDistRef.current) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const factor = dist / initialPinchDistRef.current;
      setZoomScale((prev) => Math.min(Math.max(prev * (factor > 1 ? 1.03 : 0.97), 1), 4));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsDragging(false);
    initialPinchDistRef.current = null;

    if (touchStartRef.current && zoomScale === 1 && e.changedTouches.length === 1) {
      const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
      const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
      const deltaTime = Date.now() - touchStartRef.current.time;

      if (Math.abs(deltaX) > 40 && Math.abs(deltaY) < 60 && deltaTime < 400) {
        if (deltaX < 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    }
    touchStartRef.current = null;
  };

  // Keyboard navigation
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === '+' || e.key === '=') setZoomScale((prev) => Math.min(prev + 0.5, 4));
      if (e.key === '-') setZoomScale((prev) => Math.max(prev - 0.5, 1));
      if (e.key === '0') {
        setZoomScale(1);
        setPanOffset({ x: 0, y: 0 });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, items, item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-2 sm:p-4 select-none overflow-hidden animate-in fade-in duration-200">
      
      {/* Top Floating Controls Bar */}
      <div className="relative z-50 flex items-center justify-between gap-2 p-2 pointer-events-none">
        
        {/* Category & Counter Badge */}
        <div className="pointer-events-auto flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-amber-500/40 text-amber-300 text-xs font-semibold shadow-xl backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="uppercase tracking-wider text-[10px] font-extrabold text-amber-400">
            {item.category}
          </span>
          <span className="text-neutral-600">•</span>
          <span className="text-[11px] text-neutral-300 font-mono">
            {currentIndex + 1} / {items.length}
          </span>
        </div>

        {/* Zoom & Fullscreen Controls Bar */}
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-1.5 rounded-full bg-neutral-900/90 border border-amber-500/40 shadow-xl backdrop-blur-md">
          <button
            onClick={handleZoomOut}
            disabled={zoomScale <= 1}
            className="p-1.5 rounded-lg text-neutral-300 hover:text-amber-300 hover:bg-neutral-800 disabled:opacity-30 transition-all"
            title="Zoom Out (-)"
            aria-label="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-amber-300 min-w-[42px] text-center">
            {Math.round(zoomScale * 100)}%
          </span>

          <button
            onClick={handleZoomIn}
            disabled={zoomScale >= 4}
            className="p-1.5 rounded-lg text-neutral-300 hover:text-amber-300 hover:bg-neutral-800 disabled:opacity-30 transition-all"
            title="Zoom In (+)"
            aria-label="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {zoomScale > 1 && (
            <button
              onClick={handleResetZoom}
              className="p-1.5 rounded-lg text-amber-400 hover:bg-neutral-800 transition-all border-l border-neutral-800"
              title="Reset Zoom (0)"
              aria-label="Reset Zoom"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg text-neutral-300 hover:text-amber-300 hover:bg-neutral-800 transition-all border-l border-neutral-800 hidden sm:block"
            title="Toggle Fullscreen"
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize className="w-4 h-4 text-amber-400" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="pointer-events-auto p-2.5 rounded-full bg-neutral-900 text-neutral-100 hover:bg-neutral-800 border border-amber-500/40 transition-all shadow-xl active:scale-95"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5 text-amber-400" />
        </button>
      </div>

      {/* Main Image Viewport Area */}
      <div className="relative flex-1 w-full max-w-6xl mx-auto flex items-center justify-center my-1 overflow-hidden">
        
        {/* Left Prev Navigation Button */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-4 z-40 p-3 rounded-full bg-neutral-900/80 text-neutral-100 hover:bg-neutral-800 border border-amber-500/40 transition-all shadow-2xl hover:scale-105 active:scale-95"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6 text-amber-400" />
        </button>

        {/* Zoomable Image Container */}
        <div
          ref={containerRef}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onDoubleClick={handleDoubleClick}
          className={`relative w-full h-full max-h-[66vh] sm:max-h-[72vh] rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl flex items-center justify-center bg-neutral-950/80 backdrop-blur-md select-none ${
            zoomScale > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
          }`}
        >
          <img
            src={item.image}
            alt={item.alt}
            style={{
              transform: `scale(${zoomScale}) translate(${panOffset.x / zoomScale}px, ${panOffset.y / zoomScale}px)`,
              transition: isDragging ? 'none' : 'transform 0.25s cubic-bezier(0.25, 1, 0.5, 1)'
            }}
            className="max-h-full max-w-full w-auto h-auto object-contain pointer-events-none filter brightness-105"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/hero.jpg";
            }}
          />

          {/* Inspection Tip Bar Overlay */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-neutral-950/85 backdrop-blur-md border border-amber-500/30 text-[10px] font-medium text-amber-300/90 shadow-md flex items-center gap-1.5 pointer-events-none whitespace-nowrap">
            {zoomScale > 1 ? (
              <>
                <Move className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>Drag to inspect fine makeup detail • Double-click to reset</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3 h-3 text-amber-400" />
                <span>Double-click or scroll wheel to zoom high-res detail</span>
              </>
            )}
          </div>
        </div>

        {/* Right Next Navigation Button */}
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-4 z-40 p-3 rounded-full bg-neutral-900/80 text-neutral-100 hover:bg-neutral-800 border border-amber-500/40 transition-all shadow-2xl hover:scale-105 active:scale-95"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6 text-amber-400" />
        </button>
      </div>

      {/* Caption & Thumbnail Navigation Strip Footer */}
      <div className="relative z-50 w-full max-w-4xl mx-auto space-y-2.5 pt-1 pb-2">
        
        {/* Caption Header & Booking Action */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-3 text-center sm:text-left">
          <div className="space-y-0.5">
            <h3 className="text-base sm:text-lg font-serif font-bold text-amber-100 leading-tight">
              {item.title}
            </h3>
            <p className="text-[11px] sm:text-xs text-neutral-300 font-light line-clamp-1 max-w-xl">
              {item.alt}
            </p>
          </div>

          <a
            href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(`Hello Deepika Makeup Studio, I saw this high-res image in your gallery (${item.title}) and want to inquire about booking this look.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md active:scale-95 shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Inquire on WhatsApp</span>
          </a>
        </div>

        {/* Thumbnail Preview Strip */}
        <div
          ref={thumbsRef}
          className="flex items-center gap-2 overflow-x-auto py-1 px-2 no-scrollbar scroll-smooth border-t border-neutral-800/80"
        >
          {items.map((thumb) => {
            const isActive = thumb.id === item.id;
            return (
              <button
                key={thumb.id}
                data-thumb-id={thumb.id}
                onClick={() => {
                  playClickSound();
                  onNavigate(thumb);
                }}
                className={`relative shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border transition-all ${
                  isActive
                    ? 'border-amber-400 ring-2 ring-amber-400/50 scale-105 z-10'
                    : 'border-neutral-800 opacity-60 hover:opacity-100 hover:border-amber-500/50'
                }`}
                title={thumb.title}
              >
                <img
                  src={thumb.image}
                  alt={thumb.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            );
          })}
        </div>

      </div>

    </div>
  );
};

