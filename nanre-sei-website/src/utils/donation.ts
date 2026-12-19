// src/utils/donation.ts
// Pure helpers for donation amount formatting, validation, and payment links.

export type GivingFrequency = 'one-time' | 'monthly';

export interface CustomAmountValidation {
  valid: boolean;
  amount: number | null;
  errorEn: string;
  errorTa: string;
}

export const MIN_DONATION_INR = 100;
export const MAX_DONATION_INR = 10000000;

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) && amount > 0 ? Math.round(amount) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function validateCustomAmount(raw: string): CustomAmountValidation {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) {
    return {
      valid: false,
      amount: null,
      errorEn: 'Please enter an amount of at least ₹100.',
      errorTa: 'குறைந்தது ₹100 தொகையை உள்ளிடவும்.',
    };
  }
  if (!/^\d+$/.test(trimmed)) {
    return {
      valid: false,
      amount: null,
      errorEn: 'Please enter a whole number in rupees.',
      errorTa: 'ரூபாயில் முழு எண்ணை உள்ளிடவும்.',
    };
  }
  const value = Number(trimmed);
  if (value < MIN_DONATION_INR) {
    return {
      valid: false,
      amount: null,
      errorEn: `Minimum contribution is ${formatINR(MIN_DONATION_INR)}.`,
      errorTa: `குறைந்தபட்ச நன்கொடை ${formatINR(MIN_DONATION_INR)}.`,
    };
  }
  if (value > MAX_DONATION_INR) {
    return {
      valid: false,
      amount: null,
      errorEn: 'For contributions above ₹1 Crore, please contact us directly by email.',
      errorTa: '₹1 கோடிக்கு மேல் உள்ள நன்கொடைகளுக்கு எங்களை மின்னஞ்சலில் தொடர்பு கொள்ளவும்.',
    };
  }
  return {
    valid: true,
    amount: value,
    errorEn: '',
    errorTa: '',
  };
}

export function buildUpiLink(params: {
  upiId: string;
  payeeName: string;
  amount: number;
  note: string;
}): string {
  const query = new URLSearchParams({
    pa: params.upiId,
    pn: params.payeeName,
    am: String(Math.round(params.amount)),
    cu: 'INR',
    tn: params.note,
  });
  return `upi://pay?${query.toString()}`;
}

export function buildReceiptMailto(params: {
  email: string;
  amount: number;
  tierTitle: string;
  frequency: GivingFrequency;
}): string {
  const freqLabel = params.frequency === 'monthly' ? 'Monthly' : 'One-Time';
  const amountLabel = formatINR(params.amount);
  const subject = `Donation Acknowledgement — ${amountLabel} (${params.tierTitle})`;
  const body = [
    'Dear Nanre Sei Public Charitable Trust,',
    '',
    `I have made a ${freqLabel.toLowerCase()} contribution of ${amountLabel} toward "${params.tierTitle}".`,
    '',
    'Donor Name:',
    'Phone Number:',
    'Transaction Reference / UTR:',
    'Payment Method (UPI / Bank Transfer):',
    '',
    'Please share the acknowledgement receipt.',
  ].join('\n');

  const query = new URLSearchParams({ subject, body });
  return `mailto:${params.email}?${query.toString()}`;
}

export function buildWhatsAppReceiptLink(params: {
  whatsapp: string;
  amount: number;
  tierTitle: string;
  frequency: GivingFrequency;
}): string {
  const freqLabel = params.frequency === 'monthly' ? 'Monthly' : 'One-Time';
  const text = `Hello Nanre Sei Trust, I have donated ${formatINR(params.amount)} (${freqLabel}) for ${params.tierTitle}. My Transaction ID / UTR is: `;
  return `https://wa.me/${params.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function formatWhatsAppDisplay(whatsapp: string): string {
  const cleaned = whatsapp.trim().replace(/[^0-9Xx+]/g, '');
  if (/^91[0-9Xx]{10}$/.test(cleaned)) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  return cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
}

export function buildWhatsAppBankDetailsLink(params: {
  whatsapp: string;
  amount: number;
  tierTitle: string;
  frequency: GivingFrequency;
}): string {
  const freqLabel = params.frequency === 'monthly' ? 'Monthly' : 'One-Time';
  const text = `Hello Nanre Sei Trust, I would like to contribute ${formatINR(params.amount)} (${freqLabel}) toward ${params.tierTitle} via bank transfer. Could you please share the trust's bank account details?`;
  return `https://wa.me/${params.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function buildBankDetailsMailto(params: {
  email: string;
  amount: number;
  tierTitle: string;
  frequency: GivingFrequency;
}): string {
  const freqLabel = params.frequency === 'monthly' ? 'Monthly' : 'One-Time';
  const amountLabel = formatINR(params.amount);
  const subject = `Request Bank Account Details — ${amountLabel} (${params.tierTitle})`;
  const body = [
    'Dear Nanre Sei Public Charitable Trust,',
    '',
    `I would like to contribute ${amountLabel} (${freqLabel}) toward "${params.tierTitle}" via bank transfer.`,
    'Could you please share the trust bank account number and IFSC details?',
    '',
    'Thank you.',
  ].join('\n');
  const query = new URLSearchParams({ subject, body });
  return `mailto:${params.email}?${query.toString()}`;
}
