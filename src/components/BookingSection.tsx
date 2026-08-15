import React, { useState, useEffect } from 'react';
import { Calendar, CalendarPlus, Clock, User, Phone, MessageCircle, Send, CheckCircle2, Sparkles, MapPin, AlertCircle, Check, Printer, FileText, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_WHATSAPP, BUSINESS_PHONE, BUSINESS_ADDRESS, SERVICES_DATA, COURSES_DATA } from '../config/businessData';
import { ScrollReveal } from './ScrollReveal';
import { useLanguage } from '../context/LanguageContext';
import { playSuccessSound, playClickSound } from '../utils/soundEffects';
import { AvailabilityCalendar } from './AvailabilityCalendar';

interface BookingSectionProps {
  preselectedService?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ preselectedService = '' }) => {
  const { t } = useLanguage();
  const todayString = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    service: preselectedService || 'HD Bridal Makeup',
    eventType: 'Bridal Wedding',
    eventDate: '',
    preferredTime: 'Morning (8:00 AM - 12:00 PM)',
    numberOfPersons: '1',
    message: ''
  });

  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [showCalendar, setShowCalendar] = useState(true);
  const [bookingRefId, setBookingRefId] = useState<string>('');

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validateField = (field: string, value: string): string => {
    if (field === 'name') {
      if (!value.trim()) return 'Please enter your full name.';
      if (value.trim().length < 2) return 'Name must be at least 2 characters.';
      if (!/^[a-zA-Za-z\s\.\'-]+$/.test(value.trim())) return 'Name should only contain letters and spaces.';
      return '';
    }
    if (field === 'mobile') {
      if (!value.trim()) return 'Please enter your mobile number.';
      const cleanNum = value.replace(/[\s\-\+\(\)]/g, '');
      const isIndianNum = /^(?:91)?[6-9]\d{9}$/.test(cleanNum);
      if (!isIndianNum) {
        return 'Enter a valid 10-digit Indian mobile number (starting with 6-9).';
      }
      return '';
    }
    if (field === 'eventDate') {
      if (value) {
        const selected = new Date(value + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) {
          return 'Event date cannot be in the past.';
        }
      }
      return '';
    }
    return '';
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const err = validateField(field, (formData as any)[field]);
    setErrors(prev => ({ ...prev, [field]: err }));
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const err = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: err }));
    }
  };

  const validateStep1 = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    const nameErr = validateField('name', formData.name);
    const mobileErr = validateField('mobile', formData.mobile);

    if (nameErr) newErrors.name = nameErr;
    if (mobileErr) newErrors.mobile = mobileErr;

    setErrors(prev => ({ ...prev, ...newErrors }));
    setTouched(prev => ({ ...prev, name: true, mobile: true }));
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep1 = () => {
    if (validateStep1()) {
      playClickSound();
      setCurrentStep(2);
    } else {
      playClickSound();
    }
  };

  const validateAll = () => {
    const newErrors: { [key: string]: string } = {};
    const nameErr = validateField('name', formData.name);
    const mobileErr = validateField('mobile', formData.mobile);
    const dateErr = validateField('eventDate', formData.eventDate);

    if (nameErr) newErrors.name = nameErr;
    if (mobileErr) newErrors.mobile = mobileErr;
    if (dateErr) newErrors.eventDate = dateErr;

    setErrors(newErrors);
    setTouched({ name: true, mobile: true, eventDate: true });
    return Object.keys(newErrors).length === 0;
  };

  const triggerCelebrationConfetti = () => {
    // Elegant luxury metallic theme confetti colors (Gold, Rose Gold, Emerald, Bright Amber, Champagne)
    const colors = ['#f59e0b', '#fbbf24', '#f43f5e', '#10b981', '#fb7185', '#ffd700', '#fef08a'];

    // Primary center burst
    confetti({
      particleCount: 90,
      spread: 100,
      origin: { y: 0.6 },
      colors,
      zIndex: 9999,
      scalar: 1.1
    });

    // Side cannon blasts after brief delay
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 80,
        origin: { x: 0.05, y: 0.65 },
        colors,
        zIndex: 9999,
        scalar: 1.0
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 80,
        origin: { x: 0.95, y: 0.65 },
        colors,
        zIndex: 9999,
        scalar: 1.0
      });
    }, 180);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) {
      playClickSound();
      if (errors.name || errors.mobile) {
        setCurrentStep(1);
      }
      return;
    }
    const refCode = `DST-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRefId(refCode);
    playSuccessSound();
    triggerCelebrationConfetti();
    setSubmitted(true);
    setCurrentStep(3);
  };

  const handlePrint = () => {
    playClickSound();
    window.print();
  };

  const generateWhatsAppURL = () => {
    const text = `Hello Deepika Makeup Studio & Academy! 👋
