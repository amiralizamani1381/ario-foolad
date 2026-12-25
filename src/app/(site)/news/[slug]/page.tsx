import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MoreList } from '@/components/MoreList';
import { Crumbs } from '@/components/PageHead';
import { RingButton } from '@/components/ui/buttons';
import { ArticleBody } from '@/components/ArticleBody';
import { getArticles } from '@/lib/content';
import { imageSrc } from '@/lib/images';

export const revalidate = 60;
import { faDate } from '@/lib/utils';

export const generateStaticParams = async () => (await getArticles()).map((a) => ({ slug: a.slug }));
const find = async (slug: string) => (await getArticles()).find((a) => a.slug === slug);

export async function generateMetadata({ params }: PageProps<'/news/[slug]'>): Promise<Metadata> {
  const article = await find((await params).slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt, alternates: { canonical: `/news/${article.slug}` }, openGraph: { type: 'article', images: imageSrc(article.image, 'desktop') } };
}

export default async function ArticlePage({ params }: PageProps<'/news/[slug]'>) {
  const article = await find((await params).slug);
  if (!article) notFound();
  const others = (await getArticles()).filter((a) => a.slug !== article.slug);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-16 px-[72px] pt-12 pb-24 m:grid-cols-1 m:gap-10 m:px-4 m:pt-[22px] m:pb-10">
      <article className="min-w-0">
        <Crumbs items={[{ label: 'اخبار و مقالات', href: '/news' }, { label: article.title }]} />
        <h1 className="mt-4 mb-2 text-[40px] leading-[1.7] font-extrabold text-balance m:text-[23px]">{article.title}</h1>
        <div className="mb-7 flex items-center gap-2.5 text-[13px] text-(--muted) m:mb-[18px]"><i className="h-0.5 w-5 bg-(--primary)" />{faDate(article.date)}</div>
        <Image src={imageSrc(article.image, 'desktop')} alt={article.alt || `تصویر مقاله: ${article.title}`} width={900} height={900} preload quality={50} sizes="(max-width:820px) 100vw, 65vw" className="aspect-[21/10] h-auto w-full rounded-3xl border border-(--line) object-cover m:aspect-[4/3] m:rounded-2xl" />
        <p className="mt-8 text-[19px] leading-[2.3] font-semibold m:mt-[22px] m:text-[15px]">{article.excerpt}</p>
        <ArticleBody body={article.body} />
      </article>
      <aside className="sticky top-[120px] flex flex-col gap-3 m:static">
        <h2 className="mb-1 text-lg font-extrabold">همه مقالات</h2>
        <MoreList label="بیشتر" className="flex flex-col gap-3">
          {others.map((a) => (
            <Link key={a.slug} href={`/news/${a.slug}`} className="more flex items-center gap-3 rounded-2xl border border-(--line) p-2.5">
              <Image src={imageSrc(a.image, 'mobile')} alt="" width={76} height={76} className="size-[76px] flex-none rounded-[10px] object-cover" />
              <span className="flex flex-col gap-1"><span className="text-sm leading-[1.8] font-bold">{a.title}</span><span className="text-xs text-(--muted)">{faDate(a.date)}</span></span>
            </Link>
          ))}
        </MoreList>
        <div className="mt-2.5 flex justify-center"><RingButton href="/news">مشاهده همه مقالات</RingButton></div>
      </aside>
    </div>
  );
}
