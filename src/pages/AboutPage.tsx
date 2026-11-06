import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Check, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BRANCHES,
  BUSINESS_INFO,
  IMAGES,
  RoutePath,
} from '../data/salonData';

interface AboutPageProps {
  onNavigate: (route: RoutePath) => void;
  onOpenBookingModal: (serviceId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBookingModal }) => {
  const [selectedBranchId, setSelectedBranchId] = useState<string>('branch-tariq-road');

  const activeBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];

  return (
    <div className="space-y-24 lg:space-y-28 pb-24">
      {/* Animated Luxury Header Banner */}
      <section className="relative bg-[#15100D] text-[#FAF7F2] py-20 lg:py-26 px-6 overflow-hidden border-b border-[#2E251F]">
        <div className="absolute inset-0 opacity-28 pointer-events-none">
          <img
            src={IMAGES.heroSalon}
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
              <span>About Zakia Rukia Salon</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F2] leading-[1.05]">
              Where Elegance Meets{' '}
              <span className="italic font-semibold text-[#DFC39D]">Artistry</span>
            </h1>

            <p className="text-base text-[#D8CBB8] leading-relaxed max-w-xl">
              A peaceful, women-owned beauty salon in Karachi trusted by thousands of brides and
              families.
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
                  id="aboutSealPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text fill="#DFC39D" fontSize="8.2" fontWeight="600" letterSpacing="2">
                <textPath href="#aboutSealPath" startOffset="0%">
                  WOMEN-OWNED · SINCE 2014 ·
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

      <div className="max-w-[1240px] mx-auto px-6 space-y-24">
        {/* Spacious 2-Column Story + Arched Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#8C6239] font-semibold">
              Our Story · PECHS Block 2
            </p>

            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1815] leading-tight">
              Natural Glow &amp;{' '}
              <span className="italic font-semibold text-[#8C6239]">Personal Care</span>
            </h2>

            <p className="text-base text-[#5A5047] leading-relaxed">
              Located at Bungalow 187/J in PECHS Block 2 near Tariq Road,{' '}
              <strong className="text-[#1C1815]">{BUSINESS_INFO.shortName}</strong> was created so
              every bride and guest enjoys a calm, unhurried makeover with senior women artists.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBookingModal('bridal-barat-signature')}
                className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] bg-[#18120E] rounded-full hover:bg-[#8C6239] transition-colors cursor-pointer"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1815] border border-[#1C1815] rounded-full hover:bg-[#18120E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3.2] rounded-3xl overflow-hidden border border-[#D8CBB8] shadow-2xl">
              <img
                src={IMAGES.heroSalon}
                alt="Zakia Rukia Salon Tariq Road"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Responsive 1 -> 2 -> 3 Column Highlights Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              stat: '4.7 ★',
              title: 'Tariq Road Flagship',
              desc: 'Loved by brides across PECHS, Clifton, and Bahadurabad.',
            },
            {
              stat: '7,600+',
              title: 'Happy Client Reviews',
              desc: 'Across our 3 branches in Tariq Road, North Nazimabad & Johar.',
            },
            {
              stat: '100%',
              title: 'Women-Only Privacy',
              desc: 'Comfortable private bridal dressing rooms and spotless hygiene.',
            },
          ].map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] space-y-2.5 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
            >
              <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#8C6239] block">
                {card.stat}
              </span>
              <h3 className="font-serif-display text-xl lg:text-2xl font-semibold text-[#1C1815]">
                {card.title}
              </h3>
              <p className="text-sm text-[#5A5047] leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Branch Selector */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.26em] text-[#8C6239] font-semibold">
                Our Locations
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-[#1C1815]">
                3 Branches in <span className="italic font-semibold text-[#8C6239]">Karachi</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Karachi Branches"
              className="flex flex-wrap items-center gap-2 p-2 bg-[#EFE9DF] rounded-2xl"
            >
              {BRANCHES.map((branch) => {
                const active = branch.id === selectedBranchId;
                return (
                  <button
                    key={branch.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setSelectedBranchId(branch.id)}
                    className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#18120E] text-[#FAF7F2] shadow-md'
                        : 'text-[#5A5047] hover:text-[#1C1815]'
                    }`}
                  >
                    {branch.name.replace(' (Flagship)', '')}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeBranch.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="p-9 sm:p-12 rounded-3xl bg-[#16100C] border border-[#C8A97E]/45 text-[#FAF7F2] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl"
          >
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs text-[#DFC39D] uppercase tracking-[0.22em] font-semibold">
                {activeBranch.rating} · {activeBranch.reviewsCount}
              </span>

              <h3 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#FAF7F2]">
                {activeBranch.name}
              </h3>

              <div className="space-y-3 text-sm sm:text-base text-[#D6C9B8]">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#DFC39D] shrink-0 mt-1" />
                  <span>{activeBranch.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#DFC39D] shrink-0" />
                  <span>{activeBranch.phone}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#DFC39D] shrink-0" />
                  <span>{activeBranch.hours}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 rounded-2xl bg-[#221A14] border border-[#362B22] space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#DFC39D] font-semibold">
                Available Services
              </p>
              <ul className="space-y-3">
                {activeBranch.specialties.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5 text-sm text-[#FAF7F2]">
                    <Check className="w-4 h-4 text-[#DFC39D] shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#362B22] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBookingModal()}
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#181411] bg-[#DFC39D] rounded-full hover:bg-[#EAD2B3] transition-colors cursor-pointer"
                >
                  Book Here
                </button>
                <a
                  href={activeBranch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#DFC39D] hover:underline"
                >
                  Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};