I would like to confirm my appointment booking:

🎟 Booking Ref ID: ${bookingRefId || 'DST-NEW'}
👤 Name: ${formData.name}
📞 Mobile: ${formData.mobile}
💄 Service/Course: ${formData.service}
🎉 Event Type: ${formData.eventType}
📅 Event Date: ${formData.eventDate || 'To be decided'}
⏰ Preferred Time: ${formData.preferredTime}
👥 Persons: ${formData.numberOfPersons}
📝 Message: ${formData.message || 'None'}`;

    return `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(text)}`;
  };

  const generateGoogleCalendarURL = () => {
    if (!formData.eventDate) return '';

    // Convert YYYY-MM-DD to YYYYMMDD
    const dateStr = formData.eventDate.replace(/-/g, '');

    // Estimate start & end hour based on preferred time slot
    let startHour = 9;
    let endHour = 12;

    const timeSlotLower = formData.preferredTime.toLowerCase();
    if (timeSlotLower.includes('afternoon') || timeSlotLower.includes('12:00')) {
      startHour = 12;
      endHour = 15;
    } else if (timeSlotLower.includes('evening') && !timeSlotLower.includes('prime')) {
      startHour = 15;
      endHour = 18;
    } else if (timeSlotLower.includes('prime') || timeSlotLower.includes('06:00')) {
      startHour = 18;
      endHour = 20;
    } else if (timeSlotLower.includes('morning')) {
      startHour = 9;
      endHour = 12;
    }

    const pad = (n: number) => n.toString().padStart(2, '0');
    const startIso = `${dateStr}T${pad(startHour)}0000`;
    const endIso = `${dateStr}T${pad(endHour)}0000`;

    const title = `Makeup Appointment: ${formData.service} - Deepika Studio (${bookingRefId || 'DST-BOOKING'})`;
    const details = `Deepika Makeup Studio & Academy Appointment
Ref Code: ${bookingRefId || 'DST-BOOKING'}
Client Name: ${formData.name}
Phone: ${formData.mobile}
Service/Course: ${formData.service}
Event Type: ${formData.eventType}
Time Slot: ${formData.preferredTime}
Number of Guests: ${formData.numberOfPersons}
Notes: ${formData.message || 'None'}

