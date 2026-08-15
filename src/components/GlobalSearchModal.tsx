import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  Sparkles, 
  GraduationCap, 
  Image as ImageIcon, 
  HelpCircle, 
  ArrowRight, 
  Calendar, 
  ChevronRight,
  Tag,
  Clock
} from 'lucide-react';
import { SERVICES_DATA, COURSES_DATA, ServiceItem, CourseItem } from '../config/businessData';
import galleryData, { GalleryItem } from '../data/galleryData';
import { FAQ_DATA, FAQItem } from './FAQ';
import { playClickSound } from '../utils/soundEffects';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (serviceOrCourseName?: string) => void;
  onOpenAIChat: (query?: string) => void;
}

export interface SearchResultItem {
  id: string;
  type: 'service' | 'course' | 'gallery' | 'faq';
  title: string;
  subtitle: string;
  badge: string;
  tagColor?: string;
  targetAnchor: string;
  data: ServiceItem | CourseItem | GalleryItem | FAQItem | any;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
  onOpenAIChat
}) => {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'services' | 'courses' | 'gallery' | 'faq'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle Cmd+K or Ctrl+K shortcut to toggle modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          playClickSound();
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  // Search through Services
  const matchingServices: SearchResultItem[] = SERVICES_DATA
    .filter(s => 
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.features.some(f => f.toLowerCase().includes(q))
    )
    .map(s => ({
      id: `service-${s.id}`,
      type: 'service',
      title: s.name,
      subtitle: `${s.category} Service • ${s.price}${s.estimatedDuration ? ` • ${s.estimatedDuration}` : ''}`,
      badge: s.category,
      targetAnchor: '#services',
      data: s
    }));

  // Search through Courses
  const matchingCourses: SearchResultItem[] = COURSES_DATA
    .filter(c => 
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.level.toLowerCase().includes(q) ||
      c.duration.toLowerCase().includes(q) ||
      c.fees.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.highlights.some(h => h.toLowerCase().includes(q)) ||
      c.modules.some(m => m.toLowerCase().includes(q))
    )
    .map(c => ({
      id: `course-${c.id}`,
      type: 'course',
      title: c.title,
      subtitle: `${c.level} • ${c.duration} • Fee: ${c.fees}`,
      badge: c.level,
      targetAnchor: '#academy',
      data: c
    }));

  // Search through Gallery Items
  const matchingGallery: SearchResultItem[] = galleryData
    .filter(g => 
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.alt.toLowerCase().includes(q)
    )
    .map(g => ({
      id: `gallery-${g.id}`,
      type: 'gallery',
      title: g.title,
      subtitle: `Gallery Look Category: ${g.category}`,
      badge: g.category,
      targetAnchor: '#gallery',
      data: g
    }));

  // Search through FAQs
  const matchingFAQs: SearchResultItem[] = FAQ_DATA
    .filter(f => 
      !q ||
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q) ||
      (f.highlightBadges && f.highlightBadges.some(b => b.toLowerCase().includes(q)))
    )
    .map(f => ({
      id: `faq-${f.id}`,
      type: 'faq',
      title: f.question,
      subtitle: `${f.category} • ${f.answer.slice(0, 90)}...`,
      badge: f.category,
      targetAnchor: '#faq',
      data: f
    }));

  // Filter combined results by tab
  let allResults: SearchResultItem[] = [];
  if (activeFilter === 'all' || activeFilter === 'services') allResults.push(...matchingServices);
  if (activeFilter === 'all' || activeFilter === 'courses') allResults.push(...matchingCourses);
  if (activeFilter === 'all' || activeFilter === 'gallery') allResults.push(...matchingGallery);
  if (activeFilter === 'all' || activeFilter === 'faq') allResults.push(...matchingFAQs);

  const totalMatchesCount = matchingServices.length + matchingCourses.length + matchingGallery.length + matchingFAQs.length;

  const handleSelectResult = (result: SearchResultItem, action?: 'book' | 'ai') => {
    playClickSound();
    onClose();

    if (action === 'book') {
      onOpenBooking(result.title);
      return;
    }

    if (action === 'ai') {
      onOpenAIChat(`Muche ${result.title} ke baare me detail bataiye.`);
      return;
    }

    // Default: smooth scroll to anchor
    const element = document.querySelector(result.targetAnchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = result.targetAnchor;
    }
  };

  const popularQuickQueries = [
    'HD Bridal Makeup',
    'Airbrush Bridal',
    'Master Diploma Course',
    'Self Makeup Workshop',
    'Pre-Bridal Trial',
    'Cancellation Refund Policy',
    'Barabanki Studio Address',
    'Gallery Photos'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-12 sm:pt-20 px-4 pb-6 overflow-y-auto animate-in fade-in duration-200">
      
      {/* Search Modal Window */}
      <div 
        className="w-full max-w-2xl rounded-3xl bg-neutral-900 border border-amber-500/40 shadow-2xl overflow-hidden flex flex-col my-auto relative text-neutral-100"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Search Header Input Area */}
        <div className="p-4 sm:p-5 border-b border-amber-500/20 bg-neutral-950/90 relative flex items-center gap-3">
          <Search className="w-5 h-5 text-amber-400 shrink-0" />
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, courses, gallery looks, FAQs..."
            className="w-full bg-transparent text-sm sm:text-base text-neutral-100 placeholder-neutral-500 focus:outline-none"
          />

          {query ? (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-neutral-400 hover:text-amber-300 hover:bg-neutral-800 text-xs font-semibold"
            >
              Clear
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-[10px] font-mono font-bold text-neutral-400">
              <span>ESC</span>
            </kbd>
          )}

          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-amber-300 transition-all border border-neutral-800 shrink-0"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Category Tabs */}
        <div className="px-4 py-2.5 bg-neutral-950/60 border-b border-neutral-800 flex items-center gap-2 overflow-x-auto text-xs shrink-0 no-scrollbar">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              activeFilter === 'all'
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-md'
                : 'text-neutral-400 hover:text-amber-300'
            }`}
          >
            All ({q ? totalMatchesCount : SERVICES_DATA.length + COURSES_DATA.length + galleryData.length + FAQ_DATA.length})
          </button>

          <button
            onClick={() => setActiveFilter('services')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
              activeFilter === 'services'
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-md'
                : 'text-neutral-400 hover:text-amber-300'
            }`}
          >
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>Services ({matchingServices.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('courses')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
              activeFilter === 'courses'
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-md'
                : 'text-neutral-400 hover:text-amber-300'
            }`}
          >
            <GraduationCap className="w-3 h-3 text-amber-500" />
            <span>Academy ({matchingCourses.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('gallery')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
              activeFilter === 'gallery'
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-md'
                : 'text-neutral-400 hover:text-amber-300'
            }`}
          >
            <ImageIcon className="w-3 h-3 text-amber-500" />
            <span>Gallery ({matchingGallery.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('faq')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
              activeFilter === 'faq'
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-md'
                : 'text-neutral-400 hover:text-amber-300'
            }`}
          >
            <HelpCircle className="w-3 h-3 text-amber-500" />
            <span>FAQ ({matchingFAQs.length})</span>
          </button>
        </div>

        {/* Results Container */}
        <div className="p-4 sm:p-5 max-h-[60vh] overflow-y-auto space-y-3">
          
          {/* Quick Popular Tags when search query is empty */}
          {!q && (
            <div className="space-y-3 pb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Tag className="w-3.5 h-3.5" />
                <span>Popular Studio Keywords</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {popularQuickQueries.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      playClickSound();
                      setQuery(tag);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 border border-amber-500/30 text-amber-200 text-xs font-medium hover:border-amber-400 transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
                  >
                    <Search className="w-3 h-3 text-amber-400" />
                    <span>{tag}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          {allResults.length > 0 ? (
            <div className="space-y-2.5">
              {allResults.slice(0, 15).map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleSelectResult(item)}
                  className="p-3.5 rounded-2xl bg-neutral-950/80 hover:bg-neutral-950 border border-neutral-800/80 hover:border-amber-500/50 transition-all cursor-pointer group flex items-start justify-between gap-3 shadow-md"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    
                    {/* Icon Badge by Type */}
                    <div className="p-2.5 rounded-xl bg-neutral-900 border border-amber-500/30 text-amber-400 shrink-0 group-hover:bg-amber-400 group-hover:text-neutral-950 transition-all">
                      {item.type === 'service' && <Sparkles className="w-4 h-4" />}
                      {item.type === 'course' && <GraduationCap className="w-4 h-4" />}
                      {item.type === 'gallery' && <ImageIcon className="w-4 h-4" />}
                      {item.type === 'faq' && <HelpCircle className="w-4 h-4" />}
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                          {item.badge}
                        </span>
                        <h4 className="text-sm font-bold text-amber-100 group-hover:text-amber-300 transition-colors truncate">
                          {item.title}
                        </h4>
                      </div>

                      <p className="text-xs text-neutral-400 line-clamp-2 font-light">
                        {item.subtitle}
                      </p>
                    </div>

                  </div>

                  {/* Right Action buttons */}
                  <div className="flex items-center gap-1.5 shrink-0 pt-1" onClick={(e) => e.stopPropagation()}>
                    {(item.type === 'service' || item.type === 'course') && (
                      <button
                        onClick={() => handleSelectResult(item, 'book')}
                        className="px-2.5 py-1 rounded-xl bg-amber-400 text-neutral-950 hover:bg-amber-300 font-bold text-[11px] flex items-center gap-1 transition-all shadow-sm"
                        title="Book slot for this service"
                      >
                        <Calendar className="w-3 h-3" />
                        <span>Book</span>
                      </button>
                    )}

                    <button
                      onClick={() => handleSelectResult(item)}
                      className="p-1.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-amber-500/40 text-neutral-300 hover:text-amber-300 transition-all"
                      title="View section details"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}

              {allResults.length > 15 && (
                <div className="text-center py-2 text-xs text-neutral-400 italic">
                  Showing top 15 results out of {allResults.length} matches. Refine your query for more.
                </div>
              )}
            </div>
          ) : (
            q && (
              <div className="text-center py-10 space-y-3">
                <Search className="w-10 h-10 text-neutral-600 mx-auto" />
                <div className="text-amber-200 font-bold text-sm">
                  No matching services or courses found for "{query}"
                </div>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                  Ask Deepika AI for immediate custom assistance or try searching for keywords like "Bridal", "Airbrush", "Diploma", or "Trial".
                </p>
                <button
                  onClick={() => {
                    playClickSound();
                    onClose();
                    onOpenAIChat(`Hi! Main "${query}" ke baare me poochhna chahti hoon.`);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 font-bold text-xs inline-flex items-center gap-1.5 shadow-md"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask Deepika AI about "{query}"</span>
                </button>
              </div>
            )
          )}

        </div>

        {/* Footer Hint Bar */}
        <div className="p-3 bg-neutral-950 border-t border-neutral-800/80 text-[11px] text-neutral-400 flex items-center justify-between px-5">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Instant search across all studio services, courses, and policies</span>
          </span>
          <button
            onClick={() => {
              playClickSound();
              onClose();
              onOpenAIChat();
            }}
            className="text-amber-300 hover:underline font-semibold"
          >
            Need Help? Chat with AI →
          </button>
        </div>

      </div>

    </div>
  );
};
