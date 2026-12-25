import { SideNav, type MenuItem } from '@/components/admin/SideNav';
import { Logo } from '@/components/Logo';
import { requirePage } from '@/lib/panel';
import { can } from '@/lib/users';
import type { Permission } from '@/lib/types';

export const dynamic = 'force-dynamic';

const MENU: (MenuItem & { need?: Permission | 'ceo' })[] = [
  { href: '/admin', label: 'خانه', icon: 'home' },
  { href: '/admin/stories', label: 'استوری', icon: 'story', need: 'stories' },
  { href: '/admin/articles', label: 'مقالات', icon: 'doc', need: 'articles' },
  { href: '/admin/products', label: 'محصولات', icon: 'box', need: 'products' },
  { href: '/admin/prices', label: 'لیست قیمت', icon: 'price', need: 'prices' },
  { href: '/admin/pages', label: 'متن صفحه‌ها', icon: 'text', need: 'pages' },
  { href: '/admin/users', label: 'ادمین‌ها', icon: 'users', need: 'ceo', ceo: true },
  { href: '/admin/settings', label: 'تنظیمات', icon: 'gear', need: 'settings' },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePage();
  const items = MENU.filter((m) => !m.need || can(user, m.need)).map(({ need: _need, ...item }) => item);
  return (
    <div className="adm">
      <SideNav items={items} brand={<Logo width={38} />} />
      <main className="main">{children}</main>
    </div>
  );
}
