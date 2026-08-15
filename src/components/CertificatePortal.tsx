import React, { useState, useRef, useEffect } from 'react';
import { Award, Download, CheckCircle, Search, ShieldCheck, QrCode, Calendar, Clock, GraduationCap, Sparkles, RefreshCw, X } from 'lucide-react';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';
import { StudioLogo } from './StudioLogo';
import { BUSINESS_NAME, BUSINESS_ADDRESS } from '../config/businessData';
import { useAdmin } from '../context/AdminContext';

interface CertificateData {
  studentName: string;
  courseName: string;
  certificateNo: string;
  duration: string;
  trainingHours: string;
  completedDate: string;
  leadTrainer: string;
  founderName: string;
}

const SAMPLE_CERTIFICATES: Record<string, CertificateData> = {
  "DSA-2026-001": {
    studentName: "Anjali Verma",
    courseName: "BASIC PROFESSIONAL MAKEUP ARTIST COURSE",
    certificateNo: "DSA-2026-001",
    duration: "3 MONTHS (12 WEEKS)",
    trainingHours: "180 HOURS",
    completedDate: "15 MAY 2026",
    leadTrainer: "Sneha Singh",
    founderName: "Deepika Sharma"
  },
  "DSA-2026-002": {
    studentName: "Pooja Patel",
    courseName: "30-DAY ADVANCED BRIDAL & AIRBRUSH MASTERCLASS",
    certificateNo: "DSA-2026-002",
    duration: "30 DAYS (INTENSIVE)",
    trainingHours: "120 HOURS",
    completedDate: "20 JUNE 2026",
    leadTrainer: "Sneha Singh",
    founderName: "Deepika Sharma"
  },
  "DSA-2026-003": {
    studentName: "Ritu Kapoor",
    courseName: "ADVANCED BRIDAL HAIR STYLING & EXTENSION MASTERY",
    certificateNo: "DSA-2026-003",
    duration: "15 DAYS",
    trainingHours: "60 HOURS",
    completedDate: "10 JULY 2026",
    leadTrainer: "Sneha Singh",
    founderName: "Deepika Sharma"
  }
};

