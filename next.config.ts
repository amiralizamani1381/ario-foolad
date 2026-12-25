import type { NextConfig } from 'next';

const config: NextConfig = {
  // خروجی مستقل برای اجرا روی هاست اشتراکی با Node.js
  output: 'standalone',
  poweredByHeader: false,
  headers: async () => [{ source: '/:path*', headers: [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  ] }],
  images: { qualities: [50, 75], formats: ['image/avif', 'image/webp'] },
  devIndicators: false,
  outputFileTracingRoot: __dirname,
  // استایل داخل صفحه می‌آید تا چیزی جلوی نمایش را نگیرد
  experimental: { inlineCss: false },
};

export default config;
