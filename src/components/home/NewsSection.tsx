'use client';
import { Children, useRef, useState } from 'react';
import { SECTION, SectionMore, SectionTitle } from './SectionTitle';

// دسکتاپ سه ستون؛ موبایل ورق‌زدن افقی با نقطه‌ها
export function NewsSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const onScroll = () => {
    const box = ref.current;
    const card = box?.firstElementChild as HTMLElement | null;
    if (box && card) setCurrent(Math.round(Math.abs(box.scrollLeft) / (card.offsetWidth + 12)));
  };
  return (
    <section className={SECTION}>
      <SectionTitle title="آخرین اخبار و مقالات" more={{ href: '/news', label: 'مشاهده همه اخبار' }} />
      <div ref={ref} onScroll={onScroll} className="slider !grid grid-cols-3 !gap-7 !overflow-visible !m-0 !p-0 m:!flex m:!gap-3 m:!overflow-x-auto m:!-mx-4 m:!px-4">{children}</div>
      <div className="dotsnav !hidden m:!flex" aria-hidden="true">{Children.map(children, (_, i) => <i className={i === current ? 'on' : ''} />)}</div>
      <SectionMore href="/news" label="مشاهده همه مقالات" />
    </section>
  );
}
