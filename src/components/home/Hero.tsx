import { getImageProps } from 'next/image';
import { Logo } from '@/components/Logo';
import { DockRail } from '@/components/layout/Dock';
import { Button } from '@/components/ui/buttons';
import { INTRO, TAGLINE } from '@/content/about';
import { SITE } from '@/config/site';

const ALT = 'تیرآهن، پروفیل، میلگرد و شمش فولادی آریو فولاد';
const FADE = 'linear-gradient(90deg,#000 68%,transparent),linear-gradient(transparent,#000 14%,#000 90%,transparent)';

// عکس جداگانه برای موبایل و دسکتاپ
function HeroPicture() {
  const shared = { alt: ALT, sizes: '100vw', fetchPriority: 'high' as const, loading: 'eager' as const };
  const { props: { srcSet: mobile } } = getImageProps({ ...shared, src: '/images/ario-hero-mobile.webp', width: 800, height: 780, quality: 50 });
  const { props } = getImageProps({ ...shared, src: '/images/ario-hero-desktop.webp', width: 1536, height: 1024 });
  return (
    <picture>
      <source media="(max-width:820px), (orientation:portrait) and (max-width:1366px)" srcSet={mobile} sizes="100vw" />
      <img {...props} alt={ALT} className="absolute bottom-0 left-0 h-auto w-[min(84vw,calc((100vh-96px)*1.5))] m:inset-0 m:h-full m:w-full m:object-cover [mask-composite:intersect] m:![mask-image:none]" style={{ maskImage: FADE }} />
    </picture>
  );
}

export function Hero() {
  return (
    <>
      <section className="relative h-[calc(100vh-96px)] min-h-[600px] overflow-hidden m:h-[calc(100svh-68px-var(--bar,0px))] m:max-h-[700px] m:min-h-[520px]">
        <HeroPicture />
        <div className="absolute inset-0 hidden bg-[linear-gradient(rgba(8,9,11,.72),rgba(8,9,11,.82)_35%,rgba(8,9,11,.82)_68%,rgba(8,9,11,.45)_88%,#08090B)] m:block" />
        <div className="absolute inset-y-0 right-[72px] flex w-[min(580px,40vw)] flex-col items-center justify-center text-center m:relative m:inset-auto m:h-full m:w-full m:px-4 m:pt-2 m:pb-6 m:[text-shadow:0_2px_14px_rgba(0,0,0,.7)]">
          <div className="flex items-center gap-[30px] m:flex-col m:gap-0.5">
            <div className="m:-mt-6 m:mb-2"><Logo width={170} mode="hero" className="herologo w-[min(170px,11.8vw)] m:w-[122px]" /></div>
            <div className="flex flex-col items-center">
              <h1 className="text-[min(39px,2.7vw)] leading-normal font-extrabold whitespace-nowrap m:mt-1.5 m:text-[28px]">{SITE.name}</h1>
              <div dir="ltr" className="text-[min(22px,1.55vw)] font-bold m:flex m:items-center m:gap-2.5 m:text-[11px] m:font-semibold m:tracking-[.16em] m:text-(--muted) m:uppercase">
                <i className="hidden h-px w-5 bg-(--primary) m:block" />{SITE.nameEn}<i className="hidden h-px w-5 bg-(--primary) m:block" />
              </div>
            </div>
          </div>
          <p className="mt-11 text-3xl font-bold text-balance m:mt-[22px] m:text-xl m:leading-[1.8] m:font-extrabold">{TAGLINE}</p>
          <p className="mt-2.5 max-w-[500px] text-lg leading-loose text-balance text-(--muted) m:mt-1.5 m:max-w-80 m:text-[13.5px] m:text-[#E3E5E9]">{INTRO}</p>
          <div className="mt-[34px] flex flex-wrap justify-center gap-3 m:mt-8 m:gap-2.5">
            <Button href="/products">مشاهده محصولات</Button>
            <Button href="/about" kind="ghost">درباره ما</Button>
          </div>
        </div>
      </section>
      <DockRail />
    </>
  );
}
