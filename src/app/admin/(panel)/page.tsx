import Link from 'next/link';
import { ArticleList } from '@/components/admin/ArticleList';
import { Head } from '@/components/admin/common';
import { Icon, type IconName } from '@/components/Icon';
import { getAllArticles } from '@/lib/content';
import { requirePage } from '@/lib/panel';
import type { Permission } from '@/lib/types';
import { can } from '@/lib/users';

const TILES: { need: Permission; href: string; icon: IconName; title: string; text: string }[] = [
  { need: 'stories', href: '/admin/stories', icon: 'story', title: 'استوری جدید', text: 'یک عکس؛ ۲۴ ساعت بالای صفحه‌ی اول' },
  { need: 'articles', href: '/admin/articles/new', icon: 'plus', title: 'نوشتن مقاله‌ی جدید', text: 'عنوان، عکس و متن؛ سه قدم ساده' },
  { need: 'prices', href: '/admin/prices', icon: 'price', title: 'به‌روزرسانی قیمت‌ها', text: 'عددها را عوض کنید و ذخیره بزنید' },
  { need: 'products', href: '/admin/products', icon: 'box', title: 'ویرایش محصولات', text: 'عکس و توضیح هر محصول' },
  { need: 'pages', href: '/admin/pages', icon: 'text', title: 'ویرایش متن صفحه‌ها', text: 'درباره ما و بازرگانی' },
];

export default async function AdminHome() {
  const user = await requirePage();
  const articles = can(user, 'articles') ? (await getAllArticles()).slice(0, 3) : [];
  return (
    <>
      <Head title={`سلام ${user.name}، خوش آمدید`} sub="چه کاری می‌خواهید انجام دهید؟" />
      <div className="grid">
        {TILES.filter((t) => can(user, t.need)).map((t) => (
          <Link key={t.href} href={t.href} className="tile"><Icon name={t.icon} size={30} stroke={1.5} className="text-(--primary-hover)" /><b className="text-lg">{t.title}</b><span className="text-[13px] text-(--muted)">{t.text}</span></Link>
        ))}
      </div>
      {articles.length > 0 && <section className="card"><h2 className="mb-1.5 text-lg font-extrabold">آخرین مقاله‌ها</h2><ArticleList articles={articles} search={false} /></section>}
    </>
  );
}
