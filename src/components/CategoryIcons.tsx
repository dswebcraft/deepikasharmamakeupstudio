import React from 'react';

interface CategoryIconProps {
  category: string;
  className?: string;
}

export const BridalCrownIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Crown Base & Points */}
    <path d="M3 18h18v2.5A1.5 1.5 0 0 1 19.5 22h-15A1.5 1.5 0 0 1 3 20.5V18z" fill="currentColor" fillOpacity="0.15" />
    <path d="M3 18l1.5-10 4.5 4.5L12 4l3 8.5 4.5-4.5L21 18H3z" />
    {/* Jewels on tips */}
    <circle cx="4.5" cy="8" r="1" fill="currentColor" />
    <circle cx="12" cy="4" r="1.25" fill="currentColor" />
    <circle cx="19.5" cy="8" r="1" fill="currentColor" />
  </svg>
);

export const PartyMirrorIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Oval Hand Mirror */}
    <ellipse cx="12" cy="9" rx="6" ry="7" fill="currentColor" fillOpacity="0.12" />
    {/* Handle */}
    <path d="M12 16v6" />
    <path d="M10 22h4" />
    {/* Mirror Shine Reflex Lines */}
    <path d="M10 6.5c1.5-1.5 3-1 4-.5" strokeWidth="1.2" />
    <path d="M9 10c.8-1 2-1.5 3-1.5" strokeWidth="1.2" />
  </svg>
);

export const MakeupBrushIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Brush Bristles */}
    <path d="M12 2C9 2 7.5 4.5 8 8h8c.5-3.5-1-6-4-6z" fill="currentColor" fillOpacity="0.2" />
    {/* Ferrule band */}
    <rect x="8" y="8" width="8" height="3" rx="0.5" fill="currentColor" fillOpacity="0.4" />
    {/* Handle */}
    <path d="M11 11l-2 10a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1l-2-10" />
    {/* Powder dust / sparkles */}
    <circle cx="18" cy="3" r="0.75" fill="currentColor" />
    <circle cx="6" cy="4" r="0.75" fill="currentColor" />
  </svg>
);

export const PreWeddingRingIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Ring Band */}
    <circle cx="12" cy="14" r="6" fill="currentColor" fillOpacity="0.1" />
    {/* Diamond Setting */}
    <path d="M9.5 8h5l2-3.5L12 2 7.5 4.5 9.5 8z" fill="currentColor" fillOpacity="0.3" />
    {/* Sparkle Glint */}
    <path d="M18 3l1.5 1.5M19.5 3L18 4.5" strokeWidth="1.2" />
  </svg>
);

export const StylingScissorsWandIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Comb / Styling Shears Motif */}
    <path d="M6 3v18" />
    <path d="M6 6h6" />
    <path d="M6 10h6" />
    <path d="M6 14h6" />
    <path d="M6 18h6" />
    {/* Magic Wand / Shears Cross */}
    <path d="M18 4l-4 16" />
    <circle cx="18" cy="4" r="1.5" fill="currentColor" />
  </svg>
);

export const AllCategoryIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z" fill="currentColor" fillOpacity="0.2" />
    <circle cx="19" cy="5" r="1" fill="currentColor" />
    <circle cx="5" cy="19" r="1" fill="currentColor" />
  </svg>
);

export const CategoryIcon: React.FC<CategoryIconProps> = ({ category, className = "w-4 h-4" }) => {
  const norm = category.toLowerCase().trim();

  if (norm.includes('bridal')) {
    return <BridalCrownIcon className={className} />;
  }
  if (norm.includes('party') || norm.includes('glam')) {
    return <PartyMirrorIcon className={className} />;
  }
  if (norm.includes('pre-wedding') || norm.includes('wedding') || norm.includes('engagement')) {
    return <PreWeddingRingIcon className={className} />;
  }
  if (norm.includes('styling') || norm.includes('hair')) {
    return <StylingScissorsWandIcon className={className} />;
  }
  if (norm.includes('academy') || norm.includes('course') || norm.includes('learn')) {
    return <MakeupBrushIcon className={className} />;
  }
  return <AllCategoryIcon className={className} />;
};
