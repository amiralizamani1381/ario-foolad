'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Icon } from '@/components/Icon';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { NAV } from '@/config/navigation';
import { SITE } from '@/config/site';
import { cn } from '@/lib/utils';
import { ExternalLink } from './ExternalLink';
import { useSettings } from './SettingsContext';
import { faDigits, phoneHref } from '@/lib/utils';

// هدر: لوگو راست و منو؛ در موبایل منوی کوچک
export function Header({ logo }: { logo: React.ReactNode }) {
  const path = usePathname();
  const { phone1 } = useSettings();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));
  const lang = 'pill w-11 text-xs font-bold';

  return (
    <header className="sticky top-0 z-40 flex h-24 items-center justify-between border-b border-(--line) bg-[rgba(8,9,11,.94)] px-[72px] backdrop-blur-md m:h-[68px] m:px-4 max-[1280px]:px-6">
      <Link href="/" className="flex items-center gap-3 m:hidden" aria-label={SITE.name}>
        {logo}
        <span className="flex flex-col leading-[1.35] max-[1100px]:hidden">
          <span className="text-[17px] font-extrabold max-[1280px]:text-sm">{SITE.name}</span>
          <span dir="ltr" className="text-center text-[11px] text-(--muted) max-[1280px]:text-[10px]">{SITE.nameEn}</span>
        </span>
      </Link>

      <nav className="nav mt-4 flex gap-[34px] text-base font-semibold m:hidden max-[1280px]:gap-[18px] max-[1280px]:text-sm" aria-label="منوی اصلی">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className={cn(active(item.href) ? 'on text-(--text)' : 'text-(--muted)')}>{item.label}</Link>
        ))}
      </nav>

      <button type="button" className="pill hidden w-11 m:inline-flex" aria-label="منو" aria-expanded={open} onClick={() => setOpenOn(open ? null : path)}>
        <MenuToggleIcon open={open} className="size-[30px]" />
      </button>

      <div className="flex items-center gap-2.5 m:gap-1.5">
        <a href={phoneHref(phone1)} className="pill gap-2.5 px-[18px] text-[15px] m:w-11 m:px-0" aria-label="تماس تلفنی">
          <span dir="ltr" className="m:hidden max-[1100px]:hidden">{faDigits(phone1)}</span>
          <Icon name="phone" size={18} className="text-(--primary) m:text-(--text)" />
        </a>
        <ExternalLink to="english" label="English website" className={cn(lang, 'w-auto gap-2 px-4 m:w-11 m:px-0')}>
          <Icon name="globe" size={17} className="m:hidden" />
          <span className="translate-y-0.5 leading-none">EN</span>
        </ExternalLink>
      </div>

      <nav className={cn('mnav hidden m:flex', open && 'open')} aria-label="منوی موبایل">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpenOn(null)} className={cn(active(item.href) && 'on')}>{item.label}</Link>
        ))}
        <div dir="ltr" className="mt-1.5 flex gap-1 rounded-full border border-(--line) p-1 text-center text-xs font-bold">
          <ExternalLink to="english" label="English" className="flex-1 py-1">English</ExternalLink>
          <span className="flex-1 rounded-full bg-(--primary) py-1 text-(--on-primary)">فارسی</span>
        </div>
      </nav>
    </header>
  );
}
