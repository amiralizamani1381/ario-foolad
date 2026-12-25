import type { MetadataRoute } from 'next';
import { getArticles, getProducts } from '@/lib/content';

// SITE_URL بعد از وصل شدن دامنه در .env گذاشته می‌شود
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, articles] = await Promise.all([getProducts(), getArticles()]);
  const base = process.env.SITE_URL || 'http://localhost:3000';
  return ['', '/products', '/news', '/trade', '/about', '/contact', ...products.map((p) => `/products/${p.slug}`), ...articles.map((a) => `/news/${a.slug}`)].map((path) => ({ url: base + path }));
}
