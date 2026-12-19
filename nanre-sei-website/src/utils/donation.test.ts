import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatINR,
  validateCustomAmount,
  buildUpiLink,
  buildReceiptMailto,
  buildWhatsAppReceiptLink,
  formatWhatsAppDisplay,
  buildWhatsAppBankDetailsLink,
  buildBankDetailsMailto,
} from './donation';

test('formatINR formats Indian currency grouping correctly', () => {
  assert.equal(formatINR(500), '₹500');
  assert.equal(formatINR(5000), '₹5,000');
  assert.equal(formatINR(100000), '₹1,00,000');
});

test('validateCustomAmount rejects invalid or sub-minimum values', () => {
  assert.equal(validateCustomAmount('').valid, false);
  assert.equal(validateCustomAmount('50').valid, false);
  assert.equal(validateCustomAmount('-200').valid, false);
  assert.equal(validateCustomAmount('abc').valid, false);
  assert.equal(validateCustomAmount('150.50').valid, false);
});

test('validateCustomAmount accepts valid whole-rupee amounts', () => {
  const res1 = validateCustomAmount('100');
  assert.equal(res1.valid, true);
  assert.equal(res1.amount, 100);

  const res2 = validateCustomAmount('2,500');
  assert.equal(res2.valid, true);
  assert.equal(res2.amount, 2500);
});

test('buildUpiLink produces properly encoded UPI deep link', () => {
  const url = buildUpiLink({
    upiId: 'nanresei@upi',
    payeeName: 'Nanre Sei Public Charitable Trust',
    amount: 1500,
    note: 'Evening Tuition (One-Time)',
  });
  assert.ok(url.startsWith('upi://pay?'));
  assert.ok(url.includes('pa=nanresei%40upi'));
  assert.ok(url.includes('am=1500'));
  assert.ok(url.includes('cu=INR'));
});

test('buildReceiptMailto targets nanreseitrust@gmail.com with tier details', () => {
  const mailto = buildReceiptMailto({
    email: 'nanreseitrust@gmail.com',
    amount: 5000,
    tierTitle: 'Student Bicycle',
    frequency: 'one-time',
  });
  assert.ok(mailto.startsWith('mailto:nanreseitrust@gmail.com?'));
  assert.ok(mailto.includes('Student+Bicycle'));
  assert.ok(mailto.includes('5%2C000'));
});

test('buildWhatsAppReceiptLink encodes contribution details cleanly', () => {
  const wa = buildWhatsAppReceiptLink({
    whatsapp: '919XXXXXXXXX',
    amount: 2000,
    tierTitle: 'Merit Scholarship',
    frequency: 'monthly',
  });
  assert.ok(wa.startsWith('https://wa.me/919XXXXXXXXX?text='));
  assert.ok(decodeURIComponent(wa).includes('₹2,000'));
  assert.ok(decodeURIComponent(wa).includes('Monthly'));
});

test('formatWhatsAppDisplay formats 91 Indian mobile numbers cleanly', () => {
  assert.equal(formatWhatsAppDisplay('919876543210'), '+91 98765 43210');
  assert.equal(formatWhatsAppDisplay('919XXXXXXXXX'), '+91 9XXXX XXXXX');
});

test('buildWhatsAppBankDetailsLink asks for bank account details with tier and amount', () => {
  const wa = buildWhatsAppBankDetailsLink({
    whatsapp: '919876543210',
    amount: 5000,
    tierTitle: 'Student Bicycle',
    frequency: 'one-time',
  });
  assert.ok(wa.startsWith('https://wa.me/919876543210?text='));
  const decoded = decodeURIComponent(wa);
  assert.ok(decoded.includes('₹5,000'));
  assert.ok(decoded.includes('Student Bicycle'));
  assert.ok(decoded.includes('bank account details'));
});

test('buildBankDetailsMailto builds prefilled email request', () => {
  const mailto = buildBankDetailsMailto({
    email: 'nanreseitrust@gmail.com',
    amount: 1500,
    tierTitle: 'Evening Tuition Support',
    frequency: 'one-time',
  });
  assert.ok(mailto.startsWith('mailto:nanreseitrust@gmail.com?'));
  assert.ok(mailto.includes('Request+Bank+Account+Details'));
  assert.ok(mailto.includes('1%2C500'));
});
