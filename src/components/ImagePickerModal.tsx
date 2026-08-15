import React, { useState, useEffect } from 'react';
import { X, Check, Image as ImageIcon, Upload, Eye, Sparkles, Filter, Link2, HardDrive, ExternalLink, RefreshCw, FolderOpen, AlertCircle, Copy, CheckCheck } from 'lucide-react';
import { GITHUB_STUDIO_IMAGES, GitHubStudioImage } from '../config/githubImages';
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
  title = "Choose Studio Photo",
  currentImage = ""
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedUrl, setSelectedUrl] = useState<string>(currentImage);
  const [customLink, setCustomLink] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'presets' | 'upload' | 'link'>('presets');
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [linkError, setLinkError] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedUrl(currentImage || (GITHUB_STUDIO_IMAGES[0]?.url || ''));
      setLinkError('');
    }
  }, [isOpen, currentImage]);

  // Handle ESC key to close modal for Edge & Chrome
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      try {
        const compressedDataUrl = await compressImageFile(file, 1400, 0.88);
        setSelectedUrl(compressedDataUrl);
      } catch (err) {
        console.error("Compression error:", err);
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setSelectedUrl(reader.result);
          }
        };
        reader.readAsDataURL(file);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleLinkInput = (input: string) => {
    setCustomLink(input);
    setLinkError('');
    if (!input.trim()) return;

    // Check if it's a Google Drive link
    const converted = formatGoogleDriveDirectUrl(input.trim());
    if (converted) {
      setSelectedUrl(converted);
    } else if (input.trim().startsWith('http://') || input.trim().startsWith('https://')) {
      setSelectedUrl(input.trim());
    } else {
      setLinkError('Please enter a valid Image URL or Google Drive link.');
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
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] bg-neutral-900 border border-amber-500/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-neutral-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-amber-100">{title}</h3>
              <p className="text-xs text-neutral-400">Select any studio photo, upload new picture, or paste Google Drive link</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher - Simple 3 options */}
        <div className="px-5 pt-3 border-b border-neutral-800 bg-neutral-950/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('presets')}
              className={`px-4 py-2 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'presets'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/90 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Studio Photos ({GITHUB_STUDIO_IMAGES.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-4 py-2 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'upload'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/90 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Upload className="w-3.5 h-3.5 text-amber-400" />
              <span>Upload from Device</span>
            </button>
            <button
              onClick={() => setActiveTab('link')}
              className={`px-4 py-2 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'link'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/90 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Link2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Google Drive / Web Link</span>
            </button>
          </div>

          {/* Quick Search inside Presets Tab */}
          {activeTab === 'presets' && (
            <div className="pb-2 w-full sm:w-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search photos (e.g. Bridal, Party)..."
                className="w-full sm:w-48 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          )}
        </div>

        {/* Category Filters (when on Presets tab) */}
        {activeTab === 'presets' && (
          <div className="px-5 py-2.5 bg-neutral-950/40 border-b border-neutral-800/80 flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[11px] text-neutral-400 font-medium mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-amber-400" />
              <span>Category:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition shrink-0 cursor-pointer ${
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

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 min-h-[320px] max-h-[55vh]">
          
          {/* TAB 1: Studio Photos Library */}
          {activeTab === 'presets' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-4">
                {filteredImages.map((img, idx) => {
                  const isSelected = selectedUrl === img.url || selectedUrl === img.rawUrl;
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedUrl(img.url)}
                      className={`group relative rounded-2xl overflow-hidden border-2 cursor-pointer transition-all duration-200 flex flex-col bg-neutral-950 ${
                        isSelected
                          ? 'border-amber-400 ring-4 ring-amber-400/30 shadow-xl shadow-amber-500/20 scale-[1.02]'
                          : 'border-neutral-800 hover:border-neutral-600 hover:scale-[1.01]'
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-full bg-neutral-950 overflow-hidden">
                        <img
                          src={img.rawUrl}
                          alt={img.label}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 opacity-70 group-hover:opacity-90 transition-opacity" />

                        {/* Selected Checkmark Badge */}
                        {isSelected && (
                          <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-amber-400 text-neutral-950 shadow-lg animate-in zoom-in-75 duration-150">
                            <Check className="w-4 h-4 stroke-[3]" />
                          </div>
                        )}

                        {/* Category Badge */}
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-neutral-900/90 text-[10px] font-bold text-amber-300 border border-amber-500/30">
                          {img.category}
                        </span>
                      </div>

                      <div className="p-2.5 bg-neutral-900 border-t border-neutral-800 flex flex-col justify-between flex-1">
                        <p className="text-xs font-semibold text-neutral-100 line-clamp-1" title={img.label}>
                          {img.label}
                        </p>
                        <p className="text-[10px] text-neutral-400 truncate mt-0.5" title={img.name}>
                          {img.name}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredImages.length === 0 && (
                <div className="text-center py-12 text-neutral-400 space-y-2">
                  <p className="text-sm">No photos found matching your search.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="px-3 py-1 rounded-lg bg-neutral-800 text-amber-300 text-xs font-semibold hover:bg-neutral-700"
                  >
                    Clear Filter
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Upload from Device */}
          {activeTab === 'upload' && (
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-amber-500/30 rounded-3xl bg-neutral-950/60 text-center space-y-4">
              <div className="p-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <Upload className="w-10 h-10 animate-bounce" />
              </div>
              <div>
                <h4 className="text-base font-bold text-amber-100">Upload Photo from your Computer / Phone</h4>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto mt-1">
                  Choose any client makeover photo from your gallery. It will automatically compress and fit perfectly.
                </p>
              </div>

              <label className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 font-bold text-xs hover:brightness-110 transition cursor-pointer shadow-xl inline-flex items-center gap-2">
                <Upload className="w-4 h-4" />
                <span>Browse & Select Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {isUploading && (
                <div className="flex items-center gap-2 text-xs text-amber-400 animate-pulse pt-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Compressing and preparing photo...</span>
                </div>
              )}

              {selectedUrl && selectedUrl.startsWith('data:') && (
                <div className="pt-4 flex flex-col items-center space-y-2">
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-400" /> Photo Uploaded & Ready to Apply
                  </span>
                  <img
                    src={selectedUrl}
                    alt="Preview"
                    className="w-36 h-48 object-cover rounded-2xl border-2 border-amber-400 shadow-xl"
                  />
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Google Drive & Web URL */}
          {activeTab === 'link' && (
            <div className="space-y-6">
              <div className="p-5 bg-neutral-950 rounded-2xl border border-amber-500/30 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-amber-200 flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-amber-400" />
                    <span>Paste Google Drive Share Link or Direct Web URL</span>
                  </h4>
                  <a
                    href="https://drive.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-amber-400 hover:underline font-medium"
                  >
                    <span>Open Drive</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customLink}
                    onChange={(e) => handleLinkInput(e.target.value)}
                    placeholder="https://drive.google.com/file/d/.../view OR https://..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleLinkInput(customLink)}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 text-neutral-950 font-bold text-xs hover:bg-amber-300 transition shadow-md shrink-0 flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Load</span>
                  </button>
                </div>

                {linkError && (
                  <p className="text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{linkError}</span>
                  </p>
                )}

                {/* Simple Drive Guide */}
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-xs text-neutral-300 space-y-1">
                  <p className="font-bold text-amber-300">💡 Google Drive tips:</p>
                  <p className="text-neutral-400 text-[11px]">
                    Google Drive me image par Right-Click karein &gt; Share &gt; General Access ko <strong>"Anyone with the link can view"</strong> karein, phir Copy Link karke upar paste kar dein.
                  </p>
                </div>
              </div>

              {/* Preview if valid URL loaded */}
              {selectedUrl && !selectedUrl.startsWith('data:') && (
                <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 flex items-center gap-4">
                  <img
                    src={selectedUrl}
                    alt="Loaded URL Preview"
                    className="w-20 h-28 object-cover rounded-xl border border-amber-400 shadow-md"
                    referrerPolicy="no-referrer"
                    onError={() => setLinkError('Could not load image from this URL. Please verify link permissions.')}
                  />
                  <div className="flex-1 text-xs space-y-1">
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Image ready to apply
                    </span>
                    <p className="text-neutral-300 font-mono text-[11px] break-all line-clamp-2">{selectedUrl}</p>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-neutral-800 bg-neutral-950 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {selectedUrl ? (
              <span className="text-xs text-amber-300 font-medium flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                Selected Photo Ready
              </span>
            ) : (
              <span className="text-xs text-neutral-400">Click any photo above to select</span>
            )}

            {/* Quick Code Snippet Copy button for permanent GitHub sync */}
            {selectedUrl && (
              <button
                type="button"
                onClick={handleCopyCodeSnippet}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-amber-300 text-[11px] transition cursor-pointer"
                title="Copy code URL snippet to update galleryData.js directly in GitHub"
              >
                {isCopied ? <CheckCheck className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{isCopied ? 'Code Copied!' : 'Copy Code'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-neutral-800 text-neutral-300 text-xs font-semibold hover:bg-neutral-700 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={!selectedUrl}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all shadow-lg cursor-pointer ${
                selectedUrl
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 hover:brightness-110 hover:scale-[1.02]'
                  : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
              }`}
            >
              Apply Selected Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
