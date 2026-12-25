import type { Metadata } from 'next';
import { NewsCard } from '@/components/NewsCard';
import { PageHead } from '@/components/PageHead';
import { MoreList } from '@/components/MoreList';
import { getArticles } from '@/lib/content';

export const revalidate = 60;

export const metadata: Metadata = { title: 'اخبار و مقالات فولاد', description: 'تازه‌ترین اخبار و مقالات بازار فولاد، شمش، میلگرد و صنعت ذوب.', alternates: { canonical: '/news' } };

export default async function News() {
  const articles = await getArticles();
  return (
    <>
      <PageHead title="اخبار و مقالات" crumbs={[{ label: 'اخبار و مقالات' }]} />
      <div className="px-[72px] pt-14 pb-24 m:px-4 m:pt-5 m:pb-8">
        <MoreList label="مقالات بیشتر" className="grid grid-cols-3 gap-7 m:grid-cols-1 m:gap-6">
          {articles.map((a) => <NewsCard key={a.slug} article={a} />)}
        </MoreList>
      </div>
    </>
  );
}
