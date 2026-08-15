import React, { useState, useEffect } from 'react';
import { Sparkles, Award, ShieldCheck, Heart, CheckCircle2, UserCheck, GraduationCap, MapPin, Camera } from 'lucide-react';
import { BUSINESS_NAME, BUSINESS_FOUNDER, BUSINESS_ROLE, BUSINESS_QUALIFICATION, BUSINESS_FOUNDER_IMAGE, BUSINESS_GPS_LINK } from '../config/businessData';
import { ScrollReveal } from './ScrollReveal';
import { useAdmin } from '../context/AdminContext';
import { savePersistentImage, loadPersistentImage } from '../utils/imageStorage';
import { ImagePickerModal } from './ImagePickerModal';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  const { isAdmin } = useAdmin();
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);

  useEffect(() => {
    loadPersistentImage('founder_photo').then((img) => {
      if (img) {
        setCustomPhoto(img);
      } else {
        const legacy = localStorage.getItem('deepika_founder_custom_photo');
        if (legacy) setCustomPhoto(legacy);
      }
    });

    const handleSync = (e: any) => {
      const imgs = e.detail?.images;
      if (imgs && imgs['founder_photo']) {
        setCustomPhoto(imgs['founder_photo']);
      }
    };
    window.addEventListener('studio_images_synced', handleSync as EventListener);
    return () => {
      window.removeEventListener('studio_images_synced', handleSync as EventListener);
    };
  }, []);

  const handleSelectFounderPhoto = async (newUrl: string) => {
    setCustomPhoto(newUrl);
    await savePersistentImage('founder_photo', newUrl);
  };

  const activePhoto = customPhoto || BUSINESS_FOUNDER_IMAGE;
  return (
    <section id="about" className="py-16 sm:py-24 bg-neutral-950 relative text-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Meet The Master Artist</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-amber-100 tracking-tight leading-tight">
              About {BUSINESS_NAME}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl mx-auto">
              Where passion for beauty meets precision Lakmé Academy technique to craft timeless bridal memories.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Artist Photo Frame */}
          <ScrollReveal direction="right" delay={0.2} className="lg:col-span-5 flex flex-col h-full relative group">
            <div 
              className={`relative rounded-3xl overflow-hidden border border-amber-500/30 p-2.5 bg-neutral-900 shadow-2xl flex flex-col h-full justify-between ${
                isAdmin ? 'cursor-pointer ring-2 ring-amber-400/40 hover:border-amber-400' : ''
              }`}
              onClick={() => {
                if (isAdmin) setIsPickerOpen(true);
              }}
            >
              <div className="relative flex-1 min-h-[400px] w-full rounded-2xl overflow-hidden bg-neutral-950">
                <img
                  src={activePhoto}
                  alt={`${BUSINESS_FOUNDER} - Lakmé Academy Certified Celebrity Makeup Artist`}
                  className="w-full h-full object-cover object-top filter brightness-105"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/founder.jpg";
                  }}
                />

                {/* Upload Overlay Button (Admin Only) */}
                {isAdmin && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPickerOpen(true);
                    }}
                    className="absolute top-4 right-4 z-20 px-3.5 py-2 rounded-full bg-neutral-950/95 backdrop-blur-md border border-amber-400 text-amber-300 text-xs font-bold cursor-pointer hover:bg-neutral-800 hover:text-white transition-all flex items-center gap-1.5 shadow-xl animate-in fade-in"
                    title="Choose picture from Studio Gallery or Upload (Owner Admin)"
                  >
                    <Camera className="w-4 h-4 text-amber-400" />
                    <span>Change Photo</span>
                  </button>
                )}

                <div className="absolute bottom-4 left-4 right-4 bg-neutral-950/90 backdrop-blur-md p-4 rounded-xl border border-amber-500/40 text-center space-y-1 shadow-lg">
                  <span className="block font-serif text-lg font-bold text-amber-300">{BUSINESS_FOUNDER}</span>
                  <span className="block text-xs font-medium text-amber-400/90 flex items-center justify-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>Lakmé Academy Certified Professional</span>
                  </span>
                  <span className="block text-[11px] text-neutral-300 font-light">{BUSINESS_ROLE}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Artist Bio & Features */}
          <ScrollReveal direction="left" delay={0.3} className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Lakme Highlight Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-neutral-900 to-amber-500/10 border border-amber-500/30 flex items-start gap-3.5 shadow-lg">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-5 h-5 text-amber-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-amber-200 text-sm sm:text-base">
                    Lakmé Academy Certified Makeup & Cosmetic Artist
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed font-light">
                    Deepika has completed her professional Certification in Makeup & Cosmetics Artistry from the prestigious <strong className="text-amber-300">Lakmé Academy</strong>. She brings world-class cosmetic skin-prep, HD contouring, and international bridal styling standards to every client.
                  </p>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-100 leading-snug">
                10+ Years of Crafting Unforgettable Bridal Radiance
              </h3>
              <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                Founded by Lakmé Academy certified senior makeup artist <strong className="text-amber-300 font-semibold">{BUSINESS_FOUNDER}</strong>, Deepika Makeup Studio & Academy is built on the vision that every bride deserves high-fashion elegance, hygienic cosmetic application, and long-lasting royal confidence.
              </p>
              <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                We specialize in customized <strong className="text-amber-300 font-semibold">HD Bridal Makeup</strong> and <strong className="text-amber-300 font-semibold">Silicone Airbrushing</strong> that seamlessly blends with your natural skin tone without looking cakey. We also run a professional academy empowering women with hands-on Lakmé-inspired makeup techniques and official studio certification.
              </p>
            </div>

            {/* Core Values Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-neutral-900 border border-amber-500/20 hover:border-amber-500/40 transition-all space-y-2 shadow-md">
                <div className="flex items-center gap-2 text-amber-300 font-serif font-semibold text-sm">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Lakmé Certified Techniques</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Advanced skin correction, undertone matching, and high-fashion cosmetic styling taught at Lakmé Academy.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-900 border border-amber-500/20 hover:border-amber-500/40 transition-all space-y-2 shadow-md">
                <div className="flex items-center gap-2 text-amber-300 font-serif font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>100% Original Products</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Strictly original MAC, NARS, Huda Beauty, Temptu Airbrush, Charlotte Tilbury & Lakmé Absolute cosmetics.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-900 border border-amber-500/20 hover:border-amber-500/40 transition-all space-y-2 shadow-md">
                <div className="flex items-center gap-2 text-amber-300 font-serif font-semibold text-sm">
                  <GraduationCap className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Studio Certification Awarded</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Official Studio Certificate awarded to academy graduates with hands-on live model practice and portfolio shoot.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-900 border border-amber-500/20 hover:border-amber-500/40 transition-all space-y-2 shadow-md">
                <div className="flex items-center gap-2 text-amber-300 font-serif font-semibold text-sm">
                  <Heart className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Venue / Outstation Travel</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Our senior bridal team travels across the state and outstations with full professional lighting & setup.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-95 transition-all"
              >
                Schedule Skin Consultation
              </button>
              <a
                href={BUSINESS_GPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full border border-amber-500/40 text-amber-300 font-semibold text-xs uppercase tracking-wider hover:bg-neutral-900 transition-all flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Open Google Maps GPS</span>
              </a>
            </div>

          </ScrollReveal>

        </div>
      </div>

      <ImagePickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelectImage={handleSelectFounderPhoto}
        title="Select Master Artist Photo"
        currentImage={activePhoto}
      />
    </section>
  );
};

