import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Academy } from './components/Academy';
import { Testimonials } from './components/Testimonials';
import { BookingSection } from './components/BookingSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingAIButton } from './components/FloatingAIButton';
import { AIChatModal } from './components/AIChatModal';
import { LogoManagerModal } from './components/LogoManagerModal';
import { AdminTopBar } from './components/AdminTopBar';
import { AdminAuthModal } from './components/AdminAuthModal';
import { SyncStatusModal } from './components/SyncStatusModal';
import { GoldDivider } from './components/GoldDivider';
import { TieredComparisonTable } from './components/TieredComparisonTable';
import { BackToTop } from './components/BackToTop';
import { PageEndPromptToast } from './components/PageEndPromptToast';
import { JsonLdSchema } from './components/JsonLdSchema';
import { DynamicDocumentTitle } from './components/DynamicDocumentTitle';
import { ReferralBanner } from './components/ReferralBanner';
import { FAQ } from './components/FAQ';
import { ExitIntentModal } from './components/ExitIntentModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { playClickSound, playModalOpenSound } from './utils/soundEffects';
import { initCrossDeviceSync } from './utils/imageStorage';

function AppContent() {
  const { isAdmin } = useAdmin();

  React.useEffect(() => {
    initCrossDeviceSync();
  }, []);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string>('');
  const [isAIChatOpen, setIsAIChatOpen] = useState<boolean>(false);
  const [isLogoManagerOpen, setIsLogoManagerOpen] = useState<boolean>(false);
  const [isSyncStatusOpen, setIsSyncStatusOpen] = useState<boolean>(false);
  const [aiInitialQuery, setAiInitialQuery] = useState<string>('');

  const handleOpenBooking = (serviceName?: string) => {
    playClickSound();
    if (serviceName) {
      setSelectedServiceForBooking(serviceName);
    }
    const bookingElem = document.getElementById('booking');
    if (bookingElem) {
      bookingElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenAIChat = (query?: string) => {
    playModalOpenSound();
    if (query) {
      setAiInitialQuery(query);
    }
    setIsAIChatOpen(true);
  };

  const handleClaimExitDiscount = (code: string) => {
    localStorage.setItem('deepika_applied_referral_code', code);
    handleOpenBooking();
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-amber-400 selection:text-neutral-950 overflow-x-hidden">
      {/* Dynamic JSON-LD Structured Data Schema for Google Search Indexing */}
      <JsonLdSchema />

      {/* Dynamic Document Title Observer & Retention Manager */}
      <DynamicDocumentTitle />

      {/* Owner Admin Mode Notification Bar (Visible only to Admin) */}
      <AdminTopBar
        onOpenLogoManager={() => {
          playModalOpenSound();
          setIsLogoManagerOpen(true);
        }}
        onOpenSyncStatus={() => {
          playModalOpenSound();
          setIsSyncStatusOpen(true);
        }}
      />

      {/* Incoming Referral Link Offer Banner */}
      <ReferralBanner onBookNow={() => handleOpenBooking()} />

      {/* Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Navigation Header */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenAIChat={handleOpenAIChat}
        onOpenLogoManager={
          isAdmin
            ? () => {
                playModalOpenSound();
                setIsLogoManagerOpen(true);
              }
            : undefined
        }
        onOpenSyncStatus={
          isAdmin
            ? () => {
                playModalOpenSound();
                setIsSyncStatusOpen(true);
              }
            : undefined
        }
      />

      <main>
        {/* Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onOpenAIChat={handleOpenAIChat}
        />

        <GoldDivider variant="crown" />

        {/* About Master Artist & Studio */}
        <About
          onOpenBooking={() => handleOpenBooking()}
        />

        <GoldDivider variant="sparkle" />

        {/* Verified Services & Pricing */}
        <Services
          onOpenBooking={handleOpenBooking}
          onOpenAIChat={handleOpenAIChat}
        />

        <GoldDivider variant="crown" />

        {/* Tiered Comparison Table */}
        <TieredComparisonTable
          onOpenBooking={handleOpenBooking}
          onOpenAIChat={handleOpenAIChat}
        />

        <GoldDivider variant="simple" />

        {/* Real Client Photo Gallery System */}
        <Gallery />

        <GoldDivider variant="crown" />

        {/* Professional Academy & Certification Courses */}
        <Academy
          onOpenBooking={handleOpenBooking}
          onOpenAIChat={handleOpenAIChat}
        />

        <GoldDivider variant="crown" />

        {/* Genuine Testimonials */}
        <Testimonials />

        <GoldDivider variant="crown" />

        {/* Frequently Asked Questions & Studio Policies */}
        <FAQ
          onOpenBooking={handleOpenBooking}
          onOpenAIChat={handleOpenAIChat}
        />

        <GoldDivider variant="sparkle" />

        {/* Appointment Booking Section */}
        <BookingSection
          preselectedService={selectedServiceForBooking}
        />

        <GoldDivider variant="simple" />

        {/* Contact & Google Maps */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Deepika AI Button */}
      <FloatingAIButton
        onClick={() => handleOpenAIChat()}
      />

      {/* Back To Top Floating Trigger */}
      <BackToTop />

      {/* Page End Booking Prompt Toast Notification */}
      <PageEndPromptToast onOpenBooking={handleOpenBooking} />

      {/* Deepika AI Consultation Modal */}
      <AIChatModal
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        initialQuery={aiInitialQuery}
      />

      {/* Exit Intent Offer Modal */}
      <ExitIntentModal onClaimDiscount={handleClaimExitDiscount} />

      {/* Studio Logo Customizer Modal (Admin Only) */}
      <LogoManagerModal
        isOpen={isLogoManagerOpen}
        onClose={() => setIsLogoManagerOpen(false)}
      />

      {/* Sync Status & CDN Cache Dashboard Modal (Admin Only) */}
      <SyncStatusModal
        isOpen={isSyncStatusOpen}
        onClose={() => setIsSyncStatusOpen(false)}
      />

      {/* Owner Admin Authentication Modal */}
      <AdminAuthModal />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary fallbackTitle="Deepika Studio Application">
      <ThemeProvider>
        <LanguageProvider>
          <AdminProvider>
            <AppContent />
          </AdminProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
