export type Jalali = [number, number, number];
export type PriceRow = {
  grade: string; size: string;
  irr: number; irrPrev: number; usd: number; usdPrev: number;
  date: Jalali; prevDate: Jalali; available: boolean;
};
export type Factory = { name: string; rows: PriceRow[] };
export type PriceCategory = { slug: string; factories: Factory[] };
export type Story = { id: number; buttonText: string; buttonLink: string; createdAt: number };
export const STORY_HOURS = 24;

export type Article = { slug: string; title: string; date: Jalali; image: string; alt: string; excerpt: string; body: string; published: boolean };
export type Product = { slug: string; name: string; image: string; alt: string; info: string };
export type Pages = { about: string; domestic: string; foreign: string };
export type Settings = { telegram: string; whatsapp: string; bale: string; english: string; phone1: string; phone2: string; email: string; address: string };

export const PERMISSIONS = [
  { key: 'stories', label: 'استوری' }, { key: 'articles', label: 'مقالات' }, { key: 'products', label: 'محصولات' },
  { key: 'prices', label: 'لیست قیمت' }, { key: 'pages', label: 'متن صفحه‌ها' }, { key: 'settings', label: 'تنظیمات سایت' },
] as const;
export type Permission = (typeof PERMISSIONS)[number]['key'];
export type Admin = { id: string; name: string; username: string; salt: string; hash: string; perms: Permission[] };
export type User = { id: string; name: string; ceo: boolean; perms: Permission[] };
