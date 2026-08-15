import React, { useState } from 'react';
import { X, Check, Image as ImageIcon, Upload, Eye, Sparkles, Filter, Link2, HardDrive, ExternalLink, RefreshCw, FolderOpen, AlertCircle } from 'lucide-react';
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
  const [driveInput, setDriveInput] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'drive' | 'repo' | 'upload' | 'url'>('drive');
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [drivePreviewUrl, setDrivePreviewUrl] = useState<string>('');
  const [driveError, setDriveError] = useState<string>('');

  if (!isOpen) return null;

  const categories = ['All', 'Bridal', 'Party', 'Hair Styling', 'General'];

  const filteredImages = selectedCategory === 'All'
    ? GITHUB_STUDIO_IMAGES
    : GITHUB_STUDIO_IMAGES.filter(img => img.category === selectedCategory);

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

  const handleDriveUrlConvert = (input: string) => {
    setDriveInput(input);
    setDriveError('');
    if (!input.trim()) {
      setDrivePreviewUrl('');
      return;
    }

    const converted = formatGoogleDriveDirectUrl(input.trim());
    if (converted) {
      setDrivePreviewUrl(converted);
      setSelectedUrl(converted);
    } else {
      setDriveError('Please enter a valid Google Drive link or File ID');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-neutral-900 border border-amber-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-neutral-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-amber-100">{title}</h3>
              <p className="text-xs text-neutral-400">Select directly from DSWebcraft Drive, Studio Gallery, or upload from device</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-5 pt-3 flex flex-wrap items-center justify-between border-b border-neutral-800/80 bg-neutral-950/40 gap-2">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            <button
              onClick={() => setActiveTab('drive')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition flex items-center gap-1.5 ${
                activeTab === 'drive'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/80 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5 text-amber-400" />
              <span>📁 DSWebcraft Drive</span>
            </button>
            <button
              onClick={() => setActiveTab('repo')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition flex items-center gap-1.5 ${
                activeTab === 'repo'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/80 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <span>🖼️ Studio Presets ({GITHUB_STUDIO_IMAGES.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition flex items-center gap-1.5 ${
                activeTab === 'upload'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/80 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Upload className="w-3.5 h-3.5 text-amber-400" />
              <span>Upload Device</span>
            </button>
            <button
              onClick={() => setActiveTab('url')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition flex items-center gap-1.5 ${
                activeTab === 'url'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/80 shadow-inner'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Link2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Web Link</span>
            </button>
          </div>

          {activeTab === 'repo' && (
            <div className="flex gap-1 pb-2 overflow-x-auto max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-amber-400 text-neutral-950 font-bold'
                      : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 min-h-[340px] max-h-[58vh]">
          {/* TAB 1: DSWebcraft Google Drive Option */}
          {activeTab === 'drive' && (
            <div className="space-y-6">
              {/* Drive Link Input Box */}
              <div className="p-4 sm:p-5 bg-neutral-950/90 rounded-2xl border border-amber-500/30 space-y-3 shadow-lg">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-amber-200 flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-amber-400" />
                    <span>Paste Google Drive Image Link or File ID</span>
                  </h4>
                  <a
                    href="https://drive.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 underline font-medium"
                  >
                    <span>Open Google Drive</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <p className="text-xs text-neutral-400">
                  Google Drive ka koi bhi share link yahan paste karein (e.g. <code className="text-amber-300 bg-neutral-900 px-1 py-0.5 rounded text-[11px]">https://drive.google.com/file/d/.../view</code>). Ye automatically direct photo me convert ho jayega.
                </p>

                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={driveInput}
                      onChange={(e) => handleDriveUrlConvert(e.target.value)}
                      placeholder="Paste Google Drive share link here..."
                      className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDriveUrlConvert(driveInput)}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 text-neutral-950 font-bold text-xs hover:bg-amber-300 transition shadow-md shrink-0 flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Load Image</span>
                  </button>
                </div>

                {driveError && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{driveError}</span>
                  </div>
                )}

                {/* Step by step simple instruction */}
                <div className="p-3 bg-neutral-900/90 rounded-xl border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                  <p className="font-semibold text-amber-300">💡 Google Drive se photo kaise lagayein:</p>
                  <ol className="list-decimal list-inside text-neutral-400 space-y-0.5 pl-1">
                    <li>Google Drive me photo par Right-Click karke <strong className="text-neutral-200">Share</strong> par click karein.</li>
                    <li>General access ko <strong className="text-amber-200">"Anyone with the link can view"</strong> set karein.</li>
                    <li><strong className="text-neutral-200">"Copy link"</strong> karke upar wale box me paste kar dein!</li>
                  </ol>
                </div>
              </div>

              {/* Instant Drive Preview if Loaded */}
              {drivePreviewUrl && (
                <div className="p-4 bg-neutral-950/80 rounded-2xl border border-emerald-500/40 flex flex-col sm:flex-row items-center gap-4">
                  <div className="relative w-24 h-28 shrink-0 bg-neutral-900 rounded-xl overflow-hidden border border-emerald-400 shadow-md">
                    <img
                      src={drivePreviewUrl}
                      alt="Drive Preview"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={() => setDriveError('Unable to load photo from this Drive link. Make sure access is set to "Anyone with the link".')}
                    />
                  </div>
                  <div className="flex-1 text-xs space-y-1 text-center sm:text-left">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold">
                      <Check className="w-3 h-3" /> Drive Image Loaded & Ready
                    </span>
                    <p className="text-neutral-300 font-medium truncate max-w-md">{drivePreviewUrl}</p>
                    <p className="text-neutral-500 text-[11px]">Click "Apply Selected Image" below to set it instantly on your site.</p>
                  </div>
                </div>
              )}

              {/* Quick Select Presets from DSWebcraft Drive Collection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>DSWebcraft Curated Studio Drive Presets</span>
                  </h4>
                  <span className="text-[11px] text-neutral-400">Click any photo to select</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {GITHUB_STUDIO_IMAGES.slice(0, 8).map((img, idx) => {
                    const isSelected = selectedUrl === img.url || selectedUrl === img.rawUrl;
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          setSelectedUrl(img.url);
                          setDrivePreviewUrl(img.url);
                          setDriveInput(img.url);
                        }}
                        className={`group relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-200 flex flex-col bg-neutral-950 ${
                          isSelected
                            ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-lg shadow-amber-500/20 scale-[1.02]'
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
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-60 group-hover:opacity-80 transition-opacity" />

                          {isSelected && (
                            <div className="absolute top-2 right-2 p-1.5 rounded-full bg-amber-400 text-neutral-950 shadow-md">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                          )}

                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-neutral-900/90 text-[10px] font-semibold text-amber-300 border border-amber-500/30">
                            {img.category}
                          </span>
                        </div>

                        <div className="p-2 bg-neutral-900 border-t border-neutral-800">
                          <p className="text-[11px] font-semibold text-neutral-200 truncate" title={img.label}>
                            {img.label}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Studio Presets Full Grid */}
          {activeTab === 'repo' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredImages.map((img, idx) => {
                const isSelected = selectedUrl === img.url || selectedUrl === img.rawUrl;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedUrl(img.url)}
                    className={`group relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-200 flex flex-col bg-neutral-950 ${
                      isSelected
                        ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-lg shadow-amber-500/20 scale-[1.02]'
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-60 group-hover:opacity-80 transition-opacity" />

                      {/* Selected check badge */}
                      {isSelected && (
                        <div className="absolute top-2 right-2 p-1.5 rounded-full bg-amber-400 text-neutral-950 shadow-md">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      )}

                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-neutral-900/90 text-[10px] font-semibold text-amber-300 border border-amber-500/30">
                        {img.category}
                      </span>
                    </div>

                    <div className="p-2.5 bg-neutral-900 border-t border-neutral-800 flex flex-col justify-between flex-1">
                      <p className="text-xs font-semibold text-neutral-200 truncate" title={img.label}>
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
          )}

          {/* TAB 3: Upload from Device */}
          {activeTab === 'upload' && (
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-neutral-700 rounded-2xl bg-neutral-950/60 text-center">
              <Upload className="w-12 h-12 text-amber-400 mb-3 animate-bounce" />
              <h4 className="text-base font-semibold text-amber-200 mb-1">Upload Photo from your Computer/Mobile</h4>
              <p className="text-xs text-neutral-400 max-w-sm mb-4">
                Select any photo from your gallery. It will be compressed and placed instantly.
              </p>
              <label className="px-5 py-2.5 rounded-xl bg-amber-400 text-neutral-950 font-bold text-xs hover:bg-amber-300 transition cursor-pointer shadow-lg">
                <span>Browse Files</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {isUploading && (
                <p className="text-xs text-amber-400 mt-4 animate-pulse">Compressing and preparing image...</p>
              )}

              {selectedUrl && selectedUrl.startsWith('data:') && (
                <div className="mt-6 flex flex-col items-center">
                  <span className="text-xs text-emerald-400 font-semibold mb-2">✓ Photo selected ready to apply:</span>
                  <img
                    src={selectedUrl}
                    alt="Preview"
                    className="w-32 h-40 object-cover rounded-xl border border-amber-400 shadow-md"
                  />
                </div>
              )}
            </div>
          )}

          {/* TAB 4: Web URL */}
          {activeTab === 'url' && (
            <div className="p-6 bg-neutral-950/80 rounded-2xl border border-neutral-800 space-y-4">
              <h4 className="text-sm font-semibold text-amber-200 flex items-center gap-2">
                <Link2 className="w-4 h-4 text-amber-400" />
                <span>Paste Direct Image URL (Unsplash, Cloudinary, Imgur, CDN)</span>
              </h4>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customLink}
                  onChange={(e) => setCustomLink(e.target.value)}
                  placeholder="https://... (direct image link)"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-100 focus:outline-none focus:border-amber-400"
                />
                <button
                  onClick={() => {
                    if (customLink.trim()) {
                      setSelectedUrl(customLink.trim());
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-amber-300 text-xs font-semibold border border-amber-500/30"
                >
                  Preview
                </button>
              </div>

              {selectedUrl && (
                <div className="mt-4 flex items-center gap-4 p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <img
                    src={selectedUrl}
                    alt="URL Preview"
                    className="w-20 h-24 object-cover rounded-lg border border-neutral-700"
                  />
                  <div className="text-xs text-neutral-300">
                    <p className="font-semibold text-amber-300">Current Selected Image</p>
                    <p className="text-[11px] text-neutral-400 break-all max-w-md mt-1">{selectedUrl}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-neutral-800 bg-neutral-950 flex items-center justify-between">
          <div className="text-xs text-neutral-400">
            {selectedUrl ? (
              <span className="text-amber-300 font-medium flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                Image ready to apply
              </span>
            ) : (
              <span>Please click on an image above</span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-neutral-800 text-neutral-300 text-xs font-semibold hover:bg-neutral-700 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={!selectedUrl}
              className={`px-6 py-2 rounded-xl font-bold text-xs transition-all shadow-lg ${
                selectedUrl
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 hover:brightness-110'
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
