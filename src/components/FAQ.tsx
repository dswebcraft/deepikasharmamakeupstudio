import React, { useState } from 'react';
import { 
  ChevronDown, 
  HelpCircle, 
  Search, 
  Sparkles, 
  MessageCircle, 
  ShieldCheck, 
  Award, 
  Clock, 
  BookOpen, 
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { BUSINESS_WHATSAPP } from '../config/businessData';
import { playClickSound } from '../utils/soundEffects';

export interface FAQItem {
  id: string;
  category: 'Bridal Packages' | 'Cancellation & Policies' | 'Academy & Certification' | 'General';
  question: string;
  answer: string;
  highlightBadges?: string[];
}

export const FAQ_DATA: FAQItem[] = [
  // Bridal Packages
  {
    id: 'b1',
    category: 'Bridal Packages',
    question: 'What is the main difference between HD Bridal Makeup and Airbrush Bridal Makeup?',
    answer: 'HD (High Definition) Bridal Makeup uses specialized light-reflecting micro-pigments applied manually with premium soft brushes and beauty blenders to create a flawless, natural skin finish that looks smooth up close and under 4K camera lenses. Airbrush Bridal Makeup uses a compressed air-gun machine to spray a fine silicone-based mist over skin, creating a water-resistant, transfer-proof layer that stays fresh for 18+ hours—ideal for summer weddings or high-humidity venues.',
    highlightBadges: ['4K Camera Ready', '18+ Hr Longevity', 'Sweat-Proof']
  },
  {
    id: 'b2',
    category: 'Bridal Packages',
    question: 'Do you offer bridal trial makeup before locking the wedding date?',
    answer: 'Yes! We offer pre-bridal trial consultation sessions at our studio. During the trial, Master Artist Deepika Sharma analyzes your skin type, undertone, bridal lehenga color palette, and jewellery to design a customized sample eye look and face texture match. The trial fee is 100% adjusted into your final bridal booking amount once confirmed.',
    highlightBadges: ['100% Fee Adjustment', 'Custom Eye Look Trial']
  },
  {
    id: 'b3',
    category: 'Bridal Packages',
    question: 'Do you travel to outstation venues, hotels, or destination wedding locations?',
    answer: 'Yes, Deepika Sharma and her senior bridal team travel across Barabanki, Lucknow, Ayodhya, Kanpur, and all major destination wedding venues in North India. Outstation bridal bookings include complete portable studio lighting, hair styling tools, and luxury product vanity kits. Travel and stay arrangements are discussed and fixed at booking time.',
    highlightBadges: ['Barabanki & Outstation', 'Portable Studio Setup']
  },
  {
    id: 'b4',
    category: 'Bridal Packages',
    question: 'What international luxury cosmetics brands are used in bridal vanity kits?',
    answer: 'We exclusively use 100% original, dermatologically tested international luxury brands including Charlotte Tilbury, MAC Cosmetics, NARS, Huda Beauty, Dior Beauty, Anastasia Beverly Hills, Laura Mercier, and Kryolan Professional. We never compromise on product hygiene, and all brushes/sponges are UV sterilized before every client.',
    highlightBadges: ['100% Original Brands', 'UV Sterilized Tools']
  },
  {
    id: 'b5',
    category: 'Bridal Packages',
    question: 'Are hair styling, saree/lehenga draping, and flower accessories included in the bridal package?',
    answer: 'Yes! All complete bridal packages (HD, Airbrush, and Reception Royal) include complete hair styling (extensions, padding, buns, braided florals), professional heavy lehenga/saree dupatta draping, false mink lashes, contact lenses application, and body shimmer highlight at no hidden cost.',
    highlightBadges: ['Dupatta Draping Included', 'Lashes & Lenses Included']
  },

  // Cancellation & Policies
  {
    id: 'c1',
    category: 'Cancellation & Policies',
    question: 'What is the advance payment requirement to book a bridal or party slot?',
    answer: 'To secure your preferred date and time slot, a 30% advance deposit is required. Since we strictly limit the number of bridal bookings per day to ensure dedicated 1-on-1 perfection by Master Artist Deepika Sharma, slots are reserved on a first-come, first-served basis once advance payment is received with receipt.',
    highlightBadges: ['30% Slot Lock Deposit', 'Receipt Provided']
  },
  {
    id: 'c2',
    category: 'Cancellation & Policies',
    question: 'What is your date-rescheduling or cancellation refund policy?',
    answer: 'We understand wedding dates or muhurats can sometimes change due to unforeseen circumstances. If informed at least 15 days prior to the event date, your advance payment can be transferred 100% to any new available date within 6 months. For cancellations made 15+ days prior, 80% of the advance is refundable. Cancellations within 7 days of the event are non-refundable due to blocked calendar slots.',
    highlightBadges: ['Flexible Date Transfer', '15-Day Cushion']
  },
  {
    id: 'c3',
    category: 'Cancellation & Policies',
    question: 'How early should I arrive at the studio on my event day?',
    answer: 'We recommend arriving 15 minutes before your scheduled appointment time. Complete HD Bridal makeovers take approximately 2.5 to 3 hours including hair styling, draping, and final photography checks. Arriving on time ensures a relaxed, stress-free experience before your venue entry.',
    highlightBadges: ['2.5 - 3 Hr Session Time', 'Punctuality First']
  },
  {
    id: 'c4',
    category: 'Cancellation & Policies',
    question: 'Can I book group party makeovers for relatives and bridesmaids together?',
    answer: 'Absolutedly! We offer discounted Family & Bridesmaid Party Makeup Combos when booked alongside the bride. Our senior team of trained artists handles party looks simultaneously so everyone gets ready together without delay.',
    highlightBadges: ['Bridesmaid Group Savings', 'Parallel Artist Styling']
  },

  // Academy & Certification
  {
    id: 'a1',
    category: 'Academy & Certification',
    question: 'What certificates will I earn upon graduating from Deepika Makeup Academy?',
    answer: 'Graduates receive an ISO 9001:2015 Certified Professional Master Makeup & Hair Diploma, recognized across India and valid for freelance work, salon employment, or launching your own beauty startup. High performers also receive an NSDC-aligned Skill Certificate and a letter of recommendation from Deepika Sharma.',
    highlightBadges: ['ISO 9001:2015 Certified', 'NSDC Aligned Diploma']
  },
  {
    id: 'a2',
    category: 'Academy & Certification',
    question: 'Are practical makeup product kits and live practice models provided during the course?',
    answer: 'Yes! Every student gets access to full practice makeup product kits during classroom hours. We also arrange real live models for daily hands-on practice, portfolio photoshoot sessions, and final exam practical assessments.',
    highlightBadges: ['Practice Kit Included', 'Live Models Provided']
  },
  {
    id: 'a3',
    category: 'Academy & Certification',
    question: 'Do you offer job placement, client lead sharing, or studio internship assistance?',
    answer: 'Yes! Top diploma graduates are invited to join Deepika Sharma’s senior bridal assistant team for real wedding venue projects. We also teach client acquisition strategies, Instagram reel growth techniques, price quoting, and share client leads in Barabanki & Lucknow.',
    highlightBadges: ['Bridal Assistant Internship', 'Client Lead Support']
  },

  // General
  {
    id: 'g1',
    category: 'General',
    question: 'Where is Deepika Sharma Makeup Studio located in Barabanki?',
    answer: 'Our main flagship studio is located at Main Market Road, Near City Clock Tower, Barabanki, Uttar Pradesh - 225001. We feature air-conditioned private bridal suites, ring lighting stations, and dedicated photography corners.',
    highlightBadges: ['Private Bridal Suite', 'Clock Tower Landmark']
  },
  {
    id: 'g2',
    category: 'General',
    question: 'What payment methods do you accept at the studio?',
    answer: 'We accept all major payment modes including UPI (Google Pay, PhonePe, Paytm), Credit & Debit Cards, Net Banking, and Cash. Official GST invoice receipts are provided for all bookings.',
    highlightBadges: ['UPI / Cards / Cash', 'GST Receipt Provided']
  }
];

interface FAQProps {
  onOpenBooking?: (serviceName?: string) => void;
  onOpenAIChat?: (initialQuery?: string) => void;
}

export const FAQ: React.FC<FAQProps> = ({ onOpenBooking, onOpenAIChat }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedIds, setExpandedIds] = useState<string[]>(['b1', 'c1', 'a1']); // Default expanded highlights

  const categories = ['All', 'Bridal Packages', 'Cancellation & Policies', 'Academy & Certification', 'General'];

  const toggleItem = (id: string) => {
    playClickSound();
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    playClickSound();
    setExpandedIds(FAQ_DATA.map((f) => f.id));
  };

  const collapseAll = () => {
    playClickSound();
    setExpandedIds([]);
  };

  // Filter logic
  const filteredFAQs = FAQ_DATA.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="faq" className="py-20 sm:py-28 bg-neutral-950 text-neutral-100 relative overflow-hidden">
      
      {/* Background Subtle Gold Accents */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Client Clarity & Studio Policies</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-amber-100">
              Frequently Asked <span className="text-amber-400 italic">Questions</span>
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 font-light max-w-2xl mx-auto">
              Everything you need to know about our luxury bridal makeup packages, advance booking rules, cancellation refunds, and certified academy courses.
            </p>
          </div>
        </ScrollReveal>

        {/* Search Bar & Category Filter Bar */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="space-y-4">
            
            {/* Search Input Box */}
            <div className="relative max-w-xl mx-auto">
              <Search className="w-5 h-5 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search questions (e.g. trial, refund, certificate, airbrush)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-neutral-900/90 border border-amber-500/30 text-neutral-100 placeholder-neutral-500 text-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20 shadow-lg transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-amber-300"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    playClickSound();
                    setSelectedCategory(cat);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border shadow-sm ${
                    selectedCategory === cat
                      ? 'bg-amber-400 text-neutral-950 border-amber-300 font-bold scale-105 shadow-amber-500/20'
                      : 'bg-neutral-900/80 border-neutral-800 text-neutral-300 hover:border-amber-500/40 hover:text-amber-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Expand / Collapse All Controls */}
            <div className="flex items-center justify-between text-xs text-neutral-400 px-2 pt-1 border-t border-neutral-800/80">
              <span>Showing <strong>{filteredFAQs.length}</strong> answers</span>
              <div className="flex items-center gap-3 font-medium">
                <button
                  onClick={expandAll}
                  className="hover:text-amber-400 transition-colors"
                >
                  Expand All
                </button>
                <span>•</span>
                <button
                  onClick={collapseAll}
                  className="hover:text-amber-400 transition-colors"
                >
                  Collapse All
                </button>
              </div>
            </div>

          </div>
        </ScrollReveal>

        {/* Accordion List Container */}
        <div className="space-y-3">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => {
              const isOpen = expandedIds.includes(faq.id);

              return (
                <ScrollReveal key={faq.id} direction="up" delay={0.05 * (index % 6)}>
                  <div
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'bg-neutral-900/95 border-amber-500/50 shadow-xl shadow-amber-950/20'
                        : 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/80'
                    }`}
                  >
                    
                    {/* Accordion Question Header Toggle */}
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 select-none focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <div className="space-y-1.5 pr-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-extrabold tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                            {faq.category}
                          </span>

                          {faq.highlightBadges?.map((badge) => (
                            <span
                              key={badge}
                              className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full"
                            >
                              <CheckCircle2 className="w-2.5 h-2.5" />
                              {badge}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-base sm:text-lg font-serif font-bold text-amber-100 leading-snug">
                          {faq.question}
                        </h3>
                      </div>

                      <div
                        className={`p-2 rounded-full shrink-0 transition-transform duration-300 border ${
                          isOpen
                            ? 'bg-amber-400 text-neutral-950 border-amber-300 rotate-180'
                            : 'bg-neutral-950 text-neutral-400 border-neutral-800 group-hover:text-amber-300'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {/* Accordion Answer Content */}
                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-neutral-300 leading-relaxed font-light border-t border-neutral-800/80 pt-4 animate-in fade-in duration-200">
                        <p className="whitespace-pre-line">{faq.answer}</p>

                        {/* Mobile Badges */}
                        {faq.highlightBadges && faq.highlightBadges.length > 0 && (
                          <div className="flex sm:hidden flex-wrap gap-1.5 pt-3">
                            {faq.highlightBadges.map((badge) => (
                              <span
                                key={badge}
                                className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full"
                              >
                                <CheckCircle2 className="w-2.5 h-2.5" />
                                {badge}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                  </div>
                </ScrollReveal>
              );
            })
          ) : (
            <div className="text-center py-12 p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 space-y-3">
              <HelpCircle className="w-10 h-10 text-neutral-600 mx-auto" />
              <div className="text-amber-200 font-bold text-sm">No matching questions found</div>
              <p className="text-xs text-neutral-400 max-w-md mx-auto">
                Try searching for a different keyword or ask our AI assistant for instant answers.
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 rounded-xl bg-amber-400 text-neutral-950 text-xs font-bold"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

        {/* Still Have Questions CTA Banner */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/80 via-neutral-900 to-amber-950/80 border border-amber-500/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="space-y-1.5 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-400 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant 24/7 Consultation</span>
              </div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-amber-100">
                Have a specific question about your event date or skin type?
              </h3>
              <p className="text-xs text-neutral-300 font-light">
                Ask Deepika AI for immediate personalized recommendations or chat directly with Master Artist Deepika Sharma on WhatsApp.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
              {onOpenAIChat && (
                <button
                  onClick={() => onOpenAIChat('Hi Deepika AI! I have a question about bridal packages and booking policies.')}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-neutral-950 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all shadow-md active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Ask Deepika AI</span>
                </button>
              )}

              <a
                href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent('Hello Deepika Studio, I checked your website FAQ and have a question regarding booking/cancellation/bridal package.')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Studio</span>
              </a>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
