import { notFound } from 'next/navigation';
import { ArticleForm } from '@/components/admin/ArticleForm';
import { Head } from '@/components/admin/common';
import { getAllArticles } from '@/lib/content';
import { requirePage } from '@/lib/panel';

export default async function EditArticle({ params }: PageProps<'/admin/articles/[slug]'>) {
  await requirePage('articles');
  const { slug } = await params;
  const article = slug === 'new' ? null : (await getAllArticles()).find((a) => a.slug === slug);
  if (article === undefined) notFound();
  return (<><Head title={article ? 'ویرایش مقاله' : 'مقاله‌ی جدید'} sub="سه قدم ساده؛ تا «انتشار» را نزنید در سایت دیده نمی‌شود" /><ArticleForm article={article} /></>);
}
