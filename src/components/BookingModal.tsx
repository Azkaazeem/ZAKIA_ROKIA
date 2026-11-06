import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import {
  BRANCHES,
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

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId?: string;
  onClose: () => void;
  onConfirmAppointment: (appointment: ConfirmedAppointment) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialServiceId,
  onClose,
  onConfirmAppointment,
}) => {
  const [formData, setFormData] = useState<BookingFormInput>({
    fullName: '',
    whatsappNumber: '',
    serviceId: initialServiceId || 'bridal-barat-signature',
    branchId: 'branch-tariq-road',
    preferredDate: '2026-11-20',
    timeSlot: TIME_SLOTS[1],
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormInput, string>>>({});
  const [confirmed, setConfirmed] = useState<ConfirmedAppointment | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: initialServiceId }));
    }
    setConfirmed(null);
    setErrors({});
  }, [initialServiceId, isOpen]);

  if (!isOpen) return null;

  const selectedService =
    FULL_SERVICES_MENU.find((s) => s.id === formData.serviceId) || FULL_SERVICES_MENU[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const seed = Math.floor(1000 + Math.random() * 9000);
    const created = createConfirmedAppointment(formData, seed);
    setConfirmed(created);
    onConfirmAppointment(created);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl rounded-3xl bg-[#16110E] border border-[#DFC39D]/55 text-[#FAF5EE] overflow-hidden shadow-2xl my-8"
      >
        {/* Luxury Header Banner with Dynamic Service Portrait Background */}
        <div className="relative px-7 sm:px-9 pt-8 pb-7 bg-[#1C1410] border-b border-[#DFC39D]/25 overflow-hidden">
          <div className="absolute inset-0 opacity-28 pointer-events-none">
            <img
              src={selectedService?.image || IMAGES.bridalPortrait}
              alt=""
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(20, 14, 10, 0.94) 0%, rgba(20, 14, 10, 0.78) 60%, rgba(20, 14, 10, 0.9) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#DFC39D] font-semibold">
                Zakia Rukia Salon · Tariq Road
              </p>
              <h2
                id="booking-modal-title"
                className="font-serif-display text-3xl sm:text-4xl font-normal text-[#FAF7F2]"
              >
                {confirmed ? (
                  <>
                    Booking <span className="italic font-semibold text-[#DFC39D]">Confirmed</span>
                  </>
                ) : (
                  <>
                    Book Your <span className="italic font-semibold text-[#DFC39D]">Visit</span>
                  </>
                )}
              </h2>
            </div>

            <button
              type="button"
              aria-label="Close booking dialog"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#16100C]/85 border border-[#DFC39D]/45 text-[#FAF5EE] hover:bg-[#DFC39D] hover:text-[#16100C] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {confirmed ? (
          <div className="p-7 sm:p-9 space-y-7">
            <div className="p-6 sm:p-7 rounded-2xl bg-[#211914] border border-[#DFC39D]/45 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#DFC39D]/20 border border-[#DFC39D] flex items-center justify-center text-[#DFC39D] shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#DFC39D]">
                    Ref: {confirmed.referenceCode}
                  </p>
                  <p className="font-serif-display text-2xl font-semibold text-[#FAF7F2]">
                    Thank you, {confirmed.fullName}!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#DFC39D]/20 text-xs">
                <div>
                  <span className="text-[#B8A99A] block mb-0.5">Service</span>
                  <span className="font-semibold text-[#FAF7F2] text-sm">
                    {confirmed.serviceName}
                  </span>
                </div>
                <div>
                  <span className="text-[#B8A99A] block mb-0.5">Price</span>
                  <span className="font-semibold text-[#DFC39D] text-sm">
                    {confirmed.priceDisplay}
                  </span>
                </div>
                <div>
                  <span className="text-[#B8A99A] block mb-0.5">Date</span>
                  <span className="text-[#FAF7F2] text-sm">{confirmed.preferredDate}</span>
                </div>
                <div>
                  <span className="text-[#B8A99A] block mb-0.5">Time</span>
                  <span className="text-[#FAF7F2] text-sm">{confirmed.timeSlot}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-end gap-3.5">
              <a
                href={confirmed.whatsappDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#16110E] bg-gradient-to-r from-[#DFC39D] via-[#F2E2C8] to-[#C8A97E] rounded-full hover:brightness-105 transition-all whitespace-nowrap shrink-0"
              >
                <span>Send on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF5EE] border border-[#DFC39D]/40 rounded-full hover:bg-[#241B15] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-7 sm:p-9 space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="modal-fullName"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC39D] mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="modal-fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#221A15] border border-[#3A2E25] text-[#FAF5EE] placeholder-[#8E7F70] focus:outline-none focus:border-[#DFC39D]"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#F87171] mt-1.5">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-whatsapp"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC39D] mb-2"
                >
                  WhatsApp Number *
                </label>
                <input
                  id="modal-whatsapp"
                  type="tel"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  placeholder="0330 3450222"
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#221A15] border border-[#3A2E25] text-[#FAF5EE] placeholder-[#8E7F70] focus:outline-none focus:border-[#DFC39D]"
                />
                {errors.whatsappNumber && (
                  <p className="text-xs text-[#F87171] mt-1.5">{errors.whatsappNumber}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="modal-service"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC39D] mb-2"
                >
                  Service *
                </label>
                <select
                  id="modal-service"
                  value={formData.serviceId}
                  onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#221A15] border border-[#3A2E25] text-[#FAF5EE] focus:outline-none focus:border-[#DFC39D]"
                >
                  {FULL_SERVICES_MENU.map((service) => (
                    <option key={service.id} value={service.id} className="bg-[#18120E]">
                      {service.name} — {service.priceDisplay}
                    </option>
                  ))}
                </select>
                {errors.serviceId && (
                  <p className="text-xs text-[#F87171] mt-1.5">{errors.serviceId}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-branch"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC39D] mb-2"
                >
                  Branch
                </label>
                <select
                  id="modal-branch"
                  value={formData.branchId}
                  onChange={(e) => setFormData({ ...formData, branchId: e.target.value })}
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#221A15] border border-[#3A2E25] text-[#FAF5EE] focus:outline-none focus:border-[#DFC39D]"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id} className="bg-[#18120E]">
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="modal-date"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC39D] mb-2"
                >
                  Date *
                </label>
                <input
                  id="modal-date"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#221A15] border border-[#3A2E25] text-[#FAF5EE] focus:outline-none focus:border-[#DFC39D]"
                />
                {errors.preferredDate && (
                  <p className="text-xs text-[#F87171] mt-1.5">{errors.preferredDate}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-time"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC39D] mb-2"
                >
                  Time *
                </label>
                <select
                  id="modal-time"
                  value={formData.timeSlot}
                  onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#221A15] border border-[#3A2E25] text-[#FAF5EE] focus:outline-none focus:border-[#DFC39D]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#18120E]">
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.timeSlot && (
                  <p className="text-xs text-[#F87171] mt-1.5">{errors.timeSlot}</p>
                )}
              </div>
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B7A6] hover:text-[#FAF5EE] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#16110E] bg-gradient-to-r from-[#DFC39D] via-[#F2E2C8] to-[#C8A97E] rounded-full hover:brightness-105 transition-all shadow-lg cursor-pointer"
              >
                <span>Confirm Booking</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
