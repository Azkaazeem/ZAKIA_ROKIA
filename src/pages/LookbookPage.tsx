import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Maximize2, ArrowRight } from 'lucide-react';
import { IMAGES, LOOKBOOK_ITEMS, LookbookItem } from '../data/salonData';
import { filterLookbookItems } from '../utils/bookingLogic';
import { LuxuryImage } from '../components/LuxuryImage';

interface LookbookPageProps {
  onOpenBookingModal: (serviceId?: string) => void;
}

const GALLERY_TABS = ['All', 'Bridal', 'Party Looks', 'Hair', 'Skincare', 'Salon Tour'] as const;

const SIMPLE_LOOKBOOK_COPY: Record<string, { shortTitle: string; shortTag: string }> = {
  'lb-1': {
    shortTitle: 'Royal Barat Bridal Look',
    shortTag: 'HD Bridal Glow & Double Dupatta',
  },
  'lb-2': {
    shortTitle: 'Evening Party Makeup & Waves',
    shortTag: 'Soft Smokey Eyes & Bouncy Curls',
  },
  'lb-3': {
    shortTitle: 'Tariq Road Salon Lounge',
    shortTag: 'Peaceful Women-Only Bridal Suites',
  },
  'lb-4': {
    shortTitle: 'Honey-Caramel French Balayage',
    shortTag: 'Damage-Free Hair Color & Shine',
  },
  'lb-5': {
    shortTitle: 'Platinum Hydra-Glow Facial',
    shortTag: 'Fresh, Radiant Bridal Skin Prep',
  },
  'lb-6': {
    shortTitle: 'Bridal Gel Nails & Manicure',
    shortTag: 'Pearl Rose Finish & Spa Care',
  },
};

export const LookbookPage: React.FC<LookbookPageProps> = ({ onOpenBookingModal }) => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<LookbookItem | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleItems = filterLookbookItems(LOOKBOOK_ITEMS, activeTab);

  return (
    <div className="space-y-20 lg:space-y-24 pb-24">
      {/* Animated Luxury Header Banner */}
      <section className="relative bg-[#15100D] text-[#FAF7F2] py-20 lg:py-26 px-6 overflow-hidden border-b border-[#2E251F]">
        <div className="absolute inset-0 opacity-28 pointer-events-none">
          <img
            src={IMAGES.partyHairBalayage}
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
              <span>Our Work · Zakia Rukia Salon</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F2] leading-[1.05]">
              Bridal &amp; Salon{' '}
              <span className="italic font-semibold text-[#DFC39D]">Lookbook</span>
            </h1>

            <p className="text-base text-[#D8CBB8] leading-relaxed max-w-xl">
              Explore our bridal makeovers, party styling, hair color, and peaceful Tariq Road
              salon rooms.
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
                  id="lookbookSealPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text fill="#DFC39D" fontSize="8.2" fontWeight="600" letterSpacing="2">
                <textPath href="#lookbookSealPath" startOffset="0%">
                  BRIDAL PORTFOLIO · PECHS ·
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
        {/* Clean Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E5DEC9]">
          <div
            role="tablist"
            aria-label="Lookbook Categories"
            className="flex flex-wrap items-center gap-2 p-2 bg-[#EFE9DF] rounded-2xl"
          >
            {GALLERY_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#18120E] text-[#FAF7F2] shadow-md'
                      : 'text-[#5A5047] hover:text-[#1C1815]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Responsive 1 -> 2 -> 3 Column Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleItems.map((item, idx) => {
            const isHovered = hoveredId === item.id;
            const copy = SIMPLE_LOOKBOOK_COPY[item.id] || {
              shortTitle: item.title,
              shortTag: item.subtitle,
            };

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] hover:border-[#C8A97E] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <LuxuryImage
                    src={item.image}
                    alt={copy.shortTitle}
                    containerClassName="relative aspect-[16/10] overflow-hidden bg-[#1D1510]"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    hoverZoom={true}
                  />

                  {/* Shimmer Sweep on Hover */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ left: '-45%', opacity: 0 }}
                    animate={{
                      left: isHovered ? '130%' : '-45%',
                      opacity: isHovered ? [0, 0.85, 0] : 0,
                    }}
                    transition={{ duration: 0.95, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 w-24 -skew-x-24 z-10"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,244,224,0.38) 50%, rgba(255,255,255,0) 100%)',
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`View ${copy.shortTitle}`}
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4 cursor-pointer z-20"
                  >
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#18120E]/90 border border-[#DFC39D]/55 text-xs text-[#FAF5EE]">
                      <Maximize2 className="w-3.5 h-3.5 text-[#DFC39D]" />
                      View Photo
                    </span>
                  </button>
                </div>

                <div className="p-5 sm:p-6 space-y-2 flex-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C6239] font-semibold">
                    {item.category}
                  </p>
                  <h2 className="font-serif-display text-xl lg:text-2xl font-semibold text-[#1C1815] group-hover:text-[#8C6239] transition-colors leading-snug">
                    {copy.shortTitle}
                  </h2>
                  <p className="text-sm text-[#5A5047] line-clamp-2">{copy.shortTag}</p>
                </div>

                <div className="relative px-5 sm:px-6 py-4 border-t border-[#ECE4D7] flex items-center justify-between gap-2 bg-[#FAF7F2]">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E5A48] hover:text-[#1C1815] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Full Photo
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenBookingModal(item.serviceId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1815] group-hover:text-[#8C6239] transition-colors cursor-pointer"
                  >
                    <span>Book Look</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C8A97E] via-[#8C6239] to-[#E13748] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Luxury Dark Espresso & Champagne-Gold Lightbox Modal */}
        {lightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#16110E] border border-[#DFC39D]/55 text-[#FAF5EE] overflow-hidden shadow-2xl my-8"
            >
              <div className="relative aspect-[16/10] bg-[#181411] overflow-hidden">
                <motion.img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16110E] via-transparent to-transparent" />
                <button
                  type="button"
                  aria-label="Close lightbox"
                  onClick={() => setLightboxItem(null)}
                  className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#16100C]/85 border border-[#DFC39D]/55 text-[#FAF5EE] hover:bg-[#DFC39D] hover:text-[#16100C] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-8 sm:p-10 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs text-[#DFC39D] font-semibold uppercase tracking-[0.24em]">
                    {lightboxItem.category}
                  </p>
                  <h3
                    id="lightbox-title"
                    className="font-serif-display text-3xl sm:text-4xl font-normal text-[#FAF7F2]"
                  >
                    {SIMPLE_LOOKBOOK_COPY[lightboxItem.id]?.shortTitle || lightboxItem.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#D4C7B8] leading-relaxed pt-1">
                    {SIMPLE_LOOKBOOK_COPY[lightboxItem.id]?.shortTag || lightboxItem.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-4 pt-5 border-t border-[#DFC39D]/20">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B7A6] hover:text-[#FAF5EE] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const serviceId = lightboxItem.serviceId;
                      setLightboxItem(null);
                      onOpenBookingModal(serviceId);
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#16110E] bg-gradient-to-r from-[#DFC39D] via-[#F2E2C8] to-[#C8A97E] rounded-full hover:brightness-105 transition-all cursor-pointer shadow-lg"
                  >
                    <span>Book This Look</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};
