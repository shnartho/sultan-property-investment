export const PHONE_DISPLAY = '+351 910 481 951';
export const PHONE_TEL = 'tel:+351910481951';
export const EMAIL = 'shnartho@gmail.com';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61588001652612';

export const whatsappUrl = (message?: string) =>
  `https://wa.me/351910481951${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const OFFICES = [
  {
    country: 'BD' as const,
    city: { bn: 'ঢাকা', en: 'Dhaka' },
    address: '18/A Baburpara, Uttarkhan, Dhaka-1230, Bangladesh',
  },
  {
    country: 'PT' as const,
    city: { bn: 'লিসবন', en: 'Lisbon' },
    address: 'Rua Velas Torres 22, Lisbon, Portugal',
  },
];
