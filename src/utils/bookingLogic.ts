import {
  BUSINESS_INFO,
  FULL_SERVICES_MENU,
  LOOKBOOK_ITEMS,
  LookbookItem,
  RoutePath,
  ServiceItem,
} from '../data/salonData';

export interface BookingFormInput {
  fullName: string;
  whatsappNumber: string;
  serviceId: string;
  branchId: string;
  preferredDate: string;
  timeSlot: string;
  notes: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingFormInput, string>>;
}

export interface ConfirmedAppointment extends BookingFormInput {
  referenceCode: string;
  serviceName: string;
  priceDisplay: string;
  createdAtIso: string;
  whatsappDirectLink: string;
}

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.split('?')[0].replace(/\/+$/, '') || '/';
  const validRoutes: RoutePath[] = ['/', '/services', '/lookbook', '/blog', '/about', '/contact'];
  if (validRoutes.includes(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return '/';
}

export function shouldSkipIntroLoader(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function getNextHeroSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return (currentIndex + 1) % totalSlides;
}

export function filterServicesByCategory(
  services: ServiceItem[],
  category: string,
  searchQuery = ''
): ServiceItem[] {
  const normalizedCategory = category.trim().toLowerCase();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return services.filter((item) => {
    const matchesCategory =
      !normalizedCategory || normalizedCategory === 'all' || item.category === normalizedCategory;

    const matchesQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.categoryLabel.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
}

export function filterLookbookItems(items: LookbookItem[], activeTab: string): LookbookItem[] {
  const normalized = activeTab.trim();
  if (!normalized || normalized === 'All') {
    return items;
  }
  return items.filter((item) => item.category === normalized);
}

export function validateBookingForm(input: BookingFormInput): BookingValidationResult {
  const errors: Partial<Record<keyof BookingFormInput, string>> = {};

  const trimmedName = input.fullName.trim();
  if (!trimmedName || trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = input.whatsappNumber.replace(/[^\d+]/g, '');
  const numericCount = digitsOnly.replace(/\D/g, '').length;
  if (!digitsOnly || numericCount < 10 || numericCount > 15) {
    errors.whatsappNumber = 'Please enter a valid WhatsApp number (e.g., +92 330 3450222 or 0300 1234567).';
  }

  if (!input.serviceId.trim()) {
    errors.serviceId = 'Please select a service or bridal package.';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select your preferred appointment date.';
  }

  if (!input.timeSlot.trim()) {
    errors.timeSlot = 'Please select a preferred time slot.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppBookingUrl(input: BookingFormInput, referenceCode?: string): string {
  const matchedService = FULL_SERVICES_MENU.find((s) => s.id === input.serviceId);
  const serviceTitle = matchedService
    ? `${matchedService.name} (${matchedService.priceDisplay})`
    : input.serviceId;

  const lines = [
    `Assalam-o-Alaikum Zakia Rukia Salon (Tariq Road)!`,
    referenceCode ? `Booking Ref: ${referenceCode}` : '',
    `Name: ${input.fullName.trim()}`,
    `WhatsApp: ${input.whatsappNumber.trim()}`,
    `Service: ${serviceTitle}`,
    `Preferred Date: ${input.preferredDate.trim()}`,
    `Time Slot: ${input.timeSlot.trim()}`,
    input.notes.trim() ? `Notes: ${input.notes.trim()}` : '',
  ].filter(Boolean);

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS_INFO.phoneClean}?text=${encoded}`;
}

export function createConfirmedAppointment(
  input: BookingFormInput,
  seedNumber = 1042
): ConfirmedAppointment {
  const matchedService = FULL_SERVICES_MENU.find((s) => s.id === input.serviceId);
  const referenceCode = `ZRS-TR-${seedNumber}`;
  const whatsappDirectLink = buildWhatsAppBookingUrl(input, referenceCode);

  return {
    ...input,
    fullName: input.fullName.trim(),
    whatsappNumber: input.whatsappNumber.trim(),
    notes: input.notes.trim(),
    referenceCode,
    serviceName: matchedService ? matchedService.name : 'Custom Salon Consultation',
    priceDisplay: matchedService ? matchedService.priceDisplay : 'Consultation on Arrival',
    createdAtIso: new Date().toISOString(),
    whatsappDirectLink,
  };
}
