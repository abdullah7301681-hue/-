import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../data/services';
import {
  buildDirectWhatsAppUrl,
  createSubmittedOrder,
  filterServices,
  normalizePhoneDigits,
  validateServiceRequest,
} from './serviceOrder';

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
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.customerName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.brand);
  assert.ok(result.errors.deviceModel);
  assert.ok(result.errors.serviceTitle);
});

test('validateServiceRequest rejects short invalid phone numbers', () => {
  const result = validateServiceRequest({
    customerName: 'أحمد علي',
    phone: '1234',
    brand: 'Samsung',
    deviceModel: 'Galaxy A54',
    serviceTitle: 'خدمات FRP',
    notes: '',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.phone);
  assert.equal(result.errors.customerName, undefined);
});

test('validateServiceRequest accepts valid Yemeni request data', () => {
  const result = validateServiceRequest({
    customerName: 'محمد سالم',
    phone: '771941271',
    brand: 'Xiaomi',
    deviceModel: 'Redmi Note 13',
    serviceTitle: 'معالجة مشاكل الإقلاع Bootloop',
    notes: 'الهاتف متوقف على الشعار بعد التحديث',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('filterServices returns all 14 services when category is all and query empty', () => {
  const list = filterServices(SERVICES, 'all', '');
  assert.equal(list.length, 14);
});

test('filterServices filters accurately by category and search keyword', () => {
  const securityServices = filterServices(SERVICES, 'security', '');
  assert.equal(securityServices.length, 2);

  const bootloopSearch = filterServices(SERVICES, 'all', 'Bootloop');
  assert.equal(bootloopSearch.length, 1);
  assert.equal(bootloopSearch[0].id, 'bootloop-fix');

  const samsungSearch = filterServices(SERVICES, 'brands', 'Samsung');
  assert.equal(samsungSearch.length, 1);
  assert.equal(samsungSearch[0].id, 'samsung-services');
});

test('createSubmittedOrder builds deterministic ref and valid WhatsApp URL', () => {
  const fixedDate = new Date('2026-12-12T10:30:00Z');
  const order = createSubmittedOrder(
    {
      customerName: 'خالد يحيى',
      phone: '730 161 681',
      brand: 'Samsung',
      deviceModel: 'Galaxy S23',
      serviceTitle: 'تفليش السوفت وير',
      notes: 'تحديث النظام الرسمي',
    },
    fixedDate
  );

  assert.match(order.referenceId, /^SHQ-\d{5}$/);
  assert.equal(order.phone, '730161681');
  assert.ok(order.whatsappUrl.startsWith('https://wa.me/967771941271?text='));
  assert.ok(decodeURIComponent(order.whatsappUrl).includes('تفليش السوفت وير'));
  assert.ok(decodeURIComponent(order.whatsappUrl).includes(order.referenceId));
});

test('buildDirectWhatsAppUrl targets Markaz Al-Sharq WhatsApp number', () => {
  const url = buildDirectWhatsAppUrl('خدمات Huawei');
  assert.ok(url.startsWith('https://wa.me/967771941271?text='));
  assert.ok(decodeURIComponent(url).includes('خدمات Huawei'));
});