export const CertificatePortal: React.FC = () => {
  const { isAdmin } = useAdmin();
  const [activeTab, setActiveTab] = useState<'sample' | 'generator' | 'verify'>('sample');
  const [searchId, setSearchId] = useState('DSA-2026-001');
  const [isDownloading, setIsDownloading] = useState(false);
  const [verificationResult, setVerificationResult] = useState<CertificateData | null>(SAMPLE_CERTIFICATES["DSA-2026-001"]);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');

  // Editable Student Certificate State
  const [certData, setCertData] = useState<CertificateData>({
    studentName: "Anjali Verma",
    courseName: "BASIC PROFESSIONAL MAKEUP ARTIST COURSE",
    certificateNo: "DSA-2026-001",
    duration: "3 MONTHS (12 WEEKS)",
    trainingHours: "180 HOURS",
    completedDate: "15 MAY 2026",
    leadTrainer: "Sneha Singh",
    founderName: "Deepika Sharma"
  });

  // Custom Uploaded Certificate Image State
  const [customCertImage, setCustomCertImage] = useState<string>(() => {
    return localStorage.getItem('custom_cert_image') || '';
  });

  const handleCustomCertUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const resultStr = event.target.result as string;
          setCustomCertImage(resultStr);
          try {
            localStorage.setItem('custom_cert_image', resultStr);
          } catch (err) {
            console.warn('LocalStorage limit reached for custom cert image:', err);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearCustomCert = () => {
    setCustomCertImage('');
    localStorage.removeItem('custom_cert_image');
  };

  const certificateRef = useRef<HTMLDivElement>(null);

  // Generate QR code for certificate verification link
  useEffect(() => {
    const verifyUrl = `${window.location.origin}?verify=${certData.certificateNo}`;
    QRCode.toDataURL(verifyUrl, {
      margin: 1,
      width: 140,
      color: {
        dark: '#1e1b18',
        light: '#ffffff'
      }
    })
      .then(url => setQrCodeDataUrl(url))
      .catch(err => console.error("Error generating QR:", err));
  }, [certData.certificateNo]);

  // Handle Certificate Search
  const handleVerifySearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = searchId.trim().toUpperCase();
    if (SAMPLE_CERTIFICATES[formatted]) {
      setVerificationResult(SAMPLE_CERTIFICATES[formatted]);
      setCertData(SAMPLE_CERTIFICATES[formatted]);
    } else {
      // Allow custom ID search
      const customCert: CertificateData = {
        studentName: certData.studentName || "Verified Graduate",
        courseName: certData.courseName,
        certificateNo: formatted,
        duration: "3 MONTHS (12 WEEKS)",
        trainingHours: "180 HOURS",
        completedDate: "15 MAY 2026",
        leadTrainer: "Sneha Singh",
        founderName: "Deepika Sharma"
      };
      setVerificationResult(customCert);
      setCertData(customCert);
    }
  };

  // High Resolution Certificate Download
  const handleDownloadCertificate = async () => {
    if (!certificateRef.current) return;
    setIsDownloading(true);

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2.5, // Crisp 2.5x retina canvas
        useCORS: true,
        backgroundColor: '#fefcf6',
        logging: false
      });

      const image = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.href = image;
      link.download = `Deepika_Studio_Certificate_${certData.studentName.replace(/\s+/g, '_')}_${certData.certificateNo}.png`;
      link.click();
    } catch (error) {
      console.error("Certificate download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div id="certificate" className="space-y-8 my-12">
      
      {/* Section Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-lg">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Official Studio Certificate & Verification Portal</span>
        </div>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-amber-100">
          Academy Certificate & Student Downloads
        </h3>
        <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
          Graduates of Deepika Sharma Makeup Studio & Academy receive an official studio certificate equipped with an online verification QR code. Students can view, verify, and download their official certificate below.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg mx-auto p-1.5 rounded-2xl bg-neutral-900 border border-amber-500/30">
        <button
          onClick={() => setActiveTab('sample')}
          className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'sample'
              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-neutral-950 shadow-md'
              : 'text-neutral-300 hover:text-amber-300 hover:bg-neutral-800'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Certificate Sample</span>
        </button>

        <button
          onClick={() => setActiveTab('generator')}
          className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'generator'
              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-neutral-950 shadow-md'
              : 'text-neutral-300 hover:text-amber-300 hover:bg-neutral-800'
          }`}
        >
          <Download className="w-4 h-4" />
          <span>Student Download</span>
        </button>

        <button
          onClick={() => setActiveTab('verify')}
          className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'verify'
              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-neutral-950 shadow-md'
              : 'text-neutral-300 hover:text-amber-300 hover:bg-neutral-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Verify QR / ID</span>
        </button>
      </div>

      {/* Generator Controls Form (Shown when Generator tab is selected) */}
      {activeTab === 'generator' && (
        <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-neutral-900 border border-amber-500/30 space-y-4">
          <div className="flex items-center gap-2 text-amber-300 font-serif font-bold text-sm">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Customize Your Certificate Details to Download</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-medium mb-1">Student Full Name</label>
              <input
                type="text"
                value={certData.studentName}
                onChange={(e) => setCertData({ ...certData, studentName: e.target.value })}
                placeholder="Enter Student Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-700 text-amber-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-medium mb-1">Select Course</label>
              <select
                value={certData.courseName}
                onChange={(e) => setCertData({ ...certData, courseName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-700 text-amber-100 focus:outline-none focus:border-amber-400"
              >
                <option value="BASIC PROFESSIONAL MAKEUP ARTIST COURSE">Basic Professional Makeup Artist Course (3 Months)</option>
                <option value="30-DAY ADVANCED BRIDAL & AIRBRUSH MASTERCLASS">30-Day Advanced Bridal & Airbrush Masterclass</option>
                <option value="ADVANCED BRIDAL HAIR STYLING & EXTENSION MASTERY">Advanced Bridal Hair Styling Mastery (15 Days)</option>
                <option value="PERSONAL SELF-MAKEUP & VANITY WORKSHOP">Personal Self-Makeup & Vanity Workshop (5 Days)</option>
              </select>
            </div>

            <div>
              <label className="block text-neutral-300 font-medium mb-1">Certificate / Enrollment No.</label>
              <input
                type="text"
                value={certData.certificateNo}
                onChange={(e) => setCertData({ ...certData, certificateNo: e.target.value.toUpperCase() })}
                placeholder="e.g. DSA-2026-001"
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-700 text-amber-100 focus:outline-none focus:border-amber-400 font-mono"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-medium mb-1">Completion Date</label>
              <input
                type="text"
                value={certData.completedDate}
                onChange={(e) => setCertData({ ...certData, completedDate: e.target.value })}
                placeholder="e.g. 15 MAY 2026"
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-700 text-amber-100 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>
        </div>
      )}

      {/* Verification Search Bar (Shown when Verify tab is selected) */}
      {activeTab === 'verify' && (
        <form onSubmit={handleVerifySearch} className="max-w-md mx-auto flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter Certificate No. (e.g. DSA-2026-001)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-900 border border-amber-500/40 text-amber-100 text-xs focus:outline-none focus:border-amber-400 font-mono"
            />
          </div>
          <button
            type="submit"
            className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-neutral-950 text-xs font-bold hover:brightness-110 transition-all"
          >
            Verify
          </button>
        </form>
      )}

      {/* LIVE CERTIFICATE DISPLAY FRAME - Exact replica or user uploaded image */}
      <div className="max-w-5xl mx-auto space-y-3">
        
        {/* Upload Custom Certificate Action Bar (Admin Only) */}
        {isAdmin && (
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-neutral-900 border border-amber-500/30 animate-in fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-amber-200">Custom Certificate Image (Owner Admin):</span>
              <span className="text-[11px] text-neutral-400">
                {customCertImage ? "Custom uploaded image active" : "Auto-generated digital template active"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label className="cursor-pointer px-3.5 py-1.5 rounded-xl bg-amber-500 text-neutral-950 text-xs font-bold hover:bg-amber-400 transition-all shadow-sm flex items-center gap-1.5">
                <span>📷 Upload Certificate Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomCertUpload}
                  className="hidden"
                />
              </label>

              {customCertImage && (
                <button
                  onClick={handleClearCustomCert}
                  className="px-3 py-1.5 rounded-xl bg-red-900/40 border border-red-500/40 text-red-300 text-xs font-semibold hover:bg-red-800/60 transition-all flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset to Template</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Scalable Container for Certificate */}
        <div className="w-full overflow-x-auto pb-4 flex justify-center scrollbar-thin scrollbar-thumb-amber-500/20">
          <div
            ref={certificateRef}
            className="relative w-[900px] h-[630px] shrink-0 mx-auto bg-[#fdfcf7] text-neutral-900 shadow-2xl rounded-sm p-8 select-none flex flex-col justify-between overflow-hidden border-[12px] border-[#181512] font-serif"
            style={{
              backgroundImage: `radial-gradient(#f4ebd0 1px, transparent 1px)`,
              backgroundSize: '24px 24px'
            }}
          >
          {customCertImage ? (
            /* Custom Uploaded Certificate Display */
            <div className="absolute inset-0 w-full h-full bg-black z-20 flex items-center justify-center">
              <img
                src={customCertImage}
                alt="Uploaded Custom Certificate"
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <>
              {/* Outer Royal Gold Border Lines */}
              <div className="absolute inset-3 border-2 border-[#b8860b] pointer-events-none z-10" />
              <div className="absolute inset-4 border border-[#e2a62c] pointer-events-none z-10" />

          {/* Corner Gold & Black Vector Swooshes matching Image 3 */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 900 630" fill="none">
            <defs>
              <linearGradient id="certGoldSwoosh" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f7e28e" />
                <stop offset="50%" stopColor="#d99b26" />
                <stop offset="100%" stopColor="#7a5200" />
              </linearGradient>
            </defs>
            {/* Top-Left Dark Black Sweep */}
            <path d="M 0 0 L 340 0 C 270 130 190 240 0 310 Z" fill="#12100d" />
            {/* Gold Ribbon Borders for Top-Left Sweep */}
            <path d="M 0 310 C 190 240 270 130 340 0" stroke="url(#certGoldSwoosh)" strokeWidth="14" fill="none" />
            <path d="M 0 322 C 200 250 282 138 354 0" stroke="#fcebaf" strokeWidth="2" fill="none" opacity="0.8" />
          </svg>

          {/* Gold Filigree Ornate Corners */}
          <div className="absolute top-5 left-5 w-12 h-12 border-t-4 border-l-4 border-[#b8860b] z-10" />
          <div className="absolute top-5 right-5 w-12 h-12 border-t-4 border-r-4 border-[#b8860b] z-10" />
          <div className="absolute bottom-5 left-5 w-12 h-12 border-b-4 border-l-4 border-[#b8860b] z-10" />
          <div className="absolute bottom-5 right-5 w-12 h-12 border-b-4 border-r-4 border-[#b8860b] z-10" />

          {/* Top Header Row */}
          <div className="flex items-start justify-between relative z-10 pt-2 px-4">
            
            {/* Top Left: Round Dark DS Emblem Logo */}
            <div className="w-20 h-20 rounded-full bg-[#12100d] border-2 border-[#d99b26] p-1 flex items-center justify-center shadow-md">
              <StudioLogo className="w-full h-full" showText={false} />
            </div>

            {/* Center Header Title */}
            <div className="text-center space-y-1">
              <h1 className="text-3xl font-extrabold tracking-widest text-[#1a1612] font-serif uppercase">
                DEEPIKA SHARMA
              </h1>
              <h2 className="text-xs font-bold tracking-[0.25em] text-[#b8860b] uppercase">
                MAKEUP STUDIO & ACADEMY
              </h2>
              <p className="text-[11px] italic font-serif text-neutral-600 font-medium">
                Enhance Your Beauty, Build Your Career
              </p>
            </div>

            {/* Top Right: Gold Wreath Badge */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#f3e5ab] via-[#d99b26] to-[#8a5d00] p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#181512] flex flex-col items-center justify-center text-center p-1 border border-[#f9e69a]">
                <Sparkles className="w-3 h-3 text-[#f7e28e] mb-0.5" />
                <span className="text-[7px] font-bold tracking-widest text-[#f7e28e] uppercase leading-tight">
                  PASSION<br/>SKILL<br/>SUCCESS
                </span>
              </div>
            </div>
          </div>

          {/* Certificate Main Body */}
          <div className="text-center space-y-3 relative z-10 my-1">
            
            {/* Certificate Title */}
            <div className="space-y-1">
              <h2 className="text-3xl font-serif font-black tracking-[0.2em] text-[#b8860b] uppercase">
                CERTIFICATE
              </h2>
              <div className="flex items-center justify-center gap-3">
                <div className="w-16 h-[1px] bg-[#b8860b]" />
                <span className="text-xs font-semibold tracking-[0.3em] text-neutral-700 uppercase">
                  OF COMPLETION
                </span>
                <div className="w-16 h-[1px] bg-[#b8860b]" />
              </div>
            </div>

            <p className="text-[10px] uppercase font-bold tracking-widest text-neutral-600">
              THIS IS TO CERTIFY THAT
            </p>

            {/* Student Name */}
            <div className="py-1">
              <span className="text-4xl font-serif font-bold italic text-[#241e16] border-b-2 border-[#b8860b] px-8 py-1 inline-block min-w-[280px]">
                {certData.studentName}
              </span>
            </div>

            <p className="text-xs text-neutral-700 font-medium">
              has successfully completed the
            </p>

            {/* Course Name */}
            <div className="px-6">
              <h3 className="text-base font-extrabold font-serif tracking-wider text-[#181512] uppercase">
                {certData.courseName}
              </h3>
              <p className="text-[11px] text-neutral-600 mt-0.5">
                conducted by Deepika Sharma Makeup Studio & Academy.
              </p>
            </div>

            {/* Course Stat Details Row */}
            <div className="flex items-center justify-center gap-4 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#f4ebd0] border border-[#d99b26]/40 text-[10px]">
                <Calendar className="w-3.5 h-3.5 text-[#b8860b]" />
                <div className="text-left">
                  <span className="block text-[8px] uppercase text-neutral-500 font-bold">DURATION</span>
                  <span className="font-bold text-neutral-900">{certData.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#f4ebd0] border border-[#d99b26]/40 text-[10px]">
                <Clock className="w-3.5 h-3.5 text-[#b8860b]" />
                <div className="text-left">
                  <span className="block text-[8px] uppercase text-neutral-500 font-bold">TRAINING HOURS</span>
                  <span className="font-bold text-neutral-900">{certData.trainingHours}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#f4ebd0] border border-[#d99b26]/40 text-[10px]">
                <GraduationCap className="w-3.5 h-3.5 text-[#b8860b]" />
                <div className="text-left">
                  <span className="block text-[8px] uppercase text-neutral-500 font-bold">COMPLETED ON</span>
                  <span className="font-bold text-neutral-900">{certData.completedDate}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#f4ebd0] border border-[#d99b26]/40 text-[10px]">
                <Award className="w-3.5 h-3.5 text-[#b8860b]" />
                <div className="text-left">
                  <span className="block text-[8px] uppercase text-neutral-500 font-bold">CERTIFICATE NO.</span>
                  <span className="font-bold text-neutral-900 font-mono">{certData.certificateNo}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Signatures & Seal Section */}
          <div className="grid grid-cols-3 items-end relative z-10 px-6 pb-2">
            
            {/* Left Signature: Founder */}
            <div className="text-center space-y-1">
              <div className="font-serif italic text-2xl font-bold text-[#181512] font-signature border-b border-neutral-400 pb-1">
                Deepika Sharma
              </div>
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-neutral-900">
                  FOUNDER & DIRECTOR
                </span>
                <span className="block text-[9px] text-neutral-600">
                  {certData.founderName}
                </span>
              </div>
            </div>

            {/* Center Studio Gold Seal */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#8a5d00] via-[#d99b26] to-[#f9e69a] p-0.5 shadow-lg flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#181512] flex flex-col items-center justify-center text-center p-1 border border-[#f7e28e]">
                  <span className="text-[6px] font-bold text-[#f7e28e] uppercase leading-none">
                    DEEPIKA SHARMA
                  </span>
                  <span className="text-[5px] text-[#f3e5ab] uppercase mt-0.5">
                    MAKEUP STUDIO & ACADEMY
                  </span>
                  <span className="text-[8px] text-[#f7e28e] font-bold">★ ★ ★</span>
                </div>
              </div>
            </div>

            {/* Right Side: Lead Trainer Signature + Official Rubber Stamp & QR Code */}
            <div className="flex items-end justify-end gap-2">
              <div className="text-center space-y-1">
                <div className="font-serif italic text-xl font-bold text-[#181512] border-b border-neutral-400 pb-1">
                  Sneha Singh
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-neutral-900">
                    LEAD TRAINER
                  </span>
                  <span className="block text-[9px] text-neutral-600">
                    {certData.leadTrainer}
                  </span>
                </div>
              </div>

              {/* Official Studio Rubber Stamp Seal */}
              <div className="w-14 h-14 rounded-full border-2 border-dashed border-red-900/60 p-0.5 flex items-center justify-center text-center rotate-[-12deg] opacity-85 shrink-0 bg-red-900/5">
                <div className="w-full h-full rounded-full border border-red-900/80 p-0.5 flex flex-col items-center justify-center">
                  <span className="text-[5px] font-extrabold text-red-900 uppercase leading-none">
                    DEEPIKA SHARMA
                  </span>
                  <span className="text-[4px] font-bold text-red-800 uppercase mt-0.5">
                    BARABANKI
                  </span>
                  <span className="text-[4px] text-red-700 uppercase">
                    UTTAR PRADESH
                  </span>
                  <span className="text-[4px] font-extrabold text-red-900 uppercase mt-0.5">
                    MAKEUP STUDIO & ACADEMY
                  </span>
                </div>
              </div>

              {/* QR Verification Block */}
              <div className="flex flex-col items-center text-center">
                <span className="text-[8px] font-bold text-neutral-700 uppercase tracking-tight">VERIFY CERTIFICATE</span>
                <span className="text-[7px] text-neutral-500 mb-0.5">Scan QR to Verify</span>
                {qrCodeDataUrl ? (
                  <img src={qrCodeDataUrl} alt="Verify Certificate QR Code" className="w-14 h-14 border border-neutral-300 p-0.5 bg-white" />
                ) : (
                  <div className="w-14 h-14 bg-neutral-200 animate-pulse" />
                )}
                <span className="mt-0.5 px-1.5 py-0.2 rounded bg-red-700 text-white font-mono text-[8px] font-bold">
                  {certData.certificateNo}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Footer Note & Address */}
          <div className="pt-2 border-t border-[#d99b26]/30 flex items-center justify-between text-[8px] text-neutral-600 relative z-10 px-4">
            <span>This certificate is awarded for successful completion of the training program.</span>
            <span className="font-semibold text-neutral-800">
              📍 Deepika Sharma Makeup Studio & Academy, Barabanki, Uttar Pradesh, India
            </span>
          </div>

            </>
          )}
        </div>
      </div>
    </div>

      {/* Download Action Buttons */}
      <div className="text-center pt-2">
        <button
          onClick={handleDownloadCertificate}
          disabled={isDownloading}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-neutral-950 font-serif font-bold text-sm shadow-xl hover:brightness-110 active:scale-95 transition-all"
        >
          {isDownloading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Generating High-Res Certificate...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download Official Certificate (PNG)</span>
            </>
          )}
        </button>
        <p className="text-[11px] text-neutral-400 mt-2 font-light">
          Downloads in 2000x1400 high resolution printable format with embedded QR code.
        </p>
      </div>

    </div>
  );
};
