import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Check,
  Download,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FULL_SERVICES_MENU,
  IMAGES,
  SERVICE_CATEGORIES,
} from '../data/salonData';
import { filterServicesByCategory } from '../utils/bookingLogic';
import { LuxuryImage } from '../components/LuxuryImage';

interface ServicesPageProps {
  initialCategory?: string;
  onOpenBookingModal: (serviceId?: string) => void;
}

const SHORT_SERVICE_SUMMARY: Record<string, { cleanTitle: string; shortDesc: string }> = {
  'bridal-barat-signature': {
    cleanTitle: 'Signature Barat Bridal Makeup',
    shortDesc: 'Long-lasting HD bridal base, eye makeup, silk lashes, hair styling & dupatta setting.',
  },
  'bridal-walima-dewy': {
    cleanTitle: 'Walima Soft Glow Bridal',
    shortDesc: 'Fresh, dewy glass-skin bridal look with soft shimmer eyes and vintage waves.',
  },
  'bridal-nikah-engagement': {
    cleanTitle: 'Nikah, Mayun & Engagement Look',
    shortDesc: 'Soft, natural glow with custom eye blending, hair styling, and dupatta pinning.',
  },
  'bridal-royal-complete': {
    cleanTitle: '2-Day Barat + Walima Bridal Package',
    shortDesc: 'Complete 2-day bridal makeover plus pre-bridal glow facial, full wax & mani-pedi.',
  },
  'party-hd-glam': {
    cleanTitle: 'Signature Evening Party Makeup',
    shortDesc: 'Flawless party makeup with lashes and your choice of curls, blow-dry, or bun.',
  },
  'party-soft-glam': {
    cleanTitle: 'Soft No-Makeup Glow & Hair',
    shortDesc: 'Light, natural skin finish with soft blush, feathered brows, and bouncy waves.',
  },
  'party-daytime-express': {
    cleanTitle: 'Daytime / High-Tea Party Look',
    shortDesc: 'Fresh daytime makeup and quick hair styling for dinners, dholkis, and Eid.',
  },
  'hair-balayage-luxury': {
    cleanTitle: 'French Balayage & Hair Color',
    shortDesc: 'Damage-free caramel or honey highlights with bond protection and glossy blow-dry.',
  },
  'hair-keratin-botox': {
    cleanTitle: 'Brazilian Keratin & Hair Botox',
    shortDesc: 'Smooth, frizz-free, silky hair for up to 5 months with deep protein care.',
  },
  'hair-cut-blowdry': {
    cleanTitle: 'Layer Haircut & Volume Blow-Dry',
    shortDesc: 'Face-framing layers or trim with a relaxing wash and bouncy blow-dry.',
  },
  'skin-hydra-platinum': {
    cleanTitle: 'Platinum Hydra-Glow Facial',
    shortDesc: 'Deep pore cleansing and hydrating facial for instant glass-skin glow.',
  },
  'skin-janssen-brightening': {
    cleanTitle: 'Janssen Bridal Brightening Facial',
    shortDesc: 'Soothing German Janssen facial to remove tan and brighten dull skin.',
  },
  'nails-gel-couture': {
    cleanTitle: 'Spa Mani-Pedi & Gel Nails',
    shortDesc: 'Relaxing hand and foot spa with scrub, massage, and long-wear gel polish.',
  },
  'grooming-hygiene-wax': {
    cleanTitle: 'Full Body Rica Wax & Threading',
    shortDesc: 'Gentle Italian Rica fruit waxing for smooth skin plus eyebrow shaping.',
  },
};

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialCategory = 'all',
  onOpenBookingModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const filteredServices = filterServicesByCategory(
    FULL_SERVICES_MENU,
    selectedCategory,
    searchQuery
  );

  const handleDownloadTariff = () => {
    const lines = [
      'ZAKIA RUKIA SALON (TARIQ ROAD) — PRICE MENU',
      `Address: ${BUSINESS_INFO.address}`,
      `Phone / WhatsApp: ${BUSINESS_INFO.phone}`,
      '=============================================================',
      '',
      ...FULL_SERVICES_MENU.map(
        (s) => `• ${s.name} — ${s.priceDisplay} (${s.duration})`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Zakia-Rukia-Salon-Menu.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedNotice(true);
  };

  return (
    <div className="space-y-20 lg:space-y-24 pb-24">
      {/* Animated Luxury Header Banner */}
      <section className="relative bg-[#15100D] text-[#FAF7F2] py-20 lg:py-26 px-6 overflow-hidden border-b border-[#2E251F]">
        <div className="absolute inset-0 opacity-28 pointer-events-none">
          <img
            src={IMAGES.bridalPortrait}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(18, 13, 9, 0.95) 0%, rgba(18, 13, 9, 0.78) 55%, rgba(18, 13, 9, 0.88) 100%)',
            }}
          />
        </div>

        <div className="max-w-[1240px] mx-auto relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#DFC39D] font-semibold">
              <span className="w-10 h-[1.5px] bg-[#DFC39D] inline-block" aria-hidden="true" />
              <span>Our Salon Menu · Tariq Road</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F2] leading-[1.05]">
              Services &amp;{' '}
              <span className="italic font-semibold text-[#DFC39D]">Bridal Packages</span>
            </h1>

            <p className="text-base text-[#D8CBB8] leading-relaxed max-w-xl">
              Simple, transparent prices for bridal makeup, party styling, hair care, facials, and
              nails.
            </p>
          </motion.div>

          {/* Rotating Gold ZR Seal */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="hidden sm:flex w-24 h-24 rounded-full bg-[#18120E] border border-[#DFC39D]/65 items-center justify-center p-2 shadow-2xl shrink-0"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <path
                  id="servicesSealPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text fill="#DFC39D" fontSize="8.2" fontWeight="600" letterSpacing="2">
                <textPath href="#servicesSealPath" startOffset="0%">
                  ZAKIA RUKIA · TARIQ ROAD ·
                </textPath>
              </text>
              <text
                x="50"
                y="55"
                textAnchor="middle"
                fill="#FAF3E8"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontStyle="italic"
                fontWeight="700"
                fontSize="20"
              >
                ZR
              </text>
            </svg>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-6 space-y-14">
        {/* Clean Category Tabs + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#E5DEC9]">
          <div
            role="tablist"
            aria-label="Service Categories"
            className="flex flex-wrap items-center gap-2 p-2 bg-[#EFE9DF] rounded-2xl"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#18120E] text-[#FAF7F2] shadow-md'
                      : 'text-[#5A5047] hover:text-[#1C1815]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#7A6857] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Search salon services"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search service..."
              className="w-full pl-11 pr-4 py-3 text-xs rounded-full bg-white border border-[#D8CEBE] text-[#1C1815] focus:outline-none focus:border-[#8C6239]"
            />
          </div>
        </div>

        {/* Spacious 2-Column Animated Service Cards */}
        {filteredServices.length === 0 ? (
          <div className="p-14 rounded-3xl bg-[#F4EFE6] border border-[#E5DEC9] text-center space-y-4">
            <p className="font-serif-display text-2xl text-[#1C1815]">
              No matching service found for “{searchQuery}”
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-3 text-xs font-semibold bg-[#18120E] text-[#FAF7F2] rounded-full cursor-pointer"
            >
              Show All Services
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-9 lg:gap-10">
            {filteredServices.map((service, idx) => {
              const isExpanded = expandedServiceId === service.id;
              const isHovered = hoveredId === service.id;
              const shortInfo = SHORT_SERVICE_SUMMARY[service.id] || {
                cleanTitle: service.name,
                shortDesc: service.description,
              };

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 28, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: (idx % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative rounded-3xl bg-[#FAF7F2] border border-[#E3DAC8] hover:border-[#C8A97E] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#1D1510]">
                      <LuxuryImage
                        src={service.image}
                        alt={shortInfo.cleanTitle}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        hoverZoom={true}
                      />

                      {/* Shimmer Sweep on Hover */}
                      <motion.div
                        aria-hidden="true"
                        initial={{ left: '-45%', opacity: 0 }}
                        animate={{
                          left: isHovered ? '130%' : '-45%',
                          opacity: isHovered ? [0, 0.8, 0] : 0,
                        }}
                        transition={{ duration: 0.95, ease: 'easeInOut' }}
                        className="pointer-events-none absolute inset-y-0 w-24 -skew-x-24 z-10"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,244,224,0.36) 50%, rgba(255,255,255,0) 100%)',
                        }}
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E0A]/60 via-transparent to-transparent" />
                    </div>

                    <div className="p-8 sm:p-9 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8C6239] font-semibold uppercase tracking-[0.18em]">
                        <span>{service.categoryLabel}</span>
                        <span>{service.duration}</span>
                      </div>

                      <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1C1815] group-hover:text-[#8C6239] transition-colors">
                        {shortInfo.cleanTitle}
                      </h2>

                      <p className="text-sm sm:text-base text-[#5A5047] leading-relaxed pt-1">
                        {shortInfo.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="px-8 sm:px-9 py-5 border-t border-[#ECE4D7] flex flex-wrap items-center justify-between gap-4 bg-[#FAF7F2]">
                      <div>
                        <span className="text-xs text-[#7A6857] block">Price</span>
                        <span className="text-xl font-serif-display font-bold text-[#1C1815]">
                          {service.priceDisplay}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setExpandedServiceId(isExpanded ? null : service.id)
                          }
                          className="inline-flex items-center gap-1 px-4 py-2.5 text-xs font-semibold text-[#1C1815] bg-[#EFE8DC] rounded-full hover:bg-[#E4DAC8] transition-colors cursor-pointer"
                        >
                          {isExpanded ? 'Hide' : 'Details'}
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenBookingModal(service.id)}
                          className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] bg-[#18120E] rounded-full hover:bg-[#8C6239] transition-colors cursor-pointer"
                        >
                          <span>Book Now</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-8 sm:px-9 py-6 bg-[#F3EDE2] border-t border-[#E0D6C3]">
                        <ul className="space-y-2.5">
                          {service.includes.map((inc) => (
                            <li
                              key={inc}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1C1815]"
                            >
                              <Check className="w-4 h-4 text-[#8C6239] shrink-0 mt-0.5" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Bottom Expanding Gold Line */}
                  <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C8A97E] via-[#8C6239] to-[#E13748] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Clean Bottom Download & WhatsApp Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="p-10 sm:p-14 rounded-3xl bg-[#16100C] border border-[#C8A97E]/45 text-[#FAF7F2] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl"
        >
          <div className="space-y-2 max-w-xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[#DFC39D] font-semibold">
              Bridal &amp; Party Packages
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-normal">
              Need Help Choosing Your{' '}
              <span className="italic font-semibold text-[#DFC39D]">Bridal Package?</span>
            </h2>
            <p className="text-sm sm:text-base text-[#D2C5B5]">
              Download our price list or message us on WhatsApp for custom bridal bookings.
            </p>
            {downloadedNotice && (
              <p className="text-xs text-[#DFC39D] pt-1">✓ Price list downloaded.</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={handleDownloadTariff}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#181411] bg-[#DFC39D] rounded-full hover:bg-[#EAD2B3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Price List
            </button>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF5EE] bg-[#241B15] border border-[#DFC39D]/60 rounded-full hover:bg-[#DFC39D] hover:text-[#16100C] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC39D]" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
