import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../data/services';
import {
  buildDirectWhatsAppUrl,
  createPreparedOrder,
  filterServices,
  normalizePhoneDigits,
  requiresOwnershipConfirmation,
  validateServiceRequest,
} from './serviceOrder';
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  getSavedTheme,
  isValidThemeId,
  saveTheme,
} from './theme';
import { detectInstallEnvironment, getInstallGuide } from './pwa';

test('normalizePhoneDigits converts Arabic-Indic digits and strips separators', () => {
  assert.equal(normalizePhoneDigits('٧٧١-٩٤١-٢٧١'), '771941271');
  assert.equal(normalizePhoneDigits('+967 730 161 681'), '967730161681');
});

test('validateServiceRequest rejects empty required fields with Arabic messages', () => {
  const result = validateServiceRequest({
    customerName: '',
    phone: '',
    brand: '',
    deviceModel: '',
    serviceTitle: '',
    notes: '',
    ownershipConfirmed: false,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.customerName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.brand);
  assert.ok(result.errors.deviceModel);
  assert.ok(result.errors.serviceTitle);
});

test('validateServiceRequest enforces ownership confirmation on FRP and screen unlock services', () => {
  assert.equal(requiresOwnershipConfirmation('خدمات FRP'), true);
  assert.equal(requiresOwnershipConfirmation('فك قفل الشاشة وفق الصلاحيات القانونية'), true);
  assert.equal(requiresOwnershipConfirmation('تفليش السوفت وير'), false);

  const missingConsent = validateServiceRequest({
    customerName: 'أحمد علي',
    phone: '771941271',
    brand: 'Samsung',
    deviceModel: 'Galaxy A54',
    serviceTitle: 'خدمات FRP',
    notes: '',
    ownershipConfirmed: false,
  });
  assert.equal(missingConsent.valid, false);
  assert.ok(missingConsent.errors.ownershipConfirmed);

  const withConsent = validateServiceRequest({
    customerName: 'أحمد علي',
    phone: '771941271',
    brand: 'Samsung',
    deviceModel: 'Galaxy A54',
    serviceTitle: 'خدمات FRP',
    notes: '',
    ownershipConfirmed: true,
  });
  assert.equal(withConsent.valid, true);
});

test('validateServiceRequest rejects short invalid phone numbers', () => {
  const result = validateServiceRequest({
    customerName: 'أحمد علي',
    phone: '1234',
    brand: 'Samsung',
    deviceModel: 'Galaxy A54',
    serviceTitle: 'تفليش السوفت وير',
    notes: '',
    ownershipConfirmed: false,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.phone);
});

test('filterServices supports all 14 services, categories, FRP, Bootloop, and no-results', () => {
  assert.equal(filterServices(SERVICES, 'all', '').length, 14);
  assert.equal(filterServices(SERVICES, 'security', '').length, 2);

  const frpResults = filterServices(SERVICES, 'all', 'FRP');
  assert.ok(frpResults.some((item) => item.id === 'frp-services'));

  const bootloopResults = filterServices(SERVICES, 'all', 'Bootloop');
  assert.equal(bootloopResults.length, 1);
  assert.equal(bootloopResults[0].id, 'bootloop-fix');

  const emptyResults = filterServices(SERVICES, 'all', 'خدمة-غير-موجودة-XYZ');
  assert.equal(emptyResults.length, 0);
});

test('createPreparedOrder builds deterministic ref, review summary, and valid WhatsApp URL', () => {
  const fixedDate = new Date('2026-12-12T10:30:00Z');
  const order = createPreparedOrder(
    {
      customerName: 'خالد يحيى',
      phone: '730 161 681',
      brand: 'Samsung',
      deviceModel: 'Galaxy S23',
      serviceTitle: 'خدمات FRP',
      notes: 'استعادة الوصول بعد إعادة ضبط المصنع',
      ownershipConfirmed: true,
    },
    fixedDate
  );

  assert.match(order.referenceId, /^SHQ-\d{5}$/);
  assert.equal(order.phone, '730161681');
  assert.equal(order.isSecurityService, true);
  assert.ok(order.summaryText.includes('إقرار الملكية'));
  assert.ok(order.whatsappUrl.startsWith('https://wa.me/967771941271?text='));
  assert.ok(decodeURIComponent(order.whatsappUrl).includes(order.referenceId));
});

test('buildDirectWhatsAppUrl targets Markaz Al-Sharq WhatsApp number', () => {
  const url = buildDirectWhatsAppUrl('خدمات Huawei');
  assert.ok(url.startsWith('https://wa.me/967771941271?text='));
  assert.ok(decodeURIComponent(url).includes('خدمات Huawei'));
});

test('theme helpers validate and persist all 3 royal themes safely', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
  };

  assert.equal(getSavedTheme(mockStorage), DEFAULT_THEME);
  assert.equal(isValidThemeId('luxury-emerald'), true);
  assert.equal(isValidThemeId('calm-light'), true);
  assert.equal(isValidThemeId('invalid-theme'), false);

  saveTheme('luxury-emerald', mockStorage);
  assert.equal(store.get(THEME_STORAGE_KEY), 'luxury-emerald');
  assert.equal(getSavedTheme(mockStorage), 'luxury-emerald');
});

test('PWA environment detection returns tailored Arabic installation guides', () => {
  const iosEnv = detectInstallEnvironment(
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
  );
  assert.equal(iosEnv, 'ios-safari');
  assert.ok(getInstallGuide(iosEnv).steps.length >= 3);

  const androidEnv = detectInstallEnvironment(
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36'
  );
  assert.equal(androidEnv, 'android-chromium');
  assert.ok(getInstallGuide(androidEnv).title.includes('Android'));

  const desktopEnv = detectInstallEnvironment(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
  );
  assert.equal(desktopEnv, 'desktop-chromium');
  assert.ok(getInstallGuide(desktopEnv).steps.length >= 2);
});
