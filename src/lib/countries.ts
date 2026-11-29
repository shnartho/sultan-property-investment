export type CountryCode = 'BD' | 'PT' | 'GB' | 'PL' | 'US' | 'AE';

export const COUNTRIES: { code: CountryCode; bn: string; en: string }[] = [
  { code: 'BD', bn: 'বাংলাদেশ', en: 'Bangladesh' },
  { code: 'PT', bn: 'পর্তুগাল', en: 'Portugal' },
  { code: 'GB', bn: 'যুক্তরাজ্য', en: 'United Kingdom' },
  { code: 'PL', bn: 'পোল্যান্ড', en: 'Poland' },
  { code: 'US', bn: 'যুক্তরাষ্ট্র', en: 'USA' },
  { code: 'AE', bn: 'সংযুক্ত আরব আমিরাত', en: 'UAE' },
];
