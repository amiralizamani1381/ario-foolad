import { Icon } from '@/components/Icon';
import { Button } from '@/components/ui/buttons';
import { FEATURES, SLOGAN } from '@/content/about';
import { getPages } from '@/lib/content';
import { Features } from './Features';

export async function AboutSection() {
  const { about } = await getPages();
  return (
    <section id="about" className="grid scroll-mt-24 grid-cols-2 items-center gap-24 border-t border-(--line) px-[72px] py-[104px] m:grid-cols-1 m:gap-8 m:px-4 m:py-[52px]">
      <div className="flex flex-col items-start gap-[18px] m:items-stretch m:gap-3.5">
        <h2 className="text-[40px] leading-normal font-extrabold m:text-center m:text-2xl">درباره آریو فولاد خاورمیانه</h2>
        <p className="text-2xl font-bold text-(--primary-hover) m:text-center m:text-lg">{SLOGAN}</p>
        <p className="text-[17px] leading-[2.2] text-(--muted) m:text-sm">{about}</p>
        <div role="img" aria-label="پنج ستاره" className="text-2xl tracking-[6px] text-[#F5C542] m:hidden">★★★★★</div>
        <div className="m:flex m:justify-center"><Button href="/about">درباره ما</Button></div>
      </div>
      <div className="grid grid-cols-2 m:hidden">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex flex-col gap-2.5 border-t border-(--line) p-[30px]">
            <Icon name={f.icon} size={30} stroke={1.4} className="text-(--primary)" />
            <span className="text-[19px] font-extrabold">{f.title}</span>
            <span className="text-sm text-(--muted)">{f.text}</span>
          </div>
        ))}
      </div>
      <div className="hidden m:block">
        <Features>
          {FEATURES.map((f) => (
            <div key={f.title} className="flex flex-col items-center justify-center gap-px rounded-[14px] border border-(--line) bg-white/[.02] p-[5px] text-center">
              <Icon name={f.icon} size={16} className="mb-0.5 text-(--primary-hover)" />
              <span className="text-[12.5px] font-extrabold">{f.title}</span>
              <span className="text-[10px] leading-[1.6] text-balance text-(--muted)">{f.text}</span>
            </div>
          ))}
        </Features>
      </div>
    </section>
  );
}
