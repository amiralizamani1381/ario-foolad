import type { Metadata } from 'next';
import { getImageProps } from 'next/image';
import { Icon } from '@/components/Icon';
import { PageHead } from '@/components/PageHead';
import { Button } from '@/components/ui/buttons';
import { ABOUT_TEXT, FEATURES, SLOGAN } from '@/content/about';
import { getPages } from '@/lib/content';

export const revalidate = 60;

export const metadata: Metadata = { title: 'درباره آریو فولاد خاورمیانه', description: ABOUT_TEXT.slice(0, 150), alternates: { canonical: '/about' } };

export default async function About() {
  const { about } = await getPages();
  const shared = { alt: 'محصولات فولادی آریو فولاد', sizes: '100vw', loading: 'eager' as const, fetchPriority: 'high' as const };
  const { props: { srcSet: mobile } } = getImageProps({ ...shared, src: '/images/ario-hero-mobile.webp', width: 800, height: 780, quality: 50 });
  const { props } = getImageProps({ ...shared, src: '/images/ario-hero-desktop.webp', width: 1536, height: 1024 });
  return (
    <>
      <PageHead title="درباره آریو فولاد خاورمیانه" crumbs={[{ label: 'درباره ما' }]} />
      <div className="px-[72px] pt-14 pb-24 m:px-4 m:pt-5 m:pb-9">
        <div className="relative overflow-hidden rounded-[28px] border border-(--line) m:rounded-[18px]">
          <picture>
            <source media="(max-width:820px)" srcSet={mobile} sizes="100vw" />
            <img {...props} alt={shared.alt} className="aspect-[21/9] h-auto w-full object-cover m:aspect-[4/3]" />
          </picture>
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-[rgba(8,9,11,.95)] px-9 pt-20 pb-7 text-[32px] font-extrabold m:px-3.5 m:pt-10 m:pb-3 m:text-lg">{SLOGAN}</div>
        </div>
        <p className="mx-auto my-10 max-w-[900px] text-xl leading-[2.4] text-[#D5D8DD] m:my-5 m:text-sm">{about}</p>
        <div className="grid auto-rows-fr grid-cols-4 gap-5 m:grid-cols-2 m:gap-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="more flex flex-col items-center justify-center gap-2.5 rounded-[22px] border border-(--line) p-7 text-center m:gap-1.5 m:rounded-2xl m:p-3">
              <Icon name={f.icon} size={30} className="text-(--primary-hover)" />
              <span className="text-lg font-extrabold m:text-[12.5px]">{f.title}</span>
              <span className="text-[13px] leading-loose text-balance text-(--muted) m:text-[10.5px]">{f.text}</span>
            </div>
          ))}
        </div>
        <div className="mt-11 flex justify-center gap-2.5 m:mt-[22px]">
          <Button href="/products" className="m:h-10 m:px-4 m:text-[13px]">مشاهده محصولات</Button>
          <Button href="/contact" kind="ghost" className="m:h-10 m:px-4 m:text-[13px]">ارتباط با ما</Button>
        </div>
      </div>
    </>
  );
}
