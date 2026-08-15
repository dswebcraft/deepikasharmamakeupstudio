import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  GraduationCap, 
  Crown, 
  Clock, 
  Calendar, 
  ArrowRight, 
  HelpCircle,
  LayoutGrid,
  Table as TableIcon,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Award
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { playClickSound } from '../utils/soundEffects';

interface TieredComparisonTableProps {
  onOpenBooking: (title?: string) => void;
  onOpenAIChat: (query?: string) => void;
}

export const TieredComparisonTable: React.FC<TieredComparisonTableProps> = ({
  onOpenBooking,
  onOpenAIChat
}) => {
  const [activeTab, setActiveTab] = useState<'bridal' | 'academy'>('bridal');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  // Bridal Packages Data
  const bridalTiers = [
    {
      id: 'party',
      name: 'Signature Party Glam',
      time: '1.5 Hours',
      price: '₹3,500',
      badge: 'Event Guest',
      popular: false,
      recommendedFor: 'Bridesmaids, family & festive events',
      topFeatures: [
        'Skin prep & hydration base',
        'Standard HD camera-ready makeup',
        'Standard party lashes & basic draping',
        '100% authentic luxury vanity'
      ]
    },
    {
      id: 'engagement',
      name: 'Engagement / Haldi Glam',
      time: '2.5 Hours',
      price: '₹8,500',
      badge: 'Pre-Wedding',
      popular: false,
      recommendedFor: 'Haldi, Mehndi, Sangeet & Ring Ceremony',
      topFeatures: [
        'Dewy HD base prep & tear-proof sealing',
        'Soft eye artistry & premium lashes',
        'Textured bridal hair & extensions',
        'Dupatta pinning & jewelry setting'
      ]
    },
    {
      id: 'hd-bridal',
      name: 'Royal HD Bridal Package',
      time: '3.5 Hours',
      price: '₹15,000',
      originalPrice: '₹18,000',
      badge: 'MOST POPULAR',
      popular: true,
      recommendedFor: 'Complete 4K HD Camera-Ready Main Wedding Day',
      topFeatures: [
        '4K Ultra-HD 16-hr sweat-proof base',
        '3D Mink lashes & cut-crease eye artistry',
        'Intricate bridal hair & flower accessories',
        'Royal double dupatta & lehenga draping'
      ]
    },
    {
      id: 'airbrush-bridal',
      name: 'Airbrush Royal Luxury',
      time: '4.0 Hours',
      price: '₹22,000',
      badge: 'LUXURY CHOICE',
      popular: false,
      recommendedFor: 'High-end waterproof 100% Silicone Airbrush glam',
      topFeatures: [
        'Silicone Airbrush spray machine application',
        'Zero-caking featherlight 24-hr waterproof finish',
        'Deluxe 3D mink lashes & bespoke hair styling',
        'Full canopy, jewelry & double dupatta draping'
      ]
    }
  ];

  const bridalFeatures = [
    { name: 'Pre-Makeup Skin Prep & Hydration Mask', tiers: [true, true, true, true] },
    { name: 'Base Formula & Longevity', tiers: ['Standard HD', 'Dewy HD', 'Ultra-HD 16Hr', 'Silicone Airbrush (24Hr)'] },
    { name: 'Sweat-Proof & Tear-Resistant Sealing', tiers: [false, true, true, true] },
    { name: 'Eye Artistry & Eyelashes', tiers: ['Standard Lashes', 'Soft Lashes', '3D Mink Lashes', 'Deluxe 3D Mink Lashes'] },
    { name: 'Bridal Hair Styling & Extensions', tiers: ['Basic Styling', 'Textured Hair', 'Intricate Braid/Bun', 'Deluxe Extension Design'] },
    { name: 'Saree / Lehenga & Dupatta Draping', tiers: ['Basic Draping', 'Dupatta Pinning', 'Full Double Dupatta', 'Full Canopy & Jewelry'] },
    { name: '100% Authentic Luxury Vanity (MAC, NARS)', tiers: [true, true, true, true] },
    { name: 'Silicone Airbrush Spray Gun Tech', tiers: [false, false, false, true] },
    { name: 'Fresh Flower Accessories Setting', tiers: [false, true, true, true] }
  ];

  // Academy Courses Data
  const academyTiers = [
    {
      id: 'level1',
      name: 'Level 1: Basic Makeup',
      duration: '10 - 15 Days',
      price: '₹12,000',
      badge: 'Beginner',
      popular: false,
      recommendedFor: 'Absolute beginners stepping into beauty industry',
      topFeatures: [
        'Skin science, CTM & color theory',
        'Sanitization, brushes & natural base prep',
        'Daily soft glam & basic party looks',
        'Live model hands-on practice'
      ]
    },
    {
      id: 'level2',
      name: 'Level 2: Intermediate HD',
      duration: '15 - 20 Days',
      price: '₹18,000',
      badge: 'HD Specialist',
      popular: false,
      recommendedFor: 'Artists seeking 4K HD & intricate eye artistry',
      topFeatures: [
        '4K HD base blending & contouring',
        '3D cut-crease, smokey & glitter eyes',
        'Bridal hairstyling, crimping & braids',
        'Certification & client handling tips'
      ]
    },
    {
      id: 'level3',
      name: 'Level 3: Advanced Royal',
      duration: '20D - 1 Month',
      price: '₹25,000',
      badge: 'Airbrush Pro',
      popular: false,
      recommendedFor: 'Mastering Airbrush machine tech & royal bridal looks',
      topFeatures: [
        'Silicone airbrush machine mastery',
        'Regional royal looks (North, South, Nikkah)',
        'Double dupatta & heavy lehenga draping',
        'Portfolio photoshoot with studio lighting'
      ]
    },
    {
      id: 'combo',
      name: 'All-in-One Pro Diploma',
      duration: '1 - 3 Months',
      price: '₹35,000',
      originalPrice: '₹55,000',
      badge: 'BEST VALUE (L1+L2+L3)',
      popular: true,
      recommendedFor: 'Complete studio business launch with government-style diploma',
      topFeatures: [
        'Complete L1 + L2 + L3 all modules included',
        'Airbrush machine training + vanity kit guide',
        'Business setup & Instagram marketing mastery',
        'Official Gold Diploma with QR verification'
      ]
    }
  ];

  const academyFeatures = [
    { name: 'Skin Science, CTM & Undertone Identification', tiers: [true, true, true, true] },
    { name: 'Sanitization, Hygiene & Brush Handling', tiers: [true, true, true, true] },
    { name: 'Color Correction & Flawless Base Prep', tiers: [true, true, true, true] },
    { name: 'HD Camera-Ready Base & Face Contouring', tiers: [false, true, true, true] },
    { name: '3D Eye Artistry (Smokey, Cut-Crease, Glitter)', tiers: [false, true, true, true] },
    { name: 'Bridal Hairstyling, Crimping & Braid Design', tiers: [false, true, true, true] },
    { name: 'Silicone Airbrush Spray Machine Handling', tiers: [false, false, true, true] },
    { name: 'Royal North/South Indian & Nikkah Looks', tiers: [false, false, true, true] },
    { name: 'Saree, Lehenga & Double Dupatta Draping', tiers: [false, false, true, true] },
    { name: '100% Practical on Live Models', tiers: [true, true, true, true] },
    { name: 'Portfolio Shoot with Model & Ring Light', tiers: [false, false, true, true] },
    { name: 'Studio Business & Instagram Growth Mastery', tiers: [false, false, 'Basic', 'Full Mastery'] },
    { name: 'Official Studio Certificate with QR Verification', tiers: ['Basic', 'Intermediate', 'Advanced', 'Official Diploma'] }
  ];

  const currentTiers = activeTab === 'bridal' ? bridalTiers : academyTiers;
  const currentFeatures = activeTab === 'bridal' ? bridalFeatures : academyFeatures;

  return (
    <section id="comparison" className="py-12 sm:py-16 bg-neutral-950 text-neutral-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Transparent Side-by-Side Comparison</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-amber-100 tracking-tight">
              Compare Tiers & Choose Your Package
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-2xl mx-auto">
              Compare inclusions, duration, and price points to pick the ideal package for your special day or career goals.
            </p>
          </div>
        </ScrollReveal>

        {/* Tab & View Mode Controls Bar */}
        <ScrollReveal direction="up" delay={0.15}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            
            {/* Tab Toggle: Bridal vs Academy */}
            <div className="inline-flex p-1 rounded-2xl bg-neutral-900 border border-amber-500/30 shadow-lg">
              <button
                onClick={() => {
                  playClickSound();
                  setActiveTab('bridal');
                }}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'bridal'
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 shadow-md scale-105'
                    : 'text-neutral-400 hover:text-amber-300'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Bridal Packages</span>
              </button>

              <button
                onClick={() => {
                  playClickSound();
                  setActiveTab('academy');
                }}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'academy'
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 shadow-md scale-105'
                    : 'text-neutral-400 hover:text-amber-300'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Academy Courses</span>
              </button>
            </div>

            {/* Layout Mode Toggle: Cards vs Side-by-Side Table */}
            <div className="inline-flex p-1 rounded-2xl bg-neutral-900/80 border border-neutral-800 text-xs">
              <button
                onClick={() => {
                  playClickSound();
                  setViewMode('cards');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-all ${
                  viewMode === 'cards'
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40 font-bold'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
                title="Card Deck View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards View</span>
              </button>
              
              <button
                onClick={() => {
                  playClickSound();
                  setViewMode('table');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-all ${
                  viewMode === 'table'
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40 font-bold'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
                title="Full Matrix Table View"
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>Full Matrix Table</span>
              </button>
            </div>

          </div>
        </ScrollReveal>

        {/* =========================================================
            VIEW MODE 1: MODERN INTERACTIVE CARDS GRID (DEFAULT)
           ========================================================= */}
        {viewMode === 'cards' && (
          <ScrollReveal direction="up" delay={0.2}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {currentTiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-3xl p-5 transition-all duration-300 border ${
                    tier.popular
                      ? 'bg-gradient-to-b from-amber-950/40 via-neutral-900 to-neutral-900 border-amber-400/60 shadow-[0_0_25px_rgba(251,191,36,0.15)] ring-1 ring-amber-400/40 scale-[1.02] sm:-translate-y-1'
                      : 'bg-neutral-900/90 border-neutral-800 hover:border-amber-500/40 hover:bg-neutral-900 shadow-lg'
                  }`}
                >
                  {/* Most Popular Highlight Ribbon */}
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-extrabold text-[10px] uppercase tracking-wider rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
                      <Zap className="w-3 h-3 fill-current" />
                      <span>{tier.badge}</span>
                    </div>
                  )}

                  {/* Card Header */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-neutral-950 text-amber-300 border border-amber-500/30 text-[10px] font-semibold">
                        {'time' in tier ? `⏱ ${tier.time}` : `📅 ${tier.duration}`}
                      </span>
                      {!tier.popular && (
                        <span className="text-[10px] font-semibold text-neutral-400">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-base font-serif font-bold text-amber-100 leading-snug">
                        {tier.name}
                      </h3>
                      <p className="text-[11px] text-neutral-400 font-light mt-1 line-clamp-2">
                        {tier.recommendedFor}
                      </p>
                    </div>

                    {/* Price Block */}
                    <div className="py-2 border-y border-neutral-800/80 flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-amber-300 font-sans tracking-tight">
                        {tier.price}
                      </span>
                      {tier.originalPrice && (
                        <span className="text-xs text-neutral-500 line-through">
                          {tier.originalPrice}
                        </span>
                      )}
                    </div>

                    {/* Top Inclusions Checklist */}
                    <div className="space-y-2 pt-1">
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                        Included Key Highlights:
                      </span>
                      <ul className="space-y-1.5 text-xs text-neutral-300">
                        {tier.topFeatures.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2 text-[11px] leading-tight">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-5 pt-3 border-t border-neutral-800/80">
                    <button
                      onClick={() => {
                        playClickSound();
                        onOpenBooking(tier.name);
                      }}
                      className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs transition-all shadow-md flex items-center justify-center gap-1.5 ${
                        tier.popular
                          ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 hover:brightness-110 shadow-amber-500/20'
                          : 'bg-neutral-950 border border-amber-500/40 text-amber-300 hover:bg-neutral-800 hover:text-amber-200'
                      }`}
                    >
                      <span>{activeTab === 'bridal' ? 'Book Look' : 'Enroll in Batch'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* =========================================================
            VIEW MODE 2: FULL SIDE-BY-SIDE MATRIX TABLE
           ========================================================= */}
        {viewMode === 'table' && (
          <ScrollReveal direction="up" delay={0.2}>
            <div className="rounded-3xl bg-neutral-900 border border-amber-500/30 overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  
                  {/* Table Header */}
                  <thead>
                    <tr className="bg-neutral-950/90 border-b border-amber-500/30">
                      <th className="p-4 sm:p-5 w-1/4 align-top">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                            {activeTab === 'bridal' ? 'Inclusions Matrix' : 'Syllabus Matrix'}
                          </span>
                          <h3 className="text-base font-serif font-bold text-amber-100">
                            {activeTab === 'bridal' ? 'Bridal Features' : 'Course Modules'}
                          </h3>
                        </div>
                      </th>

                      {currentTiers.map((tier) => (
                        <th 
                          key={tier.id}
                          className={`p-4 sm:p-5 w-1/5 text-center align-top relative ${
                            tier.popular ? 'bg-amber-500/10 border-x border-amber-500/40' : ''
                          }`}
                        >
                          {tier.popular && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 font-extrabold text-[9px] uppercase tracking-wider rounded-b-md shadow-sm whitespace-nowrap">
                              ⭐ {tier.badge}
                            </div>
                          )}

                          <div className={`space-y-1.5 ${tier.popular ? 'pt-2.5' : ''}`}>
                            <span className="inline-block px-2 py-0.5 rounded-full bg-neutral-950 text-amber-300 border border-amber-500/30 text-[9px] font-semibold">
                              {'time' in tier ? `⏱ ${tier.time}` : `📅 ${tier.duration}`}
                            </span>
                            <h4 className="text-xs sm:text-sm font-serif font-bold text-amber-100 leading-snug">
                              {tier.name}
                            </h4>
                            <div className="text-lg font-bold text-amber-300">{tier.price}</div>
                            
                            <button
                              onClick={() => {
                                playClickSound();
                                onOpenBooking(tier.name);
                              }}
                              className={`w-full py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all shadow-sm ${
                                tier.popular
                                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 hover:brightness-110'
                                  : 'bg-neutral-950 border border-amber-500/40 text-amber-300 hover:bg-neutral-800'
                              }`}
                            >
                              {activeTab === 'bridal' ? 'Book' : 'Join'}
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {/* Table Feature Rows */}
                  <tbody className="divide-y divide-neutral-800/70 text-xs text-neutral-300">
                    {currentFeatures.map((feat, idx) => (
                      <tr 
                        key={idx}
                        className={idx % 2 === 0 ? 'bg-neutral-900/40 hover:bg-neutral-800/40' : 'bg-neutral-950/40 hover:bg-neutral-800/40'}
                      >
                        <td className="p-3.5 sm:p-4 font-medium text-amber-100 text-[11px] sm:text-xs">
                          {feat.name}
                        </td>

                        {feat.tiers.map((val, tIdx) => {
                          const isPopularCol = currentTiers[tIdx].popular;
                          return (
                            <td 
                              key={tIdx} 
                              className={`p-3.5 sm:p-4 text-center font-medium ${
                                isPopularCol ? 'bg-amber-500/5 border-x border-amber-500/20' : ''
                              }`}
                            >
                              {val === true ? (
                                <div className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                                  <Check className="w-3 h-3" />
                                </div>
                              ) : val === false ? (
                                <div className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-neutral-800/80 text-neutral-600">
                                  <X className="w-3 h-3" />
                                </div>
                              ) : (
                                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-bold">
                                  {val}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>

                  {/* Table Footer */}
                  <tfoot>
                    <tr className="bg-neutral-950 border-t border-amber-500/30">
                      <td className="p-3.5 sm:p-4 font-bold text-xs text-neutral-400">
                        {activeTab === 'bridal' ? 'Reserve your wedding date slot:' : 'Reserve batch seat:'}
                      </td>
                      {currentTiers.map((tier) => (
                        <td key={tier.id} className="p-3.5 sm:p-4 text-center">
                          <button
                            onClick={() => {
                              playClickSound();
                              onOpenBooking(tier.name);
                            }}
                            className="w-full py-2 px-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 font-bold text-xs hover:brightness-110 transition-all shadow-md"
                          >
                            {activeTab === 'bridal' ? 'Reserve' : 'Enroll'}
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tfoot>

                </table>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Bottom AI Consultation Helper Box */}
        <div className="mt-6 p-4 rounded-2xl bg-neutral-900/90 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-300">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-amber-100 block text-xs sm:text-sm">Confused which package or course suits you best?</span>
              <span className="text-neutral-400 font-light text-[11px]">Ask Deepika AI Assistant for a personalized budget & bridal schedule recommendation.</span>
            </div>
          </div>

          <button
            onClick={() => {
              playClickSound();
              onOpenAIChat(activeTab === 'bridal' ? 'Which bridal makeup package is best for my wedding?' : 'Which makeup academy course should I enroll in?');
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 font-bold text-xs shadow-md hover:brightness-110 transition-all shrink-0 flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>Ask Deepika AI</span>
          </button>
        </div>

      </div>
    </section>
  );
};
