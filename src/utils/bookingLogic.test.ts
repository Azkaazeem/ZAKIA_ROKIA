import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeRoute,
  shouldSkipIntroLoader,
  getNextHeroSlideIndex,
  filterServicesByCategory,
  filterLookbookItems,
  validateBookingForm,
  buildWhatsAppBookingUrl,
  createConfirmedAppointment,
} from './bookingLogic';
import { FULL_SERVICES_MENU, LOOKBOOK_ITEMS } from '../data/salonData';

test('normalizeRoute resolves valid multi-page paths and falls back to home', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/services/'), '/services');
  assert.equal(normalizeRoute('/lookbook?tab=Bridal'), '/lookbook');
  assert.equal(normalizeRoute('/blog'), '/blog');
  assert.equal(normalizeRoute('/about'), '/about');
  assert.equal(normalizeRoute('/contact'), '/contact');
  assert.equal(normalizeRoute('/unknown-page'), '/');
  assert.equal(shouldSkipIntroLoader('?autostart=1'), true);
  assert.equal(shouldSkipIntroLoader(''), false);
  assert.equal(getNextHeroSlideIndex(0, 4), 1);
  assert.equal(getNextHeroSlideIndex(3, 4), 0);
});

test('filterServicesByCategory filters accurately by category and search query', () => {
  const all = filterServicesByCategory(FULL_SERVICES_MENU, 'all');
  assert.equal(all.length, FULL_SERVICES_MENU.length);

  const bridal = filterServicesByCategory(FULL_SERVICES_MENU, 'bridal');
  assert.ok(bridal.length >= 3);
  assert.ok(bridal.every((s) => s.category === 'bridal'));

  const hydraSearch = filterServicesByCategory(FULL_SERVICES_MENU, 'all', 'Hydra-Glow');
  assert.equal(hydraSearch.length, 1);
  assert.equal(hydraSearch[0].id, 'skin-hydra-platinum');
});

test('filterLookbookItems returns all items for All and filters specific tabs', () => {
  const allItems = filterLookbookItems(LOOKBOOK_ITEMS, 'All');
  assert.equal(allItems.length, LOOKBOOK_ITEMS.length);

  const bridalItems = filterLookbookItems(LOOKBOOK_ITEMS, 'Bridal');
  assert.ok(bridalItems.length >= 1);
  assert.ok(bridalItems.every((i) => i.category === 'Bridal'));
});

test('validateBookingForm catches empty or invalid fields and accepts valid Pakistani phone formats', () => {
  const invalidResult = validateBookingForm({
    fullName: 'A',
    whatsappNumber: '12345',
    serviceId: '',
    branchId: 'branch-tariq-road',
    preferredDate: '',
    timeSlot: '',
    notes: '',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.whatsappNumber);
  assert.ok(invalidResult.errors.serviceId);
  assert.ok(invalidResult.errors.preferredDate);
  assert.ok(invalidResult.errors.timeSlot);

  const validResult = validateBookingForm({
    fullName: 'Ayesha Siddiqui',
    whatsappNumber: '+92 330 3450222',
    serviceId: 'bridal-barat-signature',
    branchId: 'branch-tariq-road',
    preferredDate: '2026-11-20',
    timeSlot: '02:00 PM – 03:30 PM',
    notes: 'Barat bridal consultation',
  });
  assert.equal(validResult.valid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});

test('createConfirmedAppointment generates reference code and prefilled WhatsApp URL', () => {
  const appointment = createConfirmedAppointment(
    {
      fullName: 'Mahnoor Tariq',
      whatsappNumber: '0330 3450222',
      serviceId: 'party-hd-glam',
      branchId: 'branch-tariq-road',
      preferredDate: '2026-12-01',
      timeSlot: '05:00 PM – 06:30 PM',
      notes: 'Soft bronze eye blending',
    },
    2088
  );

  assert.equal(appointment.referenceCode, 'ZRS-TR-2088');
  assert.equal(appointment.serviceName, 'HD Signature Evening Party Makeup');
  assert.equal(appointment.priceDisplay, 'PKR 12,500');
  assert.ok(appointment.whatsappDirectLink.startsWith('https://wa.me/923303450222?text='));

  const directUrl = buildWhatsAppBookingUrl(appointment, appointment.referenceCode);
  assert.ok(directUrl.includes('ZRS-TR-2088'));
});
