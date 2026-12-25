import Link from 'next/link';
import { ArticleList } from '@/components/admin/ArticleList';
import { Head } from '@/components/admin/common';
import { Icon } from '@/components/Icon';
import { getAllArticles } from '@/lib/content';
import { requirePage } from '@/lib/panel';

export default async function ArticlesAdmin() {
  await requirePage('articles');
  return (
    <>
      <Head title="مقالات" sub="جدیدترین‌ها بالای فهرست هستند"><Link className="b p" href="/admin/articles/new"><Icon name="plus" size={18} />مقاله‌ی جدید</Link></Head>
      <section className="card flex flex-col gap-2.5"><ArticleList articles={await getAllArticles()} /></section>
    </>
  );
}
