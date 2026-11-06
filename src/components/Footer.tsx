import React from 'react';
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, RoutePath } from '../data/salonData';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
  onOpenBookingModal: (serviceId?: string) => void;
}

const SIMPLE_BRANCHES = [
  {
    id: 'branch-tariq-road',
    name: 'Tariq Road (Flagship)',
    area: 'Bungalow 187/J, PECHS Block 2',
    rating: '4.7 ★',
    isFlagship: true,
    mapUrl: BUSINESS_INFO.googleMapsUrl,
  },
  {
    id: 'branch-north',
    name: 'North Nazimabad',
    area: 'Block H, Near Five Star Chowrangi',
    rating: '4.8 ★',
    isFlagship: false,
    mapUrl: BUSINESS_INFO.googleMapsUrl,
  },
  {
    id: 'branch-johar',
    name: 'Gulistan-e-Johar',
    area: 'Block 15, Main University Road',
    rating: '4.7 ★',
    isFlagship: false,
    mapUrl: BUSINESS_INFO.googleMapsUrl,
  },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBookingModal }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#16110E] text-[#EAE2D7] border-t border-[#2E251F]">
      {/* Spacious Branch Locator Strip */}
      <div className="max-w-[1240px] mx-auto px-6 pt-20 pb-16 border-b border-[#2E251F]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.24em] uppercase text-[#DFC39D]">Karachi Locations</p>
            <h2 className="font-serif-display text-3xl md:text-4xl font-normal text-[#FAF7F2]">
              Our Salon Branches
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenBookingModal()}
            className="self-start md:self-auto px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] bg-[#DFC39D] text-[#16110E] rounded-full hover:bg-[#EAD2B3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Appointment
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SIMPLE_BRANCHES.map((branch) => (
            <div
              key={branch.id}
              className={`p-6 sm:p-7 rounded-2xl border transition-colors flex flex-col justify-between gap-5 ${
                branch.isFlagship
                  ? 'bg-[#221A15] border-[#DFC39D]/55'
                  : 'bg-[#1C1612] border-[#2E251F]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif-display text-xl lg:text-2xl font-semibold text-[#FAF7F2]">
                    {branch.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#DFC39D] bg-[#140F0C] px-3 py-1 rounded-full border border-[#DFC39D]/30 shrink-0">
                    {branch.rating}
                  </span>
                </div>
                <p className="text-sm text-[#C4B7A6]">{branch.area}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-[#D6C9B8] pt-4 border-t border-[#2E251F]">
                <span>{BUSINESS_INFO.phone}</span>
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#DFC39D] hover:underline whitespace-nowrap shrink-0"
                >
                  Directions <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spacious Main Footer Grid */}
      <div className="max-w-[1240px] mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
        <div className="md:col-span-5 space-y-5">
          <img
            src="/assets/aistudio/image_fd6b2183.png"
            alt="Zakia Rukia Salon & Spa"
            className="h-14 w-auto object-contain"
            style={{ mixBlendMode: 'screen' }}
          />
          <p className="text-base text-[#C4B7A6] max-w-sm leading-relaxed">
            Bridal makeup, hair styling, and glowing skin care in a peaceful, women-only salon.
          </p>
        </div>

        <div className="md:col-span-3 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC39D]">
            Quick Links
          </p>
          <ul className="space-y-3.5 text-sm text-[#C4B7A6]">
            <li>
              <a
                href="/"
                onClick={(e) => handleNav(e, '/')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/services"
                onClick={(e) => handleNav(e, '/services')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="/lookbook"
                onClick={(e) => handleNav(e, '/lookbook')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Lookbook
              </a>
            </li>
            <li>
              <a
                href="/blog"
                onClick={(e) => handleNav(e, '/blog')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Beauty Tips
              </a>
            </li>
            <li>
              <a
                href="/about"
                onClick={(e) => handleNav(e, '/about')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC39D]">
            Visit Tariq Road Branch
          </p>
          <div className="space-y-4 text-sm text-[#C4B7A6]">
            <p className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#DFC39D] shrink-0 mt-1" />
              <span>Bungalow 187/J, PECHS Block 2, Tariq Road, Karachi</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#DFC39D] shrink-0" />
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                {BUSINESS_INFO.phone}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#DFC39D] shrink-0" />
              <span>Daily: 11:00 AM – 8:30 PM</span>
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-medium text-[#DFC39D]">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              WhatsApp
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Instagram
            </a>
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Facebook
            </a>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Maps
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2E251F] py-8 px-6 text-xs text-[#9A8D7F]">
        <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Zakia Rukia Salon &amp; Spa</p>
          <p>PECHS Block 2, Tariq Road, Karachi</p>
        </div>
      </div>
    </footer>
  );
};
