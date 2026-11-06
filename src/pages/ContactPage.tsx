import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Calendar,
} from 'lucide-react';
import {
  BRANCHES,
  BUSINESS_INFO,
  FULL_SERVICES_MENU,
  IMAGES,
  TIME_SLOTS,
} from '../data/salonData';
import {
  BookingFormInput,
  ConfirmedAppointment,
  createConfirmedAppointment,
  validateBookingForm,
} from '../utils/bookingLogic';

interface ContactPageProps {
  savedAppointments: ConfirmedAppointment[];
  onConfirmAppointment: (appointment: ConfirmedAppointment) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  savedAppointments,
  onConfirmAppointment,
}) => {
  const [formData, setFormData] = useState<BookingFormInput>({
    fullName: '',
    whatsappNumber: '',
    serviceId: 'bridal-barat-signature',
    branchId: 'branch-tariq-road',
    preferredDate: '2026-11-22',
    timeSlot: TIME_SLOTS[1],
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormInput, string>>>({});
  const [latestConfirmation, setLatestConfirmation] = useState<ConfirmedAppointment | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const seed = 2040 + savedAppointments.length + 1;
    const confirmed = createConfirmedAppointment(formData, seed);
    setLatestConfirmation(confirmed);
    onConfirmAppointment(confirmed);
  };

  return (
    <div className="space-y-20 lg:space-y-24 pb-24">
      {/* Animated Luxury Header Banner */}
      <section className="relative bg-[#15100D] text-[#FAF7F2] py-20 lg:py-26 px-6 overflow-hidden border-b border-[#2E251F]">
        <div className="absolute inset-0 opacity-28 pointer-events-none">
          <img
            src={IMAGES.nailArtManicure}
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
              <span>Book Your Visit · Tariq Road</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F2] leading-[1.05]">
              Contact &amp;{' '}
              <span className="italic font-semibold text-[#DFC39D]">Appointments</span>
            </h1>

            <p className="text-base text-[#D8CBB8] leading-relaxed max-w-xl">
              Book your bridal or salon session online in seconds, or message us directly on
              WhatsApp.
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
                  id="contactSealPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text fill="#DFC39D" fontSize="8.2" fontWeight="600" letterSpacing="2">
                <textPath href="#contactSealPath" startOffset="0%">
                  PECHS BLOCK 2 · TARIQ ROAD ·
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

      {/* Spacious Main Split */}
      <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Spacious Booking Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 p-8 sm:p-10 lg:p-12 rounded-3xl bg-[#FAF7F2] border border-[#E5DEC9] space-y-8 shadow-sm"
        >
          <div className="border-b border-[#E5DEC9] pb-5 space-y-1">
            <h2 className="font-serif-display text-3xl font-semibold text-[#1C1815]">
              Book an Appointment
            </h2>
            <p className="text-sm text-[#6E6257]">
              Fill in your details below — no advance online payment needed.
            </p>
          </div>

          {latestConfirmation && (
            <div
              role="status"
              className="p-6 rounded-2xl bg-[#F3EDE2] border border-[#C8A97E] space-y-3"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1815]">
                <CheckCircle2 className="w-5 h-5 text-[#8C6239] shrink-0" />
                <span>
                  Appointment Confirmed — Ref{' '}
                  <span className="font-mono-num">{latestConfirmation.referenceCode}</span>
                </span>
              </div>
              <p className="text-sm text-[#4A4139] leading-relaxed">
                Booked for <strong>{latestConfirmation.fullName}</strong> —{' '}
                <strong>{latestConfirmation.serviceName}</strong> on{' '}
                <span>{latestConfirmation.preferredDate}</span> ({latestConfirmation.timeSlot}).
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={latestConfirmation.whatsappDirectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#FAF5EE] bg-[#18120E] border border-[#DFC39D]/60 rounded-full hover:bg-[#DFC39D] hover:text-[#16100C] transition-colors"
                >
                  Send to WhatsApp <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setLatestConfirmation(null)}
                  className="text-xs font-semibold text-[#5A5047] hover:text-[#1C1815] cursor-pointer"
                >
                  Book Another
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1C1815] mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="contact-fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3.5 text-sm rounded-xl bg-white border border-[#D8CEBE] text-[#1C1815] focus:outline-none focus:border-[#8C6239]"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#B91C1C] mt-1.5">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-whatsapp"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1C1815] mb-2"
                >
                  WhatsApp Number *
                </label>
                <input
                  id="contact-whatsapp"
                  type="tel"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  placeholder="0330 3450222"
                  className="w-full px-4 py-3.5 text-sm rounded-xl bg-white border border-[#D8CEBE] text-[#1C1815] focus:outline-none focus:border-[#8C6239]"
                />
                {errors.whatsappNumber && (
                  <p className="text-xs text-[#B91C1C] mt-1.5">{errors.whatsappNumber}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1C1815] mb-2"
                >
                  Select Service *
                </label>
                <select
                  id="contact-service"
                  value={formData.serviceId}
                  onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                  className="w-full px-4 py-3.5 text-sm rounded-xl bg-white border border-[#D8CEBE] text-[#1C1815] focus:outline-none focus:border-[#8C6239]"
                >
                  {FULL_SERVICES_MENU.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} ({service.priceDisplay})
                    </option>
                  ))}
                </select>
                {errors.serviceId && (
                  <p className="text-xs text-[#B91C1C] mt-1.5">{errors.serviceId}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-branch"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1C1815] mb-2"
                >
                  Select Branch
                </label>
                <select
                  id="contact-branch"
                  value={formData.branchId}
                  onChange={(e) => setFormData({ ...formData, branchId: e.target.value })}
                  className="w-full px-4 py-3.5 text-sm rounded-xl bg-white border border-[#D8CEBE] text-[#1C1815] focus:outline-none focus:border-[#8C6239]"
                >
                  {BRANCHES.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-date"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1C1815] mb-2"
                >
                  Preferred Date *
                </label>
                <input
                  id="contact-date"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-4 py-3.5 text-sm rounded-xl bg-white border border-[#D8CEBE] text-[#1C1815] focus:outline-none focus:border-[#8C6239]"
                />
                {errors.preferredDate && (
                  <p className="text-xs text-[#B91C1C] mt-1.5">{errors.preferredDate}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-slot"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1C1815] mb-2"
                >
                  Preferred Time *
                </label>
                <select
                  id="contact-slot"
                  value={formData.timeSlot}
                  onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  className="w-full px-4 py-3.5 text-sm rounded-xl bg-white border border-[#D8CEBE] text-[#1C1815] focus:outline-none focus:border-[#8C6239]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.timeSlot && (
                  <p className="text-xs text-[#B91C1C] mt-1.5">{errors.timeSlot}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-[#1C1815] mb-2"
              >
                Notes (Optional)
              </label>
              <textarea
                id="contact-notes"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any bridal event details or questions..."
                className="w-full px-4 py-3.5 text-sm rounded-xl bg-white border border-[#D8CEBE] text-[#1C1815] focus:outline-none focus:border-[#8C6239]"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] bg-[#18120E] rounded-full hover:bg-[#8C6239] transition-colors cursor-pointer"
            >
              <span>Confirm Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {savedAppointments.length > 0 && (
            <div className="pt-6 border-t border-[#E5DEC9] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6239]">
                Your Bookings ({savedAppointments.length})
              </p>
              <div className="space-y-3">
                {savedAppointments.map((appt) => (
                  <div
                    key={appt.referenceCode}
                    className="p-4 rounded-2xl bg-[#F4EFE6] border border-[#E5DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <strong className="text-[#1C1815]">{appt.serviceName}</strong> ({appt.fullName}
                      )
                    </div>
                    <div className="text-[#5A5047] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#8C6239]" />
                      {appt.preferredDate} · {appt.timeSlot}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Right: Clean Contact Card + Map */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="p-8 sm:p-10 rounded-3xl bg-[#16100C] border border-[#C8A97E]/45 text-[#FAF7F2] space-y-6 shadow-2xl">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.22em] text-[#DFC39D] font-medium">
                Tariq Road Branch
              </p>
              <h2 className="font-serif-display text-3xl font-semibold">
                {BUSINESS_INFO.shortName}
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#E0D6C8]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#DFC39D] shrink-0 mt-1" />
                <span>Bungalow 187/J, PECHS Block 2, Near Tariq Road, Karachi</span>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-[#DFC39D] shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phoneClean}`}
                  className="font-semibold text-[#FAF7F2] hover:text-[#DFC39D]"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <Clock className="w-4 h-4 text-[#DFC39D] shrink-0" />
                <span>Daily: 11:00 AM – 8:30 PM</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2E251F] flex flex-col sm:flex-row gap-3.5">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold text-[#FAF5EE] bg-[#241B15] border border-[#DFC39D]/60 rounded-full hover:bg-[#DFC39D] hover:text-[#16100C] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC39D]" />
                WhatsApp Us
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold text-[#181411] bg-[#DFC39D] rounded-full hover:bg-[#EAD2B3] transition-colors whitespace-nowrap shrink-0"
              >
                Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#E5DEC9] bg-[#EFE9DF] shadow-sm">
            <iframe
              title="Zakia Rukia Salon Tariq Road PECHS Block 2 Karachi Map"
              src="https://www.google.com/maps?q=Bungalow+187/J+Block+2+PECHS+Tariq+Road+Karachi&output=embed"
              className="w-full h-72 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
