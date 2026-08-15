import React, { useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Calendar, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  ChevronRight,
  Home,
  User,
  Scissors,
  Image as ImageIcon,
  GraduationCap,
  Star,
  Camera,
  Search
} from 'lucide-react';
import { StudioLogo } from './StudioLogo';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import { BUSINESS_WHATSAPP, BUSINESS_PHONE, BUSINESS_ADDRESS, BUSINESS_TIMINGS } from '../config/businessData';
import { useLanguage } from '../context/LanguageContext';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (serviceName?: string) => void;
  onOpenAIChat: (initialQuery?: string) => void;
  onOpenLogoManager?: () => void;
  onOpenSyncStatus?: () => void;
  onOpenSearch?: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
  onOpenAIChat,
  onOpenLogoManager,
  onOpenSyncStatus,
  onOpenSearch
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: t.navHome, href: '#home', icon: Home, badge: null },
    { name: t.navAbout, href: '#about', icon: User, badge: 'Master' },
    { name: t.navServices, href: '#services', icon: Scissors, badge: 'Verified' },
    { name: t.navGallery, href: '#gallery', icon: ImageIcon, badge: 'HD Real' },
    { name: t.navAcademy, href: '#academy', icon: GraduationCap, badge: 'Certified' },
    { name: t.navReviews, href: '#testimonials', icon: Star, badge: '4.9★' },
    { name: t.navContact, href: '#contact', icon: MapPin, badge: null },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-neutral-950/85 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Drawer Panel */}
      <div className="relative w-full max-w-xs sm:max-w-sm bg-neutral-950 border-l border-amber-500/30 text-neutral-100 h-full max-h-[100dvh] flex flex-col shadow-2xl z-10 overflow-hidden animate-in slide-in-from-right duration-300">
        
        {/* Drawer Sticky Header */}
        <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-amber-500/20 flex items-center justify-between bg-neutral-900/95 sticky top-0 backdrop-blur-md z-10 shrink-0">
          <a href="#home" onClick={onClose} className="flex items-center gap-2">
            <StudioLogo className="w-8 h-8 sm:w-9 sm:h-9" showText={true} />
          </a>
          
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-800/80 border border-amber-500/30 text-amber-300 hover:bg-neutral-800 transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Close menu drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body Scrollable Content */}
        <div className="p-4 sm:p-5 flex-1 space-y-5 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]">
          
          {/* Quick Search Button */}
          {onOpenSearch && (
            <button
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
              className="w-full p-3 rounded-xl bg-neutral-900/90 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-between gap-2 shadow-sm hover:bg-neutral-800 transition-all cursor-pointer min-h-[44px]"
            >
              <div className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">Search Services, Courses & FAQs</span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
            </button>
          )}

          {/* Quick Toggles: Language & Theme in 2 compact columns */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-2.5 rounded-xl bg-neutral-900/90 border border-amber-500/20 flex flex-col justify-center gap-1.5 shadow-sm">
              <span className="text-[11px] font-semibold text-neutral-400">{t.selectLanguage}</span>
              <LanguageToggle variant="full" />
            </div>

            <div className="p-2.5 rounded-xl bg-neutral-900/90 border border-amber-500/20 flex flex-col justify-center gap-1.5 shadow-sm">
              <span className="text-[11px] font-semibold text-neutral-400">Theme</span>
              <ThemeToggle variant="full" />
            </div>
          </div>

          {/* Navigation Items */}
          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider px-2 mb-1.5">Navigation Menu</p>
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-neutral-200 hover:text-amber-300 hover:bg-neutral-900/90 border border-transparent hover:border-amber-500/20 transition-all group min-h-[44px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400 group-hover:border-amber-500/40 group-hover:bg-amber-500/10 transition-colors shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium">{link.name}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {link.badge && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 shrink-0">
                        {link.badge}
                      </span>
                    )}
                    <ChevronRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </div>
                </a>
              );
            })}
          </div>

          {/* Quick Studio Action Buttons */}
          <div className="space-y-2 pt-2 border-t border-neutral-800/80">
            <p className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider px-2 mb-1.5">Direct Booking & Support</p>

            <button
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs shadow-lg shadow-amber-500/10 hover:brightness-110 transition-all cursor-pointer min-h-[44px]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Now</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenAIChat("Hi! Main Deepika AI se consultation aur packages ke baare me poochhna chahti hoon.");
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 border border-amber-500/40 text-amber-300 font-semibold text-xs hover:bg-neutral-800 transition-all cursor-pointer min-h-[42px]"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Ask Deepika AI Assistant</span>
            </button>

            <a
              href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi! I am inquiring via mobile website about Deepika Makeup Studio.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md min-h-[42px]"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
              <span>Direct WhatsApp Inquiry</span>
            </a>

            {onOpenSyncStatus && (
              <button
                onClick={() => {
                  onClose();
                  onOpenSyncStatus();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 font-semibold text-xs hover:bg-neutral-800 transition-all cursor-pointer shadow-sm min-h-[40px]"
              >
                <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
                <span>Image Sync Status & CDN Cache</span>
              </button>
            )}

            {onOpenLogoManager && (
              <button
                onClick={() => {
                  onClose();
                  onOpenLogoManager();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-neutral-900/60 border border-neutral-800 text-neutral-300 font-medium text-xs hover:text-amber-300 hover:border-amber-500/30 transition-all min-h-[40px]"
              >
                <Camera className="w-3.5 h-3.5 text-amber-400" />
                <span>Customize Brand Logo</span>
              </button>
            )}
          </div>

          {/* Quick Studio Info */}
          <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-2 text-xs text-neutral-400 font-light">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span className="leading-snug">{BUSINESS_ADDRESS}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{BUSINESS_TIMINGS}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <a href={`tel:${BUSINESS_PHONE}`} className="text-amber-300 hover:underline">
                {BUSINESS_PHONE}
              </a>
            </div>
          </div>

        </div>

        {/* Drawer Footer */}
        <div className="p-3 border-t border-neutral-800/80 bg-neutral-950 text-center text-[10px] text-neutral-500 shrink-0">
          © Deepika Sharma Makeup Studio & Academy Barabanki
        </div>

      </div>
    </div>
  );
};
