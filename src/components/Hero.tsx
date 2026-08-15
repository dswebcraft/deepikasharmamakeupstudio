import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Award, Star, CheckCircle, ArrowRight, ShieldCheck, Heart, Camera } from 'lucide-react';
import { BUSINESS_NAME, BUSINESS_TAGLINE, BUSINESS_FOUNDER } from '../config/businessData';
import { useAdmin } from '../context/AdminContext';
import { savePersistentImage, loadPersistentImage, compressImageFile } from '../utils/imageStorage';
import { ImagePickerModal } from './ImagePickerModal';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenAIChat: (query?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenAIChat }) => {
  const { isAdmin } = useAdmin();
  const [heroImage, setHeroImage] = useState<string>("https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop");
  const [scrollY, setScrollY] = useState<number>(0);
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);

  useEffect(() => {
    loadPersistentImage('hero_photo').then((img) => {
      if (img) {
        setHeroImage(img);
      } else {
        const legacy = localStorage.getItem('deepika_hero_custom_photo');
        if (legacy) setHeroImage(legacy);
      }
    });

    const handleSync = (e: any) => {
      const imgs = e.detail?.images;
      if (imgs && imgs['hero_photo']) {
        setHeroImage(imgs['hero_photo']);
      }
    };
    window.addEventListener('studio_images_synced', handleSync as EventListener);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('studio_images_synced', handleSync as EventListener);
    };
  }, []);

  const handleSelectHeroImage = async (newUrl: string) => {
    setHeroImage(newUrl);
    await savePersistentImage('hero_photo', newUrl);
  };
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center bg-neutral-950 overflow-hidden text-neutral-100">
      {/* Subtle gold radial background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(212,175,55,0.18),rgba(10,10,10,0.98))]" />
      
      {/* Background Image overlay with parallax transform */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-overlay scale-110 will-change-transform"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1920&auto=format&fit=crop')`,
          transform: `translate3d(0, ${scrollY * 0.35}px, 0)`
        }} 
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 shadow-xl text-amber-300 text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 animate-spin-slow" />
              <span>Lakmé Academy Certified Master Artist & Beauty Studio</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-amber-100 tracking-tight leading-tight max-w-2xl mx-auto lg:mx-0">
              Unveil Your Most <span className="gold-gradient-text">Royal & Radiant Glow</span>
            </h1>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              {BUSINESS_TAGLINE}. Crafted by master artist <strong className="font-semibold text-amber-300">{BUSINESS_FOUNDER}</strong> with 100% authentic international luxury products for HD & Airbrush bridal perfection.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-sm shadow-xl shadow-amber-500/20 hover:brightness-110 hover:scale-[1.02] transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>

              <button
                onClick={() => onOpenAIChat("Hi Deepika AI! Mujhe mere bridal look ke liye consultation chahiye.")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-200 font-semibold text-sm hover:bg-neutral-800 transition-all shadow-md group"
              >
                <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
                <span>Ask Deepika AI</span>
                <ArrowRight className="w-4 h-4 text-amber-400/70 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#services"
                className="text-xs text-amber-300/80 hover:text-amber-300 underline underline-offset-4 py-2 font-medium"
              >
                View Services & Pricing
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-6 border-t border-neutral-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-neutral-300 font-medium">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-amber-200 font-semibold">Lakmé Academy Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Original Luxury Brands</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Studio Certified Courses</span>
              </div>
            </div>

          </div>

          {/* Right Visual Frame / Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              
              {/* Outer Glowing Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-600 opacity-30 blur-xl animate-pulse" />

              {/* Main Card Frame */}
              <div 
                className={`relative rounded-3xl overflow-hidden bg-neutral-900 border border-amber-500/30 p-2.5 shadow-2xl group ${
                  isAdmin ? 'cursor-pointer ring-2 ring-amber-400/40 hover:border-amber-400' : ''
                }`}
                onClick={() => {
                  if (isAdmin) setIsPickerOpen(true);
                }}
              >
                <img
                  src={heroImage}
                  alt="Deepika Makeup Studio Royal Bridal Look"
                  className="w-full h-80 sm:h-[420px] object-cover object-top rounded-2xl filter brightness-105"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop";
                  }}
                />

                {/* Change Hero Image Overlay Button (Admin Only) */}
                {isAdmin && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPickerOpen(true);
                    }}
                    className="absolute top-6 right-6 z-20 px-3.5 py-2 rounded-full bg-neutral-950/95 backdrop-blur-md border border-amber-400 text-amber-300 text-xs font-bold hover:bg-neutral-800 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 shadow-2xl animate-in fade-in"
                    title="Choose picture from Studio Gallery or Upload (Owner Admin)"
                  >
                    <Camera className="w-4 h-4 text-amber-400" />
                    <span>Change Photo</span>
                  </button>
                )}

                {/* Floating Overlay Badge 1 */}
                <div className="absolute top-6 left-6 bg-neutral-950/90 backdrop-blur-md border border-amber-500/40 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 flex items-center justify-center">
                    <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-amber-100">4.9 ★ Rating</span>
                    <span className="block text-[10px] text-neutral-400">1,500+ Reviews</span>
                  </div>
                </div>

                {/* Floating Overlay Badge 2 */}
                <div className="absolute bottom-6 right-6 bg-neutral-950/90 backdrop-blur-md border border-amber-500/40 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3">
                  <Heart className="w-5 h-5 text-amber-400 fill-amber-400 animate-bounce" />
                  <div>
                    <span className="block text-xs font-bold text-amber-100">1,500+ Happy Brides</span>
                    <span className="block text-[10px] text-neutral-400">City & Outstation Venues</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Bottom Metrics Bar */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl bg-neutral-900/80 border border-amber-500/20 backdrop-blur-md text-center shadow-xl divide-y md:divide-y-0 md:divide-x divide-neutral-800">
          <div className="space-y-1.5 pt-2 first:pt-0 md:pt-0 md:px-2">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-amber-300">1,500+</span>
            <span className="block text-xs text-neutral-400 uppercase tracking-wider font-medium">Bridal Transformations</span>
          </div>
          <div className="space-y-1.5 pt-2 md:pt-0 md:px-2">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-amber-300">350+</span>
            <span className="block text-xs text-neutral-400 uppercase tracking-wider font-medium">Certified MUA Graduates</span>
          </div>
          <div className="space-y-1.5 pt-4 md:pt-0 md:px-2">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-amber-300">10+ Years</span>
            <span className="block text-xs text-neutral-400 uppercase tracking-wider font-medium">Industry Excellence</span>
          </div>
          <div className="space-y-1.5 pt-4 md:pt-0 md:px-2">
            <span className="block text-2xl sm:text-3xl font-serif font-bold text-amber-300">100%</span>
            <span className="block text-xs text-neutral-400 uppercase tracking-wider font-medium">Authentic Products</span>
          </div>
        </div>

      </div>

      <ImagePickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelectImage={handleSelectHeroImage}
        title="Choose Hero Banner Image"
        currentImage={heroImage}
      />
    </section>
  );
};

