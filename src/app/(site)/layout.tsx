import { Logo } from '@/components/Logo';
import { DockFab } from '@/components/layout/Dock';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Loader } from '@/components/layout/Loader';
import { LoaderScene } from '@/components/layout/LoaderScene';
import { SettingsProvider } from '@/components/layout/SettingsContext';
import { SITE } from '@/config/site';
import { getSettings } from '@/lib/content';
import { phoneHref } from '@/lib/utils';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  // داده‌ی ساختاریافته‌ی شرکت برای گوگل
  const organization = {
    '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, alternateName: SITE.nameEn, email: settings.email,
    telephone: [settings.phone1, settings.phone2].filter(Boolean).map((p) => phoneHref(p).replace('tel:0', '+98')),
    address: { '@type': 'PostalAddress', addressCountry: 'IR', streetAddress: settings.address },
  };
  return (
    <SettingsProvider value={settings}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
      <a className="skip" href="#content">رفتن به محتوا</a>
      <Loader><LoaderScene /></Loader>
      <Header logo={<Logo width={58} />} />
      <main id="content">{children}</main>
      <DockFab />
      <Footer />
    </SettingsProvider>
  );
}
