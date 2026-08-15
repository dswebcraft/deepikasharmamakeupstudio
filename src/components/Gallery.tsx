import React, { useState, useEffect } from 'react';
import { Sparkles, ZoomIn, Eye, ShieldCheck, FileText, Camera } from 'lucide-react';
import galleryData, { GalleryItem } from '../data/galleryData';
import { LightboxModal } from './LightboxModal';
import { ScrollReveal } from './ScrollReveal';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { GalleryPerformanceMonitor } from './GalleryPerformanceMonitor';
import { useAdmin } from '../context/AdminContext';
import { playModalOpenSound, playClickSound } from '../utils/soundEffects';
import { savePersistentImage, loadAllPersistentImages } from '../utils/imageStorage';
import { ImagePickerModal } from './ImagePickerModal';

export const Gallery: React.FC = () => {
  const { isAdmin } = useAdmin();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [customGalleryImages, setCustomGalleryImages] = useState<Record<string, string>>({});
  const [pickerTargetItemId, setPickerTargetItemId] = useState<string | null>(null);

  useEffect(() => {
    const updateImagesFromMap = (allImgs: Record<string, string>) => {
      const galleryImgs: Record<string, string> = {};
      Object.keys(allImgs).forEach((key) => {
        if (key.startsWith('gallery_')) {
          galleryImgs[key.replace('gallery_', '')] = allImgs[key];
        }
      });
      try {
        const legacy = localStorage.getItem('deepika_custom_gallery_images');
        if (legacy) {
          const parsed = JSON.parse(legacy);
          Object.assign(galleryImgs, parsed);
        }
      } catch {}
      setCustomGalleryImages(galleryImgs);
    };

    loadAllPersistentImages().then(updateImagesFromMap);

    const handleSync = (e: any) => {
      if (e.detail?.images) {
        updateImagesFromMap(e.detail.images);
      }
    };
    window.addEventListener('studio_images_synced', handleSync as EventListener);
    return () => {
      window.removeEventListener('studio_images_synced', handleSync as EventListener);
    };
  }, []);

  const handleSelectGalleryImage = async (newUrl: string) => {
    if (pickerTargetItemId) {
      setCustomGalleryImages(prev => ({
        ...prev,
        [pickerTargetItemId]: newUrl
      }));
      await savePersistentImage(`gallery_${pickerTargetItemId}`, newUrl);
      setPickerTargetItemId(null);
    }
  };

  const categories = [
    'All',
    'Bridal',
    'Party',
    'Engagement',
    'Reception',
    'Haldi',
    'Mehndi',
    'Hair Styling',
    'Courses',
    'Studio'
  ];

  const filteredItems = activeCategory === 'All'
    ? galleryData
    : galleryData.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-neutral-950 text-neutral-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Real Client Transformations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-amber-100 tracking-tight leading-tight">
              Real Client Photo Gallery
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl mx-auto">
              Browse authentic bridal and beauty transformations created at Deepika Makeup Studio & Academy.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Before & After Transformation Slider */}
        <BeforeAfterSlider />

        {/* Real-time High-Res Asset Performance Monitor */}
        <GalleryPerformanceMonitor totalAssetsCount={galleryData.length} />

        {/* Category Filters Bar */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto scrollbar-none py-1 px-1 mb-8 sm:mb-10 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playClickSound();
                  setActiveCategory(cat);
                }}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all shadow-sm shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 shadow-amber-500/20 scale-105 font-bold'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-amber-500/40 hover:bg-neutral-800'
                }`}
              >
                <span className="whitespace-nowrap">{cat}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {filteredItems.map((item, idx) => {
            const displayImg = customGalleryImages[item.id] || item.image;
            const itemWithCustomImg = { ...item, image: displayImg };

            return (
              <ScrollReveal key={item.id} direction="up" delay={0.04 * (idx % 4)}>
                <div
                  onClick={() => {
                    playModalOpenSound();
                    setSelectedItem(itemWithCustomImg);
                  }}
                  className="group relative rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-900 border border-amber-500/20 cursor-pointer shadow-md hover:shadow-2xl hover:border-amber-500/60 transition-all duration-300 aspect-square"
                >
                {/* Gallery Image */}
                <img
                  src={displayImg}
                  alt={item.alt}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 filter brightness-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/hero.jpg";
                  }}
                />

                {/* Mobile Static Category Pill (Visible always on bottom left) */}
                <div className="absolute bottom-2 left-2 z-10 sm:hidden">
                  <span className="px-2 py-0.5 rounded-md bg-neutral-950/85 backdrop-blur-md text-[9px] font-bold text-amber-300 border border-amber-500/30">
                    {item.category}
                  </span>
                </div>

                {/* Upload Button Overlay (Admin Only) */}
                {isAdmin && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPickerTargetItemId(item.id);
                    }}
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 z-20 px-2 sm:px-2.5 py-1 rounded-full bg-neutral-950/85 backdrop-blur-md border border-amber-400/40 text-amber-300 text-[10px] font-bold hover:bg-neutral-800 transition-all cursor-pointer flex items-center gap-1 shadow-md animate-in fade-in"
                    title="Choose from GitHub Gallery or upload photo (Owner Admin)"
                  >
                    <Camera className="w-3 h-3 text-amber-400" />
                    <span className="hidden sm:inline">Replace</span>
                  </button>
                )}

                {/* Gradient Overlay on Hover for Desktop */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex flex-col justify-end p-3 sm:p-4">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 text-[10px] font-extrabold uppercase tracking-wider self-start mb-1">
                    {item.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-serif font-bold text-amber-100 line-clamp-1">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] text-amber-300 font-medium pt-1">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Click to view HD</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
        </div>

        {/* Empty Category State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-neutral-900 rounded-3xl border border-amber-500/20 p-8 space-y-3">
            <Eye className="w-10 h-10 text-amber-300 mx-auto" />
            <h3 className="text-lg font-bold text-amber-100">No Photos in this Category Yet</h3>
            <p className="text-xs text-neutral-400 max-w-md mx-auto">
              Follow our guide in <code>GALLERY_GUIDE.md</code> to upload client photos for this category in <code>assets/gallery/</code>!
            </p>
          </div>
        )}

        {/* Privacy Note */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="mt-14 p-4 sm:p-6 rounded-2xl bg-neutral-900 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                <strong className="text-amber-300">Client Privacy First:</strong> All published client images are shared with full consent. Personal customer information is never shared.
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-amber-300 font-semibold shrink-0">
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Refer to <code>GALLERY_GUIDE.md</code> to easily update photos</span>
            </div>
          </div>
        </ScrollReveal>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onNavigate={(newItem) => setSelectedItem(newItem)}
      />

      {/* Image Picker Modal for replacing Gallery photos */}
      <ImagePickerModal
        isOpen={Boolean(pickerTargetItemId)}
        onClose={() => setPickerTargetItemId(null)}
        onSelectImage={handleSelectGalleryImage}
        title="Select Photo for Gallery"
        currentImage={pickerTargetItemId ? (customGalleryImages[pickerTargetItemId] || '') : ''}
      />
    </section>
  );
};

