import React, { useState } from 'react';
import { Sparkles, ImageIcon } from 'lucide-react';

interface ImageWithSkeletonProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  aspectRatioClass?: string;
  className?: string;
}

export const ImageWithSkeleton: React.FC<ImageWithSkeletonProps> = ({
  src,
  alt,
  className = '',
  aspectRatioClass = '',
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Reset loading and error state when src changes
  React.useEffect(() => {
    setIsLoaded(false);
    setHasError(false);
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-neutral-900 ${aspectRatioClass}`}>
      {/* Shimmer Skeleton Placeholder */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-neutral-900 overflow-hidden flex flex-col items-center justify-center z-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-800/60 to-transparent -translate-x-full animate-shimmer" />
          <ImageIcon className="w-8 h-8 text-neutral-800 animate-pulse" />
          <span className="text-[10px] font-semibold text-neutral-600 mt-2 tracking-wider uppercase animate-pulse">
            Loading Studio Look...
          </span>
        </div>
      )}

      {/* Error Fallback */}
      {hasError && (
        <div className="absolute inset-0 bg-neutral-900 flex flex-col items-center justify-center p-4 text-center z-10 border border-neutral-800">
          <Sparkles className="w-6 h-6 text-amber-500/50 mb-1" />
          <span className="text-[11px] font-medium text-neutral-500">
            {alt || 'Studio Photo'}
          </span>
        </div>
      )}

      {/* Actual Image */}
      <img
        src={src}
        alt={alt}
        onLoad={() => {
          setIsLoaded(true);
          setHasError(false);
        }}
        onError={() => {
          setIsLoaded(true);
          setHasError(true);
        }}
        className={`${className} transition-opacity duration-300 ${
          isLoaded && !hasError ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
};

export const GalleryCardSkeleton: React.FC = () => {
  return (
    <div className="relative rounded-2xl overflow-hidden bg-neutral-900 border border-amber-500/20 aspect-square shadow-lg flex flex-col justify-between p-4">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-800/50 to-transparent -translate-x-full animate-shimmer" />
      <div className="flex justify-between items-start z-10">
        <div className="w-16 h-5 rounded-full bg-neutral-800 animate-pulse" />
        <div className="w-7 h-7 rounded-full bg-neutral-800 animate-pulse" />
      </div>
      <div className="space-y-2 z-10">
        <div className="w-20 h-4 rounded-full bg-neutral-800 animate-pulse" />
        <div className="w-3/4 h-5 rounded-lg bg-neutral-800 animate-pulse" />
      </div>
    </div>
  );
};

export const ServiceCardSkeleton: React.FC = () => {
  return (
    <div className="relative rounded-3xl bg-neutral-900 border border-amber-500/20 overflow-hidden shadow-xl flex flex-col h-full space-y-4">
      {/* Header Skeleton */}
      <div className="relative h-64 sm:h-72 bg-neutral-950 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-800/60 to-transparent -translate-x-full animate-shimmer" />
        <div className="absolute top-4 left-4 w-20 h-5 rounded-full bg-neutral-800 animate-pulse" />
        <div className="absolute top-4 right-4 w-24 h-5 rounded-full bg-neutral-800 animate-pulse" />
        <div className="absolute bottom-4 left-4 w-28 h-7 rounded-lg bg-neutral-800 animate-pulse" />
      </div>

      {/* Body Skeleton */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="w-2/3 h-6 rounded-lg bg-neutral-800 animate-pulse" />
          <div className="w-full h-4 rounded bg-neutral-800 animate-pulse" />
          <div className="w-4/5 h-4 rounded bg-neutral-800 animate-pulse" />
          <div className="space-y-2 pt-2">
            <div className="w-full h-3 rounded bg-neutral-800/60 animate-pulse" />
            <div className="w-11/12 h-3 rounded bg-neutral-800/60 animate-pulse" />
            <div className="w-4/5 h-3 rounded bg-neutral-800/60 animate-pulse" />
          </div>
        </div>

        {/* Buttons Skeleton */}
        <div className="pt-4 flex items-center gap-2">
          <div className="flex-1 h-10 rounded-full bg-neutral-800 animate-pulse" />
          <div className="w-28 h-10 rounded-full bg-neutral-800 animate-pulse" />
        </div>
      </div>
    </div>
  );
};
