import React, { useState, useEffect } from 'react';
import { Sparkles, MessageCircle, Menu, X, Calendar, Search } from 'lucide-react';
import { StudioLogo } from './StudioLogo';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import { SoundToggle } from './SoundToggle';
import { MobileDrawer } from './MobileDrawer';
import { GlobalSearchModal } from './GlobalSearchModal';
import { BUSINESS_WHATSAPP } from '../config/businessData';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenAIChat: (initialQuery?: string) => void;
  onOpenLogoManager?: () => void;
  onOpenSyncStatus?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenBooking, 
  onOpenAIChat, 
  onOpenLogoManager, 
  onOpenSyncStatus 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.navHome, href: '#home' },
    { name: t.navAbout, href: '#about' },
    { name: t.navServices, href: '#services' },
    { name: t.navGallery, href: '#gallery' },
    { name: t.navAcademy, href: '#academy' },
    { name: t.navReviews, href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: t.navContact, href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral-950/95 backdrop-blur-md border-b border-amber-500/30 shadow-2xl py-2.5'
          : 'bg-gradient-to-b from-neutral-950/95 via-neutral-950/80 to-transparent py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo & Change Logo button */}
          <div className="flex items-center gap-2 shrink-0">
            <a href="#home" className="flex items-center gap-2 group">
              <StudioLogo className="w-10 h-10 sm:w-11 sm:h-11" showText={true} />
            </a>

            {onOpenLogoManager && (
              <button
                onClick={onOpenLogoManager}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-900 border border-amber-500/30 text-amber-300 text-[11px] font-semibold hover:bg-neutral-800 hover:border-amber-400 transition-all shadow-sm"
                title="Change Studio Brand Logo"
              >
                <span>📷 Logo</span>
              </button>
            )}
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs xl:text-sm font-medium text-neutral-200 hover:text-amber-300 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-400 hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            {/* Global Search Bar Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/90 border border-amber-500/40 text-amber-300 text-xs font-semibold hover:border-amber-300 hover:bg-neutral-800 transition-all shadow-sm"
              title="Search services, courses, gallery looks, FAQs (⌘K / Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xl:inline">Search...</span>
              <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded bg-neutral-950 border border-neutral-800 text-[10px] font-mono text-neutral-400">⌘K</kbd>
            </button>

            <LanguageToggle variant="pill" />
            <ThemeToggle variant="pill" />
            <SoundToggle variant="pill" />

            <button
              onClick={() => onOpenAIChat("Hi! Main Deepika AI se services ke baare me poochhna chahti hoon.")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900/90 border border-amber-500/40 text-amber-300 text-xs font-semibold hover:border-amber-300 hover:bg-neutral-800 transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Deepika AI</span>
            </button>

            <a
              href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hello Deepika Makeup Studio, I want to book an appointment.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 transition-all shadow-md"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs shadow-xl shadow-amber-500/10 hover:brightness-110 transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.navBookBtn}</span>
            </button>
          </div>

          {/* Mobile Navigation Trigger Controls */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 hover:bg-neutral-800 transition-all shadow-sm"
              title="Global Search"
            >
              <Search className="w-4 h-4 text-amber-400" />
            </button>

            <LanguageToggle variant="pill" />
            <ThemeToggle variant="icon-only" />

            <button
              onClick={() => onOpenAIChat()}
              className="px-2.5 py-1.5 rounded-full bg-neutral-900 border border-amber-400/40 text-amber-300 text-xs font-semibold"
            >
              ✨ AI
            </button>

            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="p-2 rounded-xl bg-neutral-900 border border-amber-500/30 text-amber-300 hover:bg-neutral-800 transition-all shadow-sm flex items-center justify-center"
              aria-label="Open mobile menu drawer"
            >
              <Menu className="w-5 h-5 text-amber-300" />
            </button>
          </div>

        </div>
      </div>

      {/* Slide-out Mobile Drawer Menu */}
      <MobileDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        onOpenBooking={onOpenBooking}
        onOpenAIChat={onOpenAIChat}
        onOpenLogoManager={onOpenLogoManager}
        onOpenSyncStatus={onOpenSyncStatus}
        onOpenSearch={() => {
          setMobileDrawerOpen(false);
          setIsSearchOpen(true);
        }}
      />

      {/* Global Search Bar Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenBooking={onOpenBooking}
        onOpenAIChat={onOpenAIChat}
      />
    </header>
  );
};