Studio Address: ${BUSINESS_ADDRESS}
Contact: +91 ${BUSINESS_PHONE}`;

    const location = `${BUSINESS_ADDRESS}`;

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      details: details,
      location: location,
      dates: `${startIso}/${endIso}`,
      ctz: 'Asia/Kolkata'
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  return (
    <section id="booking" className="py-16 sm:py-24 bg-neutral-950 text-neutral-100 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{t.bookingTitle}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-100 tracking-tight leading-tight">
              {t.bookingTitle}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed max-w-xl mx-auto">
              {t.bookingSubtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Card Box */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="p-6 sm:p-10 rounded-3xl bg-neutral-900 border border-amber-500/30 shadow-2xl backdrop-blur-md">
          
          {/* Visual Step Indicator Progress Bar */}
          <div className="mb-8 sm:mb-10 no-print">
            <div className="relative flex items-center justify-between max-w-xl mx-auto px-2">
              
              {/* Background Progress Track */}
              <div className="absolute top-5 left-8 right-8 h-1 bg-neutral-800 z-0 rounded-full" />
              
              {/* Active Progress Fill */}
              <div
                className="absolute top-5 left-8 h-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 z-0 transition-all duration-300 rounded-full"
                style={{
                  width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%',
                  marginRight: '2rem'
                }}
              />

              {/* Step 1: Details */}
              <button
                type="button"
                onClick={() => {
                  if (!submitted) {
                    playClickSound();
                    setCurrentStep(1);
                  }
                }}
                disabled={submitted}
                className={`relative z-10 flex flex-col items-center gap-2 transition-all ${
                  submitted ? 'cursor-default' : 'cursor-pointer hover:scale-105'
                }`}
              >
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-md ${
                    currentStep > 1 || (currentStep === 1 && touched.name && !errors.name && touched.mobile && !errors.mobile)
                      ? 'bg-amber-400 text-neutral-950 border-2 border-amber-300 ring-4 ring-amber-400/20'
                      : currentStep === 1
                      ? 'bg-neutral-900 text-amber-300 border-2 border-amber-400 ring-4 ring-amber-400/20'
                      : 'bg-neutral-900 text-neutral-500 border-2 border-neutral-800'
                  }`}
                >
                  {currentStep > 1 ? (
                    <Check className="w-5 h-5 text-neutral-950 stroke-[3]" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
                <div className="text-center">
                  <span
                    className={`block text-[11px] sm:text-xs font-bold ${
                      currentStep === 1 ? 'text-amber-300' : currentStep > 1 ? 'text-neutral-200' : 'text-neutral-500'
                    }`}
                  >
                    1. Details
                  </span>
                  <span className="hidden sm:block text-[10px] text-neutral-400">Personal & Service</span>
                </div>
              </button>

              {/* Step 2: Date */}
              <button
                type="button"
                onClick={() => {
                  if (!submitted && validateStep1()) {
                    playClickSound();
                    setCurrentStep(2);
                  }
                }}
                disabled={submitted}
                className={`relative z-10 flex flex-col items-center gap-2 transition-all ${
                  submitted ? 'cursor-default' : 'cursor-pointer hover:scale-105'
                }`}
              >
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-md ${
                    currentStep === 3
                      ? 'bg-amber-400 text-neutral-950 border-2 border-amber-300 ring-4 ring-amber-400/20'
                      : currentStep === 2
                      ? 'bg-neutral-900 text-amber-300 border-2 border-amber-400 ring-4 ring-amber-400/20'
                      : 'bg-neutral-900 text-neutral-500 border-2 border-neutral-800'
                  }`}
                >
                  {currentStep === 3 ? (
                    <Check className="w-5 h-5 text-neutral-950 stroke-[3]" />
                  ) : (
                    <Calendar className="w-5 h-5" />
                  )}
                </div>
                <div className="text-center">
                  <span
                    className={`block text-[11px] sm:text-xs font-bold ${
                      currentStep === 2 ? 'text-amber-300' : currentStep === 3 ? 'text-neutral-200' : 'text-neutral-500'
                    }`}
                  >
                    2. Date
                  </span>
                  <span className="hidden sm:block text-[10px] text-neutral-400">Slot & Schedule</span>
                </div>
              </button>

              {/* Step 3: Confirmation */}
              <div className="relative z-10 flex flex-col items-center gap-2 transition-all">
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-md ${
                    currentStep === 3
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 border-2 border-amber-300 ring-4 ring-amber-400/30'
                      : 'bg-neutral-900 text-neutral-500 border-2 border-neutral-800'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <span
                    className={`block text-[11px] sm:text-xs font-bold ${
                      currentStep === 3 ? 'text-amber-300' : 'text-neutral-500'
                    }`}
                  >
                    3. Confirmation
                  </span>
                  <span className="hidden sm:block text-[10px] text-neutral-400">Receipt & Print</span>
                </div>
              </div>

            </div>
          </div>
          
          {submitted || currentStep === 3 ? (
            <div className="py-2 space-y-6">
              
              {/* Success Banner */}
              <div className="text-center space-y-3 no-print">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-100">
                  {t.msgSuccessTitle}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto">
                  {t.msgSuccessDesc}
                </p>
              </div>

              {/* Printable Appointment Receipt Card */}
              <div
                id="printable-booking-summary"
                className="p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-amber-500/40 text-neutral-100 space-y-6 shadow-2xl relative overflow-hidden"
              >
                {/* Receipt Watermark / Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/30">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-400" />
                      <h4 className="text-xl font-serif font-extrabold text-amber-300 tracking-wide">
                        Deepika Makeup Studio & Academy
                      </h4>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">
                      Luxury Bridal Makeup • HD Glamour • Professional Academy
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-400/10 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold tracking-wider">
                      REF: {bookingRefId || 'DST-BOOKING'}
                    </span>
                    <p className="text-[10px] text-neutral-400 mt-1">
                      Issued: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>

                {/* Receipt Data Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-400/80 tracking-wider">
                      Client Full Name
                    </span>
                    <p className="font-bold text-sm text-neutral-100">{formData.name}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-400/80 tracking-wider">
                      Contact Phone
                    </span>
                    <p className="font-bold text-sm text-neutral-100">{formData.mobile}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-400/80 tracking-wider">
                      Selected Service / Course
                    </span>
                    <p className="font-bold text-sm text-amber-200">{formData.service}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-400/80 tracking-wider">
                      Event / Occasion Type
                    </span>
                    <p className="font-bold text-sm text-neutral-100">{formData.eventType}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-400/80 tracking-wider">
                      Scheduled Date
                    </span>
                    <p className="font-bold text-sm text-amber-300">
                      {formData.eventDate ? new Date(formData.eventDate + 'T00:00:00').toLocaleDateString('en-US', {
                        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                      }) : 'To be confirmed'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-400/80 tracking-wider">
                      Preferred Time Slot & Guests
                    </span>
                    <p className="font-bold text-sm text-neutral-100">
                      {formData.preferredTime} ({formData.numberOfPersons} {parseInt(formData.numberOfPersons) > 1 ? 'Persons' : 'Person'})
                    </p>
                  </div>
                </div>

                {formData.message && (
                  <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-400/80 tracking-wider">
                      Special Requests / Notes
                    </span>
                    <p className="text-xs text-neutral-300 italic">{formData.message}</p>
                  </div>
                )}

                {/* Google Calendar Reminder Banner inside Receipt */}
                {formData.eventDate && (
                  <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400 shrink-0">
                        <CalendarPlus className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-neutral-100 text-sm">Schedule Appointment Reminder</p>
                        <p className="text-neutral-400 text-[11px] leading-snug">
                          Directly sync this session to your Google Calendar to get automatic notifications & directions.
                        </p>
                      </div>
                    </div>

                    <a
                      href={generateGoogleCalendarURL()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 w-full sm:w-auto px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>Add to Google Calendar</span>
                    </a>
                  </div>
                )}

                {/* Studio Footer Info */}
                <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{BUSINESS_ADDRESS}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Support: +91 {BUSINESS_PHONE}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons (Excluded from print output) */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 no-print flex-wrap">
                {formData.eventDate && (
                  <a
                    href={generateGoogleCalendarURL()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-500 transition-all shadow-xl active:scale-95 border border-blue-400/30"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    <span>Add to Google Calendar</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 transition-all shadow-xl active:scale-95"
                >
                  <Printer className="w-4 h-4 text-neutral-950" />
                  <span>Print / Save PDF Summary</span>
                </button>

                <a
                  href={generateWhatsAppURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-500 transition-all shadow-xl active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.btnConfirmBooking}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setSubmitted(false);
                    setCurrentStep(1);
                  }}
                  className="text-xs font-semibold text-amber-300/80 hover:text-amber-300 underline"
                >
                  Edit Booking Form
                </button>
              </div>

            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* STEP 1: Personal & Service Details */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-neutral-800 pb-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                      <User className="w-4 h-4 text-amber-400" />
                      <span>Step 1: Personal & Service Information</span>
                    </h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    
                    {/* Name */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-semibold text-neutral-200">
                          {t.labelFullName} <span className="text-amber-400">*</span>
                        </label>
                        {touched.name && !errors.name && (
                          <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
                            <Check className="w-3 h-3" /> Valid Name
                          </span>
                        )}
                      </div>
                      <div className="relative">
                        <User className={`w-4 h-4 absolute left-3.5 top-3 transition-colors ${
                          errors.name ? 'text-rose-400' : touched.name && !errors.name ? 'text-emerald-400' : 'text-amber-400'
                        }`} />
                        <input
                          type="text"
                          placeholder={t.placeholderFullName}
                          value={formData.name}
                          onBlur={() => handleBlur('name')}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-neutral-950 text-amber-100 text-sm focus:outline-none transition-all border ${
                            errors.name && touched.name
                              ? 'border-rose-500 focus:border-rose-400 bg-rose-950/10'
                              : touched.name && !errors.name
                              ? 'border-emerald-500/70 focus:border-emerald-400 bg-emerald-950/10'
                              : 'border-neutral-800 focus:border-amber-400'
                          }`}
                        />
                        {errors.name && touched.name && (
                          <AlertCircle className="w-4 h-4 text-rose-400 absolute right-3.5 top-3" />
                        )}
                      </div>
                      {errors.name && touched.name && (
                        <p className="text-[11px] text-rose-400 flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Mobile */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-semibold text-neutral-200">
                          {t.labelMobile} <span className="text-amber-400">*</span>
                        </label>
                        {touched.mobile && !errors.mobile && (
                          <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
                            <Check className="w-3 h-3" /> Valid Number
                          </span>
                        )}
                      </div>
                      <div className="relative">
                        <Phone className={`w-4 h-4 absolute left-3.5 top-3 transition-colors ${
                          errors.mobile ? 'text-rose-400' : touched.mobile && !errors.mobile ? 'text-emerald-400' : 'text-amber-400'
                        }`} />
                        <input
                          type="tel"
                          placeholder={t.placeholderMobile}
                          value={formData.mobile}
                          onBlur={() => handleBlur('mobile')}
                          onChange={(e) => handleChange('mobile', e.target.value)}
                          className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-neutral-950 text-amber-100 text-sm focus:outline-none transition-all border ${
                            errors.mobile && touched.mobile
                              ? 'border-rose-500 focus:border-rose-400 bg-rose-950/10'
                              : touched.mobile && !errors.mobile
                              ? 'border-emerald-500/70 focus:border-emerald-400 bg-emerald-950/10'
                              : 'border-neutral-800 focus:border-amber-400'
                          }`}
                        />
                        {errors.mobile && touched.mobile && (
                          <AlertCircle className="w-4 h-4 text-rose-400 absolute right-3.5 top-3" />
                        )}
                      </div>
                      {errors.mobile && touched.mobile && (
                        <p className="text-[11px] text-rose-400 flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.mobile}</span>
                        </p>
                      )}
                    </div>

                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    
                    {/* Service Selection */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-neutral-200">
                        {t.labelService} <span className="text-amber-400">*</span>
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-100 text-sm focus:border-amber-400 focus:outline-none transition-all"
                      >
                        <optgroup label="Beauty & Makeup Services" className="bg-neutral-950 text-amber-100">
                          {SERVICES_DATA.map(s => (
                            <option key={s.id} value={s.name} className="bg-neutral-950 text-amber-100">
                              {s.name} ({s.price})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Academy Courses" className="bg-neutral-950 text-amber-100">
                          {COURSES_DATA.map(c => (
                            <option key={c.id} value={c.title} className="bg-neutral-950 text-amber-100">
                              {c.title} ({c.fees})
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </div>

                    {/* Event Type */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-neutral-200">
                        {t.labelEventType}
                      </label>
                      <select
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-100 text-sm focus:border-amber-400 focus:outline-none transition-all"
                      >
                        <option value="Bridal Wedding" className="bg-neutral-950 text-amber-100">Bridal Wedding</option>
                        <option value="Engagement Ceremony" className="bg-neutral-950 text-amber-100">Engagement Ceremony</option>
                        <option value="Reception Function" className="bg-neutral-950 text-amber-100">Reception Function</option>
                        <option value="Party / Guest Makeup" className="bg-neutral-950 text-amber-100">Party / Guest Makeup</option>
                        <option value="Haldi / Mehndi Ceremony" className="bg-neutral-950 text-amber-100">Haldi / Mehndi Ceremony</option>
                        <option value="Academy Student Course" className="bg-neutral-950 text-amber-100">Academy Student Course</option>
                      </select>
                    </div>

                  </div>

                  {/* Step 1 Next Action */}
                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextStep1}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-xl active:scale-95"
                    >
                      <span>Continue to Date & Schedule</span>
                      <ArrowRight className="w-4 h-4 text-neutral-950" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Date, Time & Availability Section */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-neutral-800 pb-3 flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-amber-400" />
                      <span>Step 2: Studio Date & Slot Availability</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setShowCalendar(!showCalendar);
                      }}
                      className="text-[11px] font-semibold text-amber-300/90 hover:text-amber-300 underline flex items-center gap-1"
                    >
                      {showCalendar ? 'Hide Mini Calendar' : 'Show Mini Calendar'}
                    </button>
                  </div>

                  {/* Interactive Mini Availability Calendar */}
                  {showCalendar && (
                    <AvailabilityCalendar
                      selectedDate={formData.eventDate}
                      onSelectDate={(dateStr) => {
                        handleChange('eventDate', dateStr);
                        setTouched(prev => ({ ...prev, eventDate: true }));
                      }}
                    />
                  )}

                  <div className="grid sm:grid-cols-3 gap-6 pt-2">
                    
                    {/* Event Date Input */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-semibold text-neutral-200">
                          {t.labelEventDate}
                        </label>
                        {touched.eventDate && !errors.eventDate && formData.eventDate && (
                          <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
                            <Check className="w-3 h-3" /> Date Selected
                          </span>
                        )}
                      </div>
                      <input
                        type="date"
                        min={todayString}
                        value={formData.eventDate}
                        onBlur={() => handleBlur('eventDate')}
                        onChange={(e) => handleChange('eventDate', e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl bg-neutral-950 text-amber-100 text-sm focus:outline-none transition-all border ${
                          errors.eventDate && touched.eventDate
                            ? 'border-rose-500 focus:border-rose-400 bg-rose-950/10'
                            : touched.eventDate && !errors.eventDate && formData.eventDate
                            ? 'border-emerald-500/70 focus:border-emerald-400 bg-emerald-950/10'
                            : 'border-neutral-800 focus:border-amber-400'
                        }`}
                      />
                      {errors.eventDate && touched.eventDate && (
                        <p className="text-[11px] text-rose-400 flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.eventDate}</span>
                        </p>
                      )}
                    </div>

                    {/* Time Slot */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-neutral-200">
                        {t.labelTimeSlot}
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-100 text-sm focus:border-amber-400 focus:outline-none transition-all"
                      >
                        <option value="Morning (8:00 AM - 12:00 PM)" className="bg-neutral-950 text-amber-100">Morning (8:00 AM - 12:00 PM)</option>
                        <option value="Afternoon (12:00 PM - 4:00 PM)" className="bg-neutral-950 text-amber-100">Afternoon (12:00 PM - 4:00 PM)</option>
                        <option value="Evening (4:00 PM - 8:00 PM)" className="bg-neutral-950 text-amber-100">Evening (4:00 PM - 8:00 PM)</option>
                      </select>
                    </div>

                    {/* Persons */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-neutral-200">
                        Number of Persons
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={formData.numberOfPersons}
                        onChange={(e) => setFormData({ ...formData, numberOfPersons: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-100 text-sm focus:border-amber-400 focus:outline-none transition-all"
                      />
                    </div>

                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-neutral-200">
                      {t.labelMessage}
                    </label>
                    <textarea
                      rows={2}
                      placeholder={t.placeholderMessage}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-amber-100 text-sm focus:border-amber-400 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Step 2 Buttons */}
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setCurrentStep(1);
                      }}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Personal Details</span>
                    </button>

                    <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-3">
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-xl active:scale-95"
                      >
                        <Send className="w-4 h-4" />
                        <span>Confirm & Complete Booking</span>
                      </button>

                      <a
                        href={generateWhatsAppURL()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-500 transition-all shadow-xl"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.directWhatsApp}</span>
                      </a>
                    </div>
                  </div>

                </div>
              )}

            </form>
          )}

        </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

