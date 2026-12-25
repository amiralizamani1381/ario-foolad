import type { Metadata } from 'next';
import Link from 'next/link';
import { IranMap } from '@/components/IranMap';
import { PageHead } from '@/components/PageHead';
import { Button } from '@/components/ui/buttons';
import { getPages } from '@/lib/content';
import { cn, faDigits } from '@/lib/utils';

export const metadata: Metadata = { title: 'بازرگانی داخلی و خارجی فولاد', description: 'تأمین، ارسال داخلی و صادرات محصولات فولادی توسط آریو فولاد خاورمیانه.', alternates: { canonical: '/trade' } };

const TABS = {
  domestic: { name: 'بازرگانی داخلی', short: 'داخلی', delivery: 'بار به مقصد داخل کشور ارسال می‌شود.' },
  foreign: { name: 'بازرگانی خارجی', short: 'خارجی', delivery: 'بار با هماهنگی مقصد صادراتی ارسال می‌شود.' },
} as const;

export default async function Trade({ searchParams }: PageProps<'/trade'>) {
  const key = (await searchParams).tab === 'foreign' ? 'foreign' : 'domestic';
  const tab = TABS[key];
  const lead = (await getPages())[key];
  const steps = [['استعلام قیمت', 'محصول، سایز و مقدار مورد نیاز خود را اعلام کنید.'], ['هماهنگی سفارش', 'قیمت و شرایط سفارش با شما نهایی می‌شود.'], ['حمل و تحویل', tab.delivery]];
  return (
    <>
      <PageHead title={tab.name} crumbs={[{ label: 'بازرگانی' }]} />
      <div className="grid grid-cols-2 items-center gap-16 px-[72px] pt-16 pb-24 m:grid-cols-1 m:gap-5 m:px-4 m:pt-5 m:pb-9">
        <div className="trade flex justify-center rounded-3xl border border-(--line) p-9 m:p-[18px]">
          <div className="map w-full max-w-[520px] m:max-w-80"><IranMap domestic={key === 'domestic'} label={`نقشه‌ی ${tab.name}`} id={`map-${key}`} /></div>
        </div>
        <div className="flex flex-col gap-5 m:gap-3.5">
          <div className="flex gap-1 self-start rounded-full border border-(--line) p-1 text-[15px] font-bold m:self-stretch m:text-[13px]">
            {(Object.keys(TABS) as (keyof typeof TABS)[]).map((k) => (
              <Link key={k} href={`/trade?tab=${k}`} scroll={false} className={cn('flex-1 rounded-full px-[30px] py-[7px] text-center', k === key ? 'bg-(--primary) text-white' : 'text-(--muted)')}>{TABS[k].short}</Link>
            ))}
          </div>
          <p className="text-[21px] leading-[2.2] font-bold m:text-[15px]">{lead}</p>
          <ol>
            {steps.map(([title, text], i) => (
              <li key={title} className="flex items-start gap-3.5 border-t border-(--line) py-3.5">
                <b className="flex size-8 flex-none items-center justify-center rounded-full border-2 border-(--primary) text-sm">{faDigits(i + 1)}</b>
                <span className="flex flex-col"><span className="text-lg font-extrabold m:text-sm">{title}</span><span className="text-sm text-(--muted) m:text-[12.5px]">{text}</span></span>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-2.5"><Button href="/contact">تماس با ما</Button><Button href="/products" kind="ghost">مشاهده محصولات</Button></div>
          <p className="rounded-xl border border-dashed border-(--line) px-3 py-2 text-xs text-(--muted)">متن معرفی و مراحل این بخش نمونه است.</p>
        </div>
      </div>
    </>
  );
}
