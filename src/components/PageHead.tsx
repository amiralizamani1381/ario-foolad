import Link from 'next/link';
import { Fragment } from 'react';

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="crumb flex flex-wrap gap-1.5 text-[10.5px] text-(--muted)" aria-label="مسیر صفحه">
      <Link href="/">صفحه اصلی</Link>
      {items.map((item) => (
        <Fragment key={item.label}>
          <span className="text-(--primary)">/</span>
          {item.href ? <Link href={item.href}>{item.label}</Link> : <span className="text-xs text-(--text)">{item.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}

export const HEAD_BG = 'border-b border-(--line) bg-[radial-gradient(50%_130%_at_85%_0,rgba(210,64,26,.2),transparent)]';

export function PageHead({ title, crumbs, sub }: { title: string; crumbs: { label: string; href?: string }[]; sub?: string }) {
  return (
    <div className={`${HEAD_BG} px-[72px] pt-[52px] pb-10 m:px-4 m:py-[18px]`}>
      <Crumbs items={crumbs} />
      <h1 className="mt-3.5 text-[46px] leading-relaxed font-extrabold m:mt-2 m:text-[22px]">{title}</h1>
      {sub && <p className="mt-1.5 text-[17px] text-(--muted) m:text-[13px]">{sub}</p>}
    </div>
  );
}
