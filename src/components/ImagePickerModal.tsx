import React, { useState } from 'react';
import { X, Check, Image as ImageIcon, Upload, Eye, Sparkles, Filter, Link2 } from 'lucide-react';
import { GITHUB_STUDIO_IMAGES, GitHubStudioImage } from '../config/githubImages';
import { compressImageFile } from '../utils/imageStorage';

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
  const [activeTab, setActiveTab] = useState<'repo' | 'upload' | 'url'>('repo');
  const [isUploading, setIsUploading] = useState<boolean>(false);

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-neutral-900 border border-amber-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-neutral-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-amber-100">{title}</h3>
              <p className="text-xs text-neutral-400">Select any photo from your GitHub Studio folder or upload a new one</p>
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
        <div className="px-6 pt-3 flex items-center justify-between border-b border-neutral-800/80 bg-neutral-950/40">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('repo')}
              className={`px-4 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition ${
                activeTab === 'repo'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/60'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              📁 GitHub Studio Images ({GITHUB_STUDIO_IMAGES.length})
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-4 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition ${
                activeTab === 'upload'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/60'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              📤 Upload from Device
            </button>
            <button
              onClick={() => setActiveTab('url')}
              className={`px-4 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition ${
                activeTab === 'url'
                  ? 'border-amber-400 text-amber-300 bg-neutral-800/60'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              🔗 Direct Image URL
            </button>
          </div>

          {activeTab === 'repo' && (
            <div className="flex gap-1.5 pb-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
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
        <div className="flex-1 overflow-y-auto p-6 min-h-[320px] max-h-[55vh]">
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

          {activeTab === 'url' && (
            <div className="p-6 bg-neutral-950/80 rounded-2xl border border-neutral-800 space-y-4">
              <h4 className="text-sm font-semibold text-amber-200 flex items-center gap-2">
                <Link2 className="w-4 h-4 text-amber-400" />
                <span>Paste Direct Image URL (Google Drive / Cloudinary / Imgur)</span>
              </h4>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customLink}
                  onChange={(e) => setCustomLink(e.target.value)}
                  placeholder="https://... (direct image link or lh3.googleusercontent.com link)"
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
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950 flex items-center justify-between">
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
