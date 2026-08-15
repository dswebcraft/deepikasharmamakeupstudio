import React, { useState, useEffect } from 'react';
import { X, Check, Image as ImageIcon, Sparkles, Filter, HardDrive, ExternalLink, RefreshCw, Upload, Copy, CheckCheck, AlertCircle } from 'lucide-react';
import { GITHUB_STUDIO_IMAGES } from '../config/githubImages';
import { compressImageFile, formatGoogleDriveDirectUrl } from '../utils/imageStorage';

interface ImagePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage: (selectedImageUrl: string) => void;
  title?: string;
  currentImage?: string;
}

export const ImagePickerModal: React.FC<ImagePickerModalProps> = ({
  isOpen,
  onClose,
  onSelectImage,
  title = "Choose Image",
  currentImage = ""
}) => {
  // Only 2 tabs: 'drive' and 'presets'
  const [activeTab, setActiveTab] = useState<'drive' | 'presets'>('drive');
  const [selectedUrl, setSelectedUrl] = useState<string>(currentImage);
  const [driveLink, setDriveLink] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedUrl(currentImage || (GITHUB_STUDIO_IMAGES[0]?.url || ''));
      setStatusMessage(null);
      setDriveLink('');
    }
  }, [isOpen, currentImage]);

  // Handle ESC key to close modal for Edge, Chrome & Firefox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categories = ['All', 'Bridal', 'Party', 'Hair Styling', 'General'];

  const filteredImages = GITHUB_STUDIO_IMAGES.filter(img => {
    const matchesCategory = selectedCategory === 'All' || img.category === selectedCategory;
    const matchesSearch = !searchQuery.trim() || 
      img.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
      img.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      img.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleApply = () => {
    if (selectedUrl) {
      onSelectImage(selectedUrl);
      onClose();
    }
  };

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setStatusMessage({ type: 'error', text: 'Please select a valid image file.' });
      return;
    }
    setIsProcessing(true);
    setStatusMessage(null);
    try {
      const compressedDataUrl = await compressImageFile(file, 1400, 0.88);
      setSelectedUrl(compressedDataUrl);
      setStatusMessage({ type: 'success', text: 'Photo loaded successfully! Click Apply below.' });
    } catch (err) {
      console.error("Compression error:", err);
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setSelectedUrl(reader.result);
          setStatusMessage({ type: 'success', text: 'Photo loaded! Click Apply below.' });
        }
      };
      reader.readAsDataURL(file);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleLoadDriveLink = (input: string) => {
    setDriveLink(input);
    setStatusMessage(null);
    const trimmed = input.trim();
    if (!trimmed) return;

    // Check if it's a Google Drive link or direct URL
    const converted = formatGoogleDriveDirectUrl(trimmed);
    if (converted) {
      setSelectedUrl(converted);
      setStatusMessage({ type: 'success', text: 'Google Drive photo loaded! Click Apply below.' });
    } else if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      setSelectedUrl(trimmed);
      setStatusMessage({ type: 'success', text: 'Image link loaded! Click Apply below.' });
    } else {
      setStatusMessage({ type: 'error', text: 'Invalid link. Please paste a valid Google Drive share link or image URL.' });
    }
  };

  const handleCopyCodeSnippet = () => {
    if (!selectedUrl) return;
    const snippet = `image: "${selectedUrl}",`;
    navigator.clipboard.writeText(snippet);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-150 overflow-hidden"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[86vh] bg-neutral-900 border border-amber-500/40 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden text-neutral-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed Height / shrink-0 */}
        <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-serif font-bold text-amber-100 leading-tight">{title}</h3>
              <p className="text-[11px] sm:text-xs text-neutral-400">Select photo from DSWebcraft Drive or Studio Presets</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Tab Switcher - Exactly 2 clean tabs (shrink-0) */}
        <div className="px-4 sm:px-6 pt-2.5 border-b border-neutral-800 bg-neutral-950/80 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('drive')}
              className={`px-3.5 sm:px-5 py-2 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'drive'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/90 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5 text-amber-400" />
              <span>DSWebcraft Google Drive</span>
            </button>
            <button
              onClick={() => setActiveTab('presets')}
              className={`px-3.5 sm:px-5 py-2 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'presets'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/90 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Studio Presets ({GITHUB_STUDIO_IMAGES.length})</span>
            </button>
          </div>

          {/* Quick Search inside Presets Tab */}
          {activeTab === 'presets' && (
            <div className="pb-1.5 w-full sm:w-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search presets..."
                className="w-full sm:w-44 px-3 py-1 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          )}
        </div>

        {/* Category Filters (Only when on Presets tab) */}
        {activeTab === 'presets' && (
          <div className="px-4 sm:px-6 py-2 bg-neutral-950/40 border-b border-neutral-800/80 flex items-center gap-1.5 overflow-x-auto shrink-0">
            <span className="text-[11px] text-neutral-400 font-medium mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-amber-400" />
              <span>Category:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-amber-400 text-neutral-950 shadow-sm font-bold'
                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Modal Scrollable Body - flex-1 overflow-y-auto min-h-0 */}
        <div className="flex-1 overflow-y-auto min-h-0 p-4 sm:p-5 space-y-4">
          
          {/* TAB 1: DSWebcraft Google Drive & Drag and Drop */}
          {activeTab === 'drive' && (
            <div className="space-y-4">
              
              {/* Google Drive Link Input Box */}
              <div className="p-4 sm:p-5 bg-neutral-950 rounded-2xl border border-amber-500/30 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-amber-200 flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-amber-400" />
                    <span>Paste Google Drive Share Link or Direct URL</span>
                  </h4>
                  <a
                    href="https://drive.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-amber-400 hover:underline font-medium"
                  >
                    <span>Open Google Drive</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={driveLink}
                    onChange={(e) => setDriveLink(e.target.value)}
                    placeholder="Paste link: https://drive.google.com/file/d/.../view"
                    className="flex-1 px-3.5 py-2 sm:py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleLoadDriveLink(driveLink);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => handleLoadDriveLink(driveLink)}
                    className="px-4 py-2 sm:py-2.5 rounded-xl bg-amber-400 text-neutral-950 font-bold text-xs hover:bg-amber-300 transition shadow-md shrink-0 flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Load</span>
                  </button>
                </div>

                <div className="p-2.5 bg-neutral-900/90 rounded-xl border border-neutral-800 text-[11px] text-neutral-300">
                  <p className="font-semibold text-amber-300">💡 Google Drive se photo kaise lagayein:</p>
                  <p className="text-neutral-400 mt-0.5">
                    Drive me photo par Right-Click &gt; Share &gt; <strong>"Anyone with the link"</strong> karein, phir Copy Link karke yahan paste karein.
                  </p>
                </div>
              </div>

              {/* Drag & Drop / File Select Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleFileDrop}
                className={`p-6 border-2 border-dashed rounded-2xl text-center space-y-2 transition-all ${
                  isDragOver
                    ? 'border-amber-400 bg-amber-500/10 scale-[1.01]'
                    : 'border-neutral-700 bg-neutral-950/60 hover:border-amber-500/40'
                }`}
              >
                <div className="p-3 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 inline-block">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-neutral-200">
                    Drag and Drop any photo here from your folder
                  </p>
                  <p className="text-[11px] text-neutral-400">or click to browse from computer / mobile</p>
                </div>

                <label className="inline-block mt-2 px-4 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-600 text-xs font-bold text-amber-300 cursor-pointer transition">
                  <span>Browse File</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Status Message */}
              {statusMessage && (
                <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                  statusMessage.type === 'success' 
                    ? 'bg-emerald-950/70 border border-emerald-500/40 text-emerald-300' 
                    : 'bg-rose-950/70 border border-rose-500/40 text-rose-300'
                }`}>
                  {statusMessage.type === 'success' ? <Check className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              {/* Active Selected Preview */}
              {selectedUrl && (
                <div className="p-3.5 bg-neutral-950 rounded-2xl border border-amber-400/40 flex items-center gap-4">
                  <img
                    src={selectedUrl}
                    alt="Active Selected Preview"
                    className="w-16 h-20 sm:w-20 sm:h-24 object-cover rounded-xl border border-amber-400 shadow-md shrink-0"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop";
                    }}
                  />
                  <div className="flex-1 min-w-0 text-xs space-y-1">
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Selected Photo Ready
                    </span>
                    <p className="text-neutral-400 text-[11px] truncate">{selectedUrl}</p>
                    <p className="text-amber-300 font-medium text-[11px]">Click "Apply Selected Image" button below to save changes.</p>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: Studio Presets (Curated Real Photos) */}
          {activeTab === 'presets' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredImages.map((img, idx) => {
                  const isSelected = selectedUrl === img.url || selectedUrl === img.rawUrl;
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedUrl(img.url);
                        setStatusMessage({ type: 'success', text: `Selected: ${img.label}` });
                      }}
                      className={`group relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-150 flex flex-col bg-neutral-950 ${
                        isSelected
                          ? 'border-amber-400 ring-2 ring-amber-400/40 shadow-lg scale-[1.02]'
                          : 'border-neutral-800 hover:border-neutral-600'
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-full bg-neutral-950 overflow-hidden">
                        <img
                          src={img.rawUrl}
                          alt={img.label}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 opacity-70 group-hover:opacity-90 transition-opacity" />

                        {/* Selected Checkmark Badge */}
                        {isSelected && (
                          <div className="absolute top-2 right-2 p-1 rounded-full bg-amber-400 text-neutral-950 shadow-lg">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        )}

                        {/* Category Badge */}
                        <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-neutral-900/90 text-[9px] font-bold text-amber-300 border border-amber-500/30">
                          {img.category}
                        </span>
                      </div>

                      <div className="p-2 bg-neutral-900 border-t border-neutral-800">
                        <p className="text-[11px] font-semibold text-neutral-100 line-clamp-1" title={img.label}>
                          {img.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredImages.length === 0 && (
                <div className="text-center py-8 text-neutral-400 space-y-2">
                  <p className="text-xs">No preset found matching "{searchQuery}".</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="px-3 py-1 rounded-lg bg-neutral-800 text-amber-300 text-xs font-semibold"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer Actions - ALWAYS 100% VISIBLE & NEVER CUT OFF (shrink-0) */}
        <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-t border-neutral-800 bg-neutral-950 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            {selectedUrl ? (
              <span className="text-xs text-amber-300 font-medium flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Photo Selected</span>
              </span>
            ) : (
              <span className="text-xs text-neutral-400">Select any image</span>
            )}

            {selectedUrl && (
              <button
                type="button"
                onClick={handleCopyCodeSnippet}
                className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-amber-300 text-[11px] transition cursor-pointer"
                title="Copy code URL snippet"
              >
                {isCopied ? <CheckCheck className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{isCopied ? 'Copied' : 'Copy URL'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onClose}
              className="px-3.5 sm:px-4 py-2 rounded-xl bg-neutral-800 text-neutral-300 text-xs font-semibold hover:bg-neutral-700 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={!selectedUrl}
              className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg cursor-pointer flex items-center gap-1.5 ${
                selectedUrl
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 hover:brightness-110'
                  : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>Apply Selected Image</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
