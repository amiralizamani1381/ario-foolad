'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon, type IconName } from '@/components/Icon';

export type MenuItem = { href: string; label: string; icon: IconName; ceo?: boolean };

export function SideNav({ items, brand }: { items: MenuItem[]; brand: React.ReactNode }) {
  const path = usePathname();
  const active = (href: string) => (href === '/admin' ? path === href : path.startsWith(href));
  return (
    <nav className="side" aria-label="منوی پنل">
      <Link href="/admin" className="brand mb-3 !text-(--text)">{brand}<span>پنل آریو فولاد</span></Link>
      {items.map((item) => (
        <Link key={item.href} href={item.href} className={active(item.href) ? 'on' : ''}>
          <Icon name={item.icon} size={19} />{item.label}{item.ceo && <span className="ceo">مدیرعامل</span>}
        </Link>
      ))}
      <a href="/" target="_blank"><Icon name="globe" size={19} />دیدن سایت</a>
      <form method="post" action="/api/admin/logout"><button type="submit" className="out"><Icon name="out" size={19} />خروج</button></form>
    </nav>
  );
}
