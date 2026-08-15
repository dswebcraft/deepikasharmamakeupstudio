import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Check, ArrowRight, Star, MessageCircle, Camera, Clock, Flame } from 'lucide-react';
import { SERVICES_DATA, ServiceItem, BUSINESS_WHATSAPP } from '../config/businessData';
import { ScrollReveal } from './ScrollReveal';
import { CategoryIcon } from './CategoryIcons';
import { LiveSlotBadge, UpcomingWeekSlotStrip } from './LiveAvailabilityIndicator';
import { useAdmin } from '../context/AdminContext';
import { savePersistentImage, loadAllPersistentImages } from '../utils/imageStorage';
import { ImagePickerModal } from './ImagePickerModal';

interface ServicesProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenAIChat: (query?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBooking, onOpenAIChat }) => {
  const { isAdmin } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [customServiceImages, setCustomServiceImages] = useState<Record<string, string>>({});
  const [activeStripService, setActiveStripService] = useState<string>('hd-bridal');
  const [pickerTargetServiceId, setPickerTargetServiceId] = useState<string | null>(null);

  useEffect(() => {
    const updateImagesFromMap = (allImgs: Record<string, string>) => {
      const serviceImgs: Record<string, string> = {};
      Object.keys(allImgs).forEach((key) => {
        if (key.startsWith('service_')) {
          serviceImgs[key.replace('service_', '')] = allImgs[key];
        }
      });
      try {
        const legacy = localStorage.getItem('deepika_custom_service_images');
        if (legacy) {
          const parsed = JSON.parse(legacy);
          Object.assign(serviceImgs, parsed);
        }
      } catch {}
      setCustomServiceImages(serviceImgs);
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

  const handleSelectServiceImage = async (newUrl: string) => {
    if (pickerTargetServiceId) {
      setCustomServiceImages(prev => ({
        ...prev,
        [pickerTargetServiceId]: newUrl
      }));
      await savePersistentImage(`service_${pickerTargetServiceId}`, newUrl);
      setPickerTargetServiceId(null);
    }
  };

  const categories = ['All', 'Bridal', 'Party', 'Pre-Wedding', 'Styling'];

  const filteredServices = selectedCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === selectedCategory);

  return (
    <section id="services" className="py-16 sm:py-24 bg-neutral-950 text-neutral-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Verified Services & Pricing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-amber-100 tracking-tight leading-tight">
              Our Luxury Beauty Services
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-xl mx-auto">
              Transparent pricing, authentic products, and customized beauty looks for every occasion.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter Pills */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto scrollbar-none py-1 px-1 mb-8 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all shadow-sm flex items-center gap-2 shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 shadow-amber-500/20 scale-105 font-bold'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-amber-500/50 hover:bg-neutral-800'
                }`}
              >
                <CategoryIcon category={cat} className="w-3.5 h-3.5 shrink-0" />
                <span className="whitespace-nowrap">{cat}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Live Availability Upcoming Week Strip */}
        <ScrollReveal direction="up" delay={0.25}>
          <div className="mb-10 sm:mb-12">
            <UpcomingWeekSlotStrip
              serviceId={activeStripService}
              serviceName={SERVICES_DATA.find(s => s.id === activeStripService)?.name || 'HD Bridal Makeup'}
              onSelectDateSlot={(sName) => onOpenBooking(sName)}
            />
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {filteredServices.map((service: ServiceItem, index: number) => (
            <ScrollReveal key={service.id} direction="up" delay={0.08 * (index % 3)}>
              <div className="group relative rounded-2xl sm:rounded-3xl bg-neutral-900 border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 flex flex-col overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-1 h-full">
              {/* Image Header with Fixed Aspect Ratio */}
              <div className="relative aspect-[16/10] sm:aspect-[16/10] overflow-hidden bg-neutral-950 shrink-0">
                {/* Service Cover Image */}
                <img
                  src={customServiceImages[service.id] || service.image}
                  alt={service.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 filter brightness-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    // Fallback to high-quality bridal image if any broken URL is loaded
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />

                {/* Live Availability Badge overlay */}
                <div className="absolute bottom-3 right-3 z-10">
                  <LiveSlotBadge serviceId={service.id} serviceName={service.name} />
                </div>

                {/* Category & Duration Badges Cluster */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex flex-col items-start gap-1.5">
                  <span className="px-2.5 sm:px-3 py-1 rounded-full bg-neutral-950/90 backdrop-blur-md border border-amber-500/40 text-[10px] font-bold text-amber-300 uppercase tracking-widest flex items-center gap-1.5 shadow-md">
                    <CategoryIcon category={service.category} className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{service.category}</span>
                  </span>

                  {service.estimatedDuration && (
                    <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-neutral-950/90 backdrop-blur-md border border-neutral-700/80 text-[10px] font-semibold text-amber-200/90 flex items-center gap-1 shadow-md">
                      <Clock className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>{service.estimatedDuration}</span>
                    </span>
                  )}
                </div>

                {/* Top Right Actions / Badges Cluster */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex flex-col items-end gap-1.5">
                  {/* Popular Badge */}
                  {service.popular && (
                    <span className="px-2.5 sm:px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 text-[10px] font-extrabold uppercase tracking-widest shadow-md flex items-center gap-1">
                      <Star className="w-3 h-3 fill-neutral-950" /> Most Popular
                    </span>
                  )}

                  {/* Change Photo Overlay Button (Admin Only) */}
                  {isAdmin && (
                    <button
                      onClick={() => setPickerTargetServiceId(service.id)}
                      className="px-2.5 py-1 rounded-full bg-neutral-950/85 backdrop-blur-md border border-amber-500/40 text-[10px] font-bold text-amber-300 hover:bg-neutral-800 transition-all cursor-pointer flex items-center gap-1 shadow-md opacity-85 hover:opacity-100 animate-in fade-in"
                      title="Choose photo from GitHub Studio images or upload (Owner Admin)"
                    >
                      <Camera className="w-3 h-3 text-amber-400" />
                      <span>Change Photo</span>
                    </button>
                  )}
                </div>

                {/* Price Display */}
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 flex items-baseline gap-2">
                  <span className="text-xl sm:text-2xl font-serif font-bold text-amber-300 drop-shadow-md">
                    {service.price}
                  </span>
                  {service.originalPrice && (
                    <span className="text-xs text-neutral-400 line-through">
                      {service.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-amber-100 group-hover:text-amber-300 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light line-clamp-3">
                    {service.description}
                  </p>

                  {/* Bullet points */}
                  <ul className="space-y-1.5 pt-3 border-t border-neutral-800">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-neutral-800/80 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenBooking(service.name)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md hover:brightness-110 transition-all cursor-pointer min-h-[40px]"
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>Book Service</span>
                    </button>

                    <a
                      href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(`Hello Deepika Makeup Studio, I want to book ${service.name} (${service.price}).`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-all flex items-center justify-center min-h-[40px] shrink-0"
                      title="Quick Book on WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setActiveStripService(service.id);
                        const el = document.getElementById('services');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer min-h-[36px] ${
                        activeStripService === service.id
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-amber-300 hover:border-amber-500/40'
                      }`}
                      title="View live availability for this service"
                    >
                      <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Check Slots</span>
                    </button>

                    <button
                      onClick={() => onOpenAIChat(`Hi Deepika AI! Mujhe ${service.name} (${service.price}) ke details aur slots batayein.`)}
                      className="flex-1 py-2 px-2.5 rounded-xl bg-neutral-950 border border-amber-500/40 text-amber-300 font-semibold text-xs flex items-center justify-center gap-1 hover:bg-neutral-800 transition-all cursor-pointer min-h-[36px]"
                      title="Ask AI Assistant about this service"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Ask AI</span>
                    </button>
                  </div>
                </div>

              </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      <ImagePickerModal
        isOpen={Boolean(pickerTargetServiceId)}
        onClose={() => setPickerTargetServiceId(null)}
        onSelectImage={handleSelectServiceImage}
        title="Select Service Image"
        currentImage={pickerTargetServiceId ? (customServiceImages[pickerTargetServiceId] || '') : ''}
      />
    </section>
  );
};

