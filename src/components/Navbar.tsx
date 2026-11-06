import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO, RoutePath } from '../data/salonData';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, params?: { category?: string }) => void;
  onOpenBookingModal: (serviceId?: string) => void;
  savedAppointmentsCount: number;
}

const NAV_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Lookbook', path: '/lookbook' },
  { label: 'Blog', path: '/blog' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenBookingModal,
  savedAppointmentsCount,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when the mobile/tablet hamburger drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: RoutePath,
    category?: string
  ) => {
    e.preventDefault();
    onNavigate(path, category ? { category } : undefined);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#140F0C]/95 backdrop-blur-md border-b border-[#C8A97E]/25 shadow-lg'
            : 'bg-[#16110E]/92 backdrop-blur-sm border-b border-[#C8A97E]/15'
        }`}
      >
        <div className="max-w-[1260px] mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 h-[66px] sm:h-[74px]">
          {/* Zone 1: Transparent Official Zakia Rukia Salon & Spa Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Zakia Rukia Salon & Spa Home"
            className="inline-flex items-center shrink-0 transition-opacity hover:opacity-90"
          >
            <img
              src="/assets/aistudio/image_fd6b2183.png"
              alt="Zakia Rukia Salon & Spa"
              className="h-8 sm:h-9 lg:h-9 xl:h-11 w-auto object-contain block"
            />
          </a>

          {/* Zone 2: Desktop Inline Navigation (Visible on lg: 1024px+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center lg:gap-6 xl:gap-8 text-[11px] xl:text-xs uppercase tracking-[0.18em] xl:tracking-[0.2em] font-medium text-[#D5C7B8]"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#DFC39D] font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#DFC39D]'
                      : 'hover:text-[#FAF3E8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Desktop Book CTA (lg:+) OR Clean Icon-Only Hamburger Button (< lg) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBookingModal()}
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16110E] bg-gradient-to-r from-[#DFC39D] via-[#ECD6B6] to-[#C8A97E] rounded-full hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-md"
            >
              {savedAppointmentsCount > 0
                ? `Book Now (${savedAppointmentsCount})`
                : 'Book Appointment'}
            </button>

            {/* Clean Icon-Only Hamburger Button (No 'Menu' text) */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-11 h-11 rounded-full border border-[#DFC39D]/35 bg-[#1E1612]/90 flex items-center justify-center text-[#FAF3E8] hover:border-[#DFC39D] transition-all shrink-0 cursor-pointer"
            >
              <span className="relative w-5 h-3.5 flex flex-col justify-between items-center">
                <span
                  className={`h-[1.5px] bg-[#FAF3E8] rounded-full transition-all duration-300 origin-center ${
                    mobileMenuOpen ? 'w-5 translate-y-[6px] rotate-45 bg-[#DFC39D]' : 'w-5'
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-[#DFC39D] rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? 'w-0 opacity-0' : 'w-5'
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-[#FAF3E8] rounded-full transition-all duration-300 origin-center ${
                    mobileMenuOpen ? 'w-5 -translate-y-[6px] -rotate-45 bg-[#DFC39D]' : 'w-5'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Clean, Spacious, User-Friendly Mobile & Tablet Menu Drawer */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                key="clean-hamburger-drawer"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="lg:hidden fixed inset-x-0 top-[66px] sm:top-[74px] bottom-0 z-50 bg-[#140F0C] border-t border-[#DFC39D]/20 overflow-y-auto"
              >
                <nav
                  aria-label="Mobile Navigation"
                  className="max-w-[460px] mx-auto min-h-full px-8 py-10 flex flex-col justify-between gap-10"
                >
                  {/* Spacious, Uncluttered Navigation Links */}
                  <div className="flex flex-col space-y-2">
                    {NAV_LINKS.map((item, idx) => {
                      const isActive = currentRoute === item.path;
                      return (
                        <motion.a
                          key={item.path}
                          href={item.path}
                          onClick={(e) => handleLinkClick(e, item.path)}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: idx * 0.04 }}
                          className={`py-4 text-center font-serif-display text-2xl sm:text-3xl tracking-wide border-b border-[#261D17] transition-colors ${
                            isActive
                              ? 'text-[#DFC39D] italic font-semibold'
                              : 'text-[#FAF3E8] hover:text-[#DFC39D]'
                          }`}
                        >
                          {item.label}
                        </motion.a>
                      );
                    })}
                  </div>

                  {/* Clean Action Area at Bottom */}
                  <div className="space-y-4 pb-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenBookingModal();
                      }}
                      className="w-full py-4 rounded-full bg-gradient-to-r from-[#DFC39D] via-[#EFE0C6] to-[#C8A97E] text-[#140F0C] text-xs font-semibold uppercase tracking-[0.2em] shadow-xl cursor-pointer"
                    >
                      {savedAppointmentsCount > 0
                        ? `Book Appointment (${savedAppointmentsCount})`
                        : 'Book Appointment'}
                    </button>

                    <a
                      href={`tel:${BUSINESS_INFO.phoneClean}`}
                      className="w-full py-3.5 rounded-full border border-[#DFC39D]/35 text-[#FAF3E8] text-xs font-medium tracking-wider flex items-center justify-center gap-2 hover:bg-[#DFC39D]/10 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#DFC39D]" />
                      <span>Call: {BUSINESS_INFO.phone}</span>
                    </a>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
