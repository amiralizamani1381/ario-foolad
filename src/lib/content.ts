import 'server-only';
import { cache } from 'react';
import { DEFAULT_PAGES, DEFAULT_SETTINGS } from '@/content/defaults';
import { ARTICLES } from '@/content/news';
import seed from '@/content/prices-seed.json';
import { PRODUCTS } from '@/content/products';
import { getDoc } from './db';
import type { Article, Pages, PriceCategory, Product, Settings } from './types';

// خواندن محتوا؛ اگر دیتابیس در دسترس نبود سایت با داده‌ی اولیه بالا می‌آید
const safe = async <T>(name: string, fallback: T): Promise<T> => {
  try { return await getDoc(name, fallback); } catch (error) { console.error(error); return fallback; }
};

const byDate = (a: Article, b: Article) => b.date[0] - a.date[0] || b.date[1] - a.date[1] || b.date[2] - a.date[2];

export const getAllArticles = cache(async () => [...(await safe<Article[]>('articles', ARTICLES))].sort(byDate));
export const getArticles = cache(async () => (await getAllArticles()).filter((a) => a.published));
export const getProducts = cache(() => safe<Product[]>('products', PRODUCTS));
export const getPrices = cache(() => safe<PriceCategory[]>('prices', seed as unknown as PriceCategory[]));
export const getPages = cache(async () => ({ ...DEFAULT_PAGES, ...(await safe<Partial<Pages>>('pages', {})) }));
export const getSettings = cache(async () => ({ ...DEFAULT_SETTINGS, ...(await safe<Partial<Settings>>('settings', {})) }));
