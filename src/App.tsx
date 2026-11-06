/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { RoutePath } from './data/salonData';
import { ConfirmedAppointment, normalizeRoute, shouldSkipIntroLoader } from './utils/bookingLogic';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { IntroLoader } from './components/IntroLoader';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { LookbookPage } from './pages/LookbookPage';
import { BlogPage } from './pages/BlogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(
    () => !shouldSkipIntroLoader(window.location.search)
  );
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [modalServiceId, setModalServiceId] = useState<string | undefined>(undefined);
  const [activeArticleId, setActiveArticleId] = useState<string | undefined>(undefined);
  const [activeServiceCategory, setActiveServiceCategory] = useState<string | undefined>(undefined);
  const [savedAppointments, setSavedAppointments] = useState<ConfirmedAppointment[]>([]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (
    route: RoutePath,
    params?: { articleId?: string; category?: string }
  ) => {
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setActiveArticleId(params?.articleId);
    setActiveServiceCategory(params?.category);
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookingModal = (serviceId?: string) => {
    setModalServiceId(serviceId);
    setBookingModalOpen(true);
  };

  const handleConfirmAppointment = (appointment: ConfirmedAppointment) => {
    setSavedAppointments((prev) => [appointment, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1815]">
      {showIntro && <IntroLoader onComplete={() => setShowIntro(false)} />}

      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenBookingModal={handleOpenBookingModal}
        savedAppointmentsCount={savedAppointments.length}
      />

      <main className="flex-1">
        {currentRoute === '/' && (
          <HomePage
            isIntroActive={showIntro}
            onNavigate={handleNavigate}
            onOpenBookingModal={handleOpenBookingModal}
          />
        )}

        {currentRoute === '/services' && (
          <ServicesPage
            initialCategory={activeServiceCategory}
            onOpenBookingModal={handleOpenBookingModal}
          />
        )}

        {currentRoute === '/lookbook' && (
          <LookbookPage onOpenBookingModal={handleOpenBookingModal} />
        )}

        {currentRoute === '/blog' && (
          <BlogPage
            initialArticleId={activeArticleId}
            onOpenBookingModal={handleOpenBookingModal}
          />
        )}

        {currentRoute === '/about' && (
          <AboutPage
            onNavigate={(route) => handleNavigate(route)}
            onOpenBookingModal={handleOpenBookingModal}
          />
        )}

        {currentRoute === '/contact' && (
          <ContactPage
            savedAppointments={savedAppointments}
            onConfirmAppointment={handleConfirmAppointment}
          />
        )}
      </main>

      <Footer
        onNavigate={(route) => handleNavigate(route)}
        onOpenBookingModal={handleOpenBookingModal}
      />

      <FloatingWhatsApp />

      <BookingModal
        isOpen={bookingModalOpen}
        initialServiceId={modalServiceId}
        onClose={() => setBookingModalOpen(false)}
        onConfirmAppointment={handleConfirmAppointment}
      />
    </div>
  );
}
