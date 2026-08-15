import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi';

export interface Translations {
  // Navigation
  navHome: string;
  navAbout: string;
  navServices: string;
  navGallery: string;
  navAcademy: string;
  navReviews: string;
  navContact: string;
  navBookBtn: string;
  navAIAssistant: string;

  // Hero Section
  heroBadge: string;
  heroHeading: string;
  heroSubheading: string;
  heroBookCTA: string;
  heroWhatsAppCTA: string;

  // Booking Form
  bookingTitle: string;
  bookingSubtitle: string;
  labelFullName: string;
  placeholderFullName: string;
  labelMobile: string;
  placeholderMobile: string;
  labelService: string;
  labelEventType: string;
  labelEventDate: string;
  labelTimeSlot: string;
  labelMessage: string;
  placeholderMessage: string;
  btnConfirmBooking: string;
  msgSuccessTitle: string;
  msgSuccessDesc: string;

  // Common UI
  langEnglish: string;
  langHindi: string;
  quickInquiry: string;
  directWhatsApp: string;
  selectLanguage: string;
}

const translations: Record<Language, Translations> = {
  en: {
    // Navigation
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Services',
    navGallery: 'Gallery',
    navAcademy: 'Academy',
    navReviews: 'Reviews',
    navContact: 'Contact',
    navBookBtn: 'Book Appointment',
    navAIAssistant: 'Ask AI',

    // Hero Section
    heroBadge: 'Premier Luxury Makeup Studio & Academy',
    heroHeading: 'Unveil Your Royal Bridal Elegance',
    heroSubheading: 'Barabanki\'s most trusted ISO-certified bridal makeup studio & professional academy by Master Artist Deepika.',
    heroBookCTA: 'Book Your Bridal Slot',
    heroWhatsAppCTA: 'WhatsApp Inquiry',

    // Booking Form
    bookingTitle: 'Reserve Your Exclusive Makeup Slot',
    bookingSubtitle: 'Fill in your event details below to instantly lock your date with Master Artist Deepika.',
    labelFullName: 'Your Full Name',
    placeholderFullName: 'e.g. Priya Sharma',
    labelMobile: 'Mobile Number',
    placeholderMobile: '10-digit mobile number',
    labelService: 'Select Makeup Service or Course',
    labelEventType: 'Event Type',
    labelEventDate: 'Event Date',
    labelTimeSlot: 'Preferred Time Slot',
    labelMessage: 'Special Instructions / Venue Notes',
    placeholderMessage: 'Mention venue location, double dupatta, or hair extension requirements...',
    btnConfirmBooking: 'Confirm & Send Booking on WhatsApp',
    msgSuccessTitle: 'Booking Inquiry Ready!',
    msgSuccessDesc: 'Click the button below to send your details directly to Deepika Studio on WhatsApp.',

    // Common UI
    langEnglish: 'English',
    langHindi: 'हिंदी',
    quickInquiry: 'Quick WhatsApp Inquiry',
    directWhatsApp: 'WhatsApp Chat',
    selectLanguage: 'Language / भाषा',
  },
  hi: {
    // Navigation
    navHome: 'मुख्य पृष्ठ',
    navAbout: 'हमारे बारे में',
    navServices: 'सेवाएं एवं दरें',
    navGallery: 'गैलरी',
    navAcademy: 'अकादमी',
    navReviews: 'समीक्षाएं',
    navContact: 'संपर्क करें',
    navBookBtn: 'अपॉइंटमेंट बुक करें',
    navAIAssistant: 'दीपिका AI से पूछें',

    // Hero Section
    heroBadge: 'बाराबंकी का सर्वश्रेष्ठ ब्राइडल मेक-अप स्टूडियो और अकादमी',
    heroHeading: 'अपनी शाही दुल्हन की सुंदरता निखारें',
    heroSubheading: 'मास्टर आर्टिस्ट दीपिका द्वारा संचालित बाराबंकी का सबसे भरोसेमंद 4K HD और एयरब्रश ब्राइडल स्टूडियो।',
    heroBookCTA: 'अपनी तिथि बुक करें',
    heroWhatsAppCTA: 'व्हाट्सएप पूछताछ',

    // Booking Form
    bookingTitle: 'अपना विशेष मेक-अप स्लॉट सुरक्षित करें',
    bookingSubtitle: 'अपनी तिथि और समय लॉक करने के लिए नीचे दिए गए फॉर्म में विवरण भरें।',
    labelFullName: 'आपका पूरा नाम',
    placeholderFullName: 'उदाहरण: प्रिया शर्मा',
    labelMobile: 'मोबाइल नंबर',
    placeholderMobile: '10 अंकों का मोबाइल नंबर',
    labelService: 'मेकअप सेवा या कोर्स चुनें',
    labelEventType: 'कार्यक्रम का प्रकार',
    labelEventDate: 'कार्यक्रम की तिथि',
    labelTimeSlot: 'पसंदीदा समय',
    labelMessage: 'विशेष निर्देश / स्थल का पता',
    placeholderMessage: 'वेन्यू का स्थान, लहंगा/दुपट्टा ड्रेपिंग या हेयर एक्सटेंशन आवश्यकताओं के बारे में लिखें...',
    btnConfirmBooking: 'व्हाट्सएप पर बुकिंग की पुष्टि करें',
    msgSuccessTitle: 'बुकिंग विवरण तैयार है!',
    msgSuccessDesc: 'दीपिका स्टूडियो को सीधे व्हाट्सएप संदेश भेजने के लिए नीचे दिए गए बटन पर क्लिक करें।',

    // Common UI
    langEnglish: 'English',
    langHindi: 'हिंदी',
    quickInquiry: 'व्हाट्सएप पूछताछ',
    directWhatsApp: 'व्हाट्सएप चैट',
    selectLanguage: 'भाषा चुनें',
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_STORAGE_KEY = 'deepika_studio_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'hi') {
      return saved;
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translations[language]
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
