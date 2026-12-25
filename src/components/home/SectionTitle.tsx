import { RingButton } from '@/components/ui/buttons';

// تیتر بخش؛ دسکتاپ دکمه کنار تیتر، موبایل تیتر وسط
export function SectionTitle({ title, more }: { title: string; more?: { href: string; label: string } }) {
  return (
    <div className="mb-12 flex flex-wrap items-center justify-between gap-3.5 m:mb-6 m:justify-center">
      <h2 className="text-[40px] font-extrabold m:text-2xl">{title}</h2>
      {more && <span className="m:hidden"><RingButton href={more.href}>{more.label}</RingButton></span>}
    </div>
  );
}

export function SectionMore({ href, label }: { href: string; label: string }) {
  return <div className="mt-5 hidden justify-center m:flex"><RingButton href={href}>{label}</RingButton></div>;
}

export const SECTION = 'scroll-mt-24 border-t border-(--line) px-[72px] py-[104px] m:scroll-mt-[68px] m:px-4 m:py-[52px]';
