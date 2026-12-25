import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SITE } from '@/config/site';
import './globals.css';

const peyda = localFont({
  variable: '--font-peyda',
  display: 'swap',
  src: [
    { path: '../fonts/peyda-400.woff2', weight: '400' },
    // فقط سه وزن، تا صفحه سریع‌تر باز شود
    { path: '../fonts/peyda-700.woff2', weight: '700' }, { path: '../fonts/peyda-800.woff2', weight: '800' },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title: { default: `${SITE.name} | تولید و تامین محصولات فولادی`, template: `%s | ${SITE.name}` },
  description: 'آریو فولاد خاورمیانه، تولید و تامین کننده انواع محصولات فولادی: میلگرد، شمش فولادی، آهن اسفنجی و پروفیل. بازرگانی داخلی و خارجی.',
  openGraph: { type: 'website', locale: 'fa_IR', siteName: SITE.name, images: '/images/ario-hero-desktop.webp' },
  icons: { icon: '/images/favicon.svg', apple: '/images/apple-touch-icon.png' },
  robots: SITE.indexable ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#08090B', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={peyda.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
