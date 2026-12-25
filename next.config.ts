import type { NextConfig } from 'next';

const config: NextConfig = {
  // خروجی مستقل برای اجرا روی هاست اشتراکی با Node.js
  output: 'standalone',
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingRoot: __dirname,
  // استایل داخل صفحه می‌آید تا چیزی جلوی نمایش را نگیرد
  experimental: { inlineCss: true },
};

export default config;
