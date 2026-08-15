import React from 'react';
import { Heart, Instagram, Facebook, Youtube, MessageCircle, Phone, ArrowUp, MapPin, Clock, ExternalLink, Sparkles, Users, Lock, Shield } from 'lucide-react';
import { StudioLogo } from './StudioLogo';
import { ReferralProgramSection } from './ReferralProgramSection';
import { NewsletterSignup } from './NewsletterSignup';
import { useAdmin } from '../context/AdminContext';
import { playClickSound } from '../utils/soundEffects';
import { 
  BUSINESS_NAME, 
  BUSINESS_WHATSAPP, 
  BUSINESS_PHONE, 
  BUSINESS_ADDRESS, 
  BUSINESS_FOUNDER, 
  BUSINESS_TIMINGS, 
  BUSINESS_GPS_LINK,
  BUSINESS_INSTAGRAM_HANDLE,
  BUSINESS_INSTAGRAM_LINK,
  BUSINESS_FACEBOOK_HANDLE,
  BUSINESS_FACEBOOK_LINK,
  BUSINESS_YOUTUBE_LINK
} from '../config/businessData';

export const Footer: React.FC = () => {
  const { isAdmin, setIsAdminModalOpen } = useAdmin();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 border-t border-amber-500/20 text-neutral-400 pt-16 pb-8 text-xs font-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Direct WhatsApp Chat Quick Inquiry Bar */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-neutral-900 to-emerald-950/60 border border-emerald-500/40 shadow-2xl space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-500/20 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Direct Studio WhatsApp Chat</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-100">
                Have a Quick Inquiry? Chat Directly on WhatsApp
              </h3>
              <p className="text-xs text-neutral-300 font-light">
                Skip long forms! Click any quick topic below to open a instant WhatsApp chat with master artist Deepika.
              </p>
            </div>

            <a
              href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi! I have a general inquiry for Deepika Makeup Studio.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg hover:shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 shrink-0 self-start md:self-center"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
              <span>Open Direct Chat</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Quick Inquiry Pre-filled Topic Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            
            <a
              href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi Deepika Studio! I want to inquire about HD / Airbrush Bridal Makeup Packages and pricing.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl bg-neutral-950/80 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-950/40 transition-all flex items-center justify-between text-xs text-emerald-300 font-medium group"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">💄</span>
                <span className="group-hover:text-amber-200 transition-colors">Bridal Package Pricing</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-emerald-400/60 group-hover:text-emerald-300 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi! I would like to check studio slot availability for my upcoming wedding/event date.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl bg-neutral-950/80 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-950/40 transition-all flex items-center justify-between text-xs text-emerald-300 font-medium group"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">🗓</span>
                <span className="group-hover:text-amber-200 transition-colors">Check Date Availability</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-emerald-400/60 group-hover:text-emerald-300 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi! I want details about the 30-Day Professional Makeup Academy Certification Course batch.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl bg-neutral-950/80 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-950/40 transition-all flex items-center justify-between text-xs text-emerald-300 font-medium group"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">🎓</span>
                <span className="group-hover:text-amber-200 transition-colors">Academy Batch Details</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-emerald-400/60 group-hover:text-emerald-300 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hi! I would like to schedule a personal bridal consultation visit at your Barabanki studio.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl bg-neutral-950/80 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-950/40 transition-all flex items-center justify-between text-xs text-emerald-300 font-medium group"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">📍</span>
                <span className="group-hover:text-amber-200 transition-colors">Schedule Studio Visit</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-emerald-400/60 group-hover:text-emerald-300 transition-transform group-hover:translate-x-0.5" />
            </a>

          </div>
        </div>

        {/* Featured Social Media Link Grid */}
        <div className="p-6 sm:p-8 rounded-3xl bg-neutral-900/80 border border-amber-500/30 backdrop-blur-md shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Connect & Engage</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-100">
                Follow Our Studio Community
              </h3>
              <p className="text-xs text-neutral-300 font-light mt-0.5">
                Explore real bridal transformations, academy reels, student reviews, and daily beauty inspiration across our social channels.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-amber-300 font-medium bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full shrink-0">
              <Users className="w-4 h-4 text-amber-400" />
              <span>25,000+ Online Community</span>
            </div>
          </div>

          {/* Social Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Instagram Card */}
            <a
              href={BUSINESS_INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-pink-500/50 hover:bg-neutral-900/90 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-lg hover:shadow-pink-500/10"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shadow-md">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-pink-400 bg-pink-500/10 border border-pink-500/20 px-2.5 py-0.5 rounded-full">
                    215+ Followers • 90 Posts
                  </span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-amber-100 text-sm group-hover:text-pink-300 transition-colors">
                    Instagram Reels & Looks
                  </h4>
                  <p className="text-[11px] text-amber-300/90 font-mono mt-0.5">
                    {BUSINESS_INSTAGRAM_HANDLE}
                  </p>
                  <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                    Watch HD bridal transformations, BTS reel clips, and client before & afters.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs font-semibold text-pink-400 group-hover:text-pink-300">
                <span>Follow on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>

            {/* Facebook Card */}
            <a
              href={BUSINESS_FACEBOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-blue-500/50 hover:bg-neutral-900/90 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-lg hover:shadow-blue-500/10"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded-full">
                    Official Studio Page
                  </span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-amber-100 text-sm group-hover:text-blue-300 transition-colors">
                    Facebook Community
                  </h4>
                  <p className="text-[11px] text-blue-300/90 font-medium mt-0.5 line-clamp-1">
                    {BUSINESS_FACEBOOK_HANDLE}
                  </p>
                  <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                    Where beauty meets perfection ✨ Bridal, Party, HD Makeup & Professional Training updates.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:text-blue-300">
                <span>Visit Facebook Page</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href={`https://wa.me/${BUSINESS_WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-emerald-500/50 hover:bg-neutral-900/90 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-lg hover:shadow-emerald-500/10"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                    Instant Support
                  </span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-amber-100 text-sm group-hover:text-emerald-300 transition-colors">
                    WhatsApp Direct Inquiry
                  </h4>
                  <p className="text-[11px] text-emerald-300/90 font-mono mt-0.5">
                    +91 {BUSINESS_WHATSAPP.slice(2)}
                  </p>
                  <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                    Get instant bridal price quotes, date availability, and academy course details.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>

            {/* YouTube Card */}
            <a
              href={BUSINESS_YOUTUBE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-red-500/50 hover:bg-neutral-900/90 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-lg hover:shadow-red-500/10"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-md">
                    <Youtube className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-0.5 rounded-full">
                    HD Tutorials
                  </span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-amber-100 text-sm group-hover:text-red-300 transition-colors">
                    YouTube Masterclass
                  </h4>
                  <p className="text-[11px] text-red-300/90 font-mono mt-0.5">
                    @DEEPIKAMAKEUPSTUDIOBBK
                  </p>
                  <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                    Watch full makeup tutorials, airbrush technique guides & student practicals.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs font-semibold text-red-400 group-hover:text-red-300">
                <span>Subscribe on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>

          </div>
        </div>

        {/* Refer-a-Friend Rewards Section */}
        <ReferralProgramSection />

        {/* Email Newsletter Lead Capture */}
        <NewsletterSignup />

        {/* Main Footer Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#home" className="inline-block">
              <StudioLogo className="w-12 h-12" showText={true} />
            </a>

            <p className="text-xs text-neutral-300 leading-relaxed font-light max-w-sm">
              Lakmé Academy certified bridal makeup studio and professional beauty academy founded by master artist <strong className="text-amber-300">{BUSINESS_FOUNDER}</strong>. 100% authentic international products and custom beauty styling.
            </p>
            <div className="text-xs text-neutral-400 space-y-1 font-light pt-1">
              <p>📞 Contact: <a href={`tel:${BUSINESS_PHONE}`} className="text-amber-300 hover:underline">{BUSINESS_PHONE}</a></p>
              <p>📍 GPS Location: <a href={BUSINESS_GPS_LINK} target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:underline">Google Maps Link</a></p>
            </div>

            {/* Quick Social Icon Row */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${BUSINESS_WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-pink-400 hover:bg-gradient-to-tr hover:from-amber-400 hover:to-pink-500 hover:text-white transition-all shadow-sm"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_FACEBOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_YOUTUBE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-red-400 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-amber-100 text-sm tracking-wide border-b border-neutral-800 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-amber-300 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-300 transition-colors">About Artist</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">Services & Pricing</a></li>
              <li><a href="#gallery" className="hover:text-amber-300 transition-colors">Client Gallery</a></li>
              <li><a href="#academy" className="hover:text-amber-300 transition-colors">Academy Courses</a></li>
              <li><a href="#testimonials" className="hover:text-amber-300 transition-colors">Reviews & Ratings</a></li>
              <li><a href="#booking" className="hover:text-amber-300 transition-colors">Book Appointment</a></li>
              <li><a href="#referral" className="hover:text-amber-300 transition-colors text-amber-300 font-medium">🎁 Refer-a-Friend (₹500 OFF)</a></li>
            </ul>
          </div>

          {/* Key Services */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-amber-100 text-sm tracking-wide border-b border-neutral-800 pb-2">
              Popular Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-amber-300 transition-colors">HD Bridal Makeup (₹15,000)</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">Airbrush Bridal Look (₹22,000)</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">Engagement Dewy Glam (₹8,500)</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">Reception Evening Look (₹10,000)</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">Signature Party Makeup (₹3,500)</a></li>
              <li><a href="#academy" className="hover:text-amber-300 transition-colors">30-Day Masterclass Course</a></li>
            </ul>
          </div>

          {/* Studio Hours & GPS Location Column */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-amber-100 text-sm tracking-wide border-b border-neutral-800 pb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Studio Hours & GPS</span>
            </h4>
            
            <div className="space-y-2 text-xs text-neutral-300">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-amber-200">Opening Hours</span>
                  <span>{BUSINESS_TIMINGS}</span>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-amber-200">Barabanki Studio</span>
                  <span className="text-[11px] leading-snug block">{BUSINESS_ADDRESS}</span>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={scrollToTop}
                className="w-full py-2 px-3 rounded-full bg-neutral-900 border border-neutral-800 text-amber-300 text-xs hover:border-amber-500/40 hover:bg-neutral-800 transition-all flex items-center justify-center gap-1.5"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Rights Bar */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All Rights Reserved.</p>
          
          <div className="flex items-center gap-4">
            <p className="flex items-center gap-1">
              <span>Crafted with</span>
              <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>for Royal Brides & Beauty Artists</span>
            </p>

            <span className="text-neutral-700">|</span>

            {/* Discreet Studio Owner Admin Access */}
            <button
              onClick={() => {
                playClickSound();
                setIsAdminModalOpen(true);
              }}
              className="text-neutral-500 hover:text-amber-300 transition-colors flex items-center gap-1 text-[11px]"
              title="Studio Owner Admin Settings"
            >
              <Lock className="w-3 h-3 text-neutral-500 hover:text-amber-400" />
              <span>{isAdmin ? 'Admin (Active)' : 'Owner Login'}</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};


