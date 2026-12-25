import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return SITE.indexable ? { rules: { userAgent: '*', allow: '/', disallow: '/admin' } } : { rules: { userAgent: '*', disallow: '/' } };
}
