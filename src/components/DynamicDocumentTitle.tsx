import React, { useEffect, useRef } from 'react';

const SECTION_TITLES: Record<string, string> = {
  home: 'Deepika Sharma | Best Professional Makeup Artist in Barabanki',
  about: 'About Master Artist Deepika Sharma | Barabanki Makeup Studio',
  services: 'Bridal & Beauty Services Pricing | Deepika Studio Barabanki',
  comparison: 'Package & Tier Comparison | Deepika Studio Barabanki',
  gallery: 'Real Client Makeover Gallery | Deepika Studio Barabanki',
  academy: 'Professional Makeup Academy Courses | Deepika Studio Barabanki',
  testimonials: '1,500+ Client Reviews & Ratings | Deepika Studio Barabanki',
  faq: 'Frequently Asked Questions & Studio Policies | Deepika Studio Barabanki',
  booking: 'Book Online Makeup Slot | Deepika Studio Barabanki',
  contact: 'Studio Address & Contact | Deepika Studio Barabanki',
};

const AWAY_TITLES = [
  "✨ Don't miss your bridal slot! | Deepika Makeup Studio",
  "💄 Ready for your makeover? | Deepika Studio Barabanki",
  "🌸 Secure your event date now! | Deepika Makeup Studio"
];

export const DynamicDocumentTitle: React.FC = () => {
  const currentTitleRef = useRef<string>(SECTION_TITLES['home']);

  useEffect(() => {
    // 1. Intersection Observer for Scroll Sections
    const sectionIds = Object.keys(SECTION_TITLES);
    const observerCallback: IntersectionObserverCallback = (entries) => {
      // Find the entry with the highest intersection ratio or nearest to top
      const visibleEntries = entries.filter((e) => e.isIntersecting);
      if (visibleEntries.length > 0) {
        // Sort by intersectionRatio descending
        visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topSectionId = visibleEntries[0].target.id;
        if (SECTION_TITLES[topSectionId]) {
          const newTitle = SECTION_TITLES[topSectionId];
          currentTitleRef.current = newTitle;
          if (!document.hidden) {
            document.title = newTitle;
          }
        }
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: [0.15, 0.4, 0.7],
      rootMargin: '-10% 0px -40% 0px',
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // 2. Tab Visibility Listener (When user switches away from browser tab)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Pick a random or standard away title
        const randomAwayTitle = AWAY_TITLES[Math.floor(Math.random() * AWAY_TITLES.length)];
        document.title = randomAwayTitle;
      } else {
        // Restore active section title
        document.title = currentTitleRef.current || SECTION_TITLES['home'];
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return null;
};
