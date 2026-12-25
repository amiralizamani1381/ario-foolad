import { fail, guarded, text } from '@/lib/api';
import { getAllArticles } from '@/lib/content';
import { saveDoc } from '@/lib/db';
import type { Article } from '@/lib/types';
import { todayJalali } from '@/lib/utils';

export async function POST(request: Request) {
  return guarded('articles', async () => {
    const input = (await request.json()) as Partial<Article>;
    const list = await getAllArticles();
    const old = list.find((a) => a.slug === input.slug);
    const article: Article = {
      slug: old?.slug ?? `a${Date.now()}`,
      title: text(input.title), excerpt: text(input.excerpt, 400), body: text(input.body, 30000),
      image: text(input.image), alt: text(input.alt), published: Boolean(input.published),
      date: old?.published ? old.date : todayJalali(),
    };
    if (!article.title) return fail('عنوان مقاله را بنویسید.');
    if (article.published && (!article.excerpt || !article.body || !article.image)) return fail('برای انتشار، خلاصه، عکس و متن لازم است.');
    await saveDoc('articles', [article, ...list.filter((a) => a.slug !== article.slug)]);
    return Response.json(article);
  });
}

export async function DELETE(request: Request) {
  return guarded('articles', async () => {
    const slug = new URL(request.url).searchParams.get('slug');
    await saveDoc('articles', (await getAllArticles()).filter((a) => a.slug !== slug));
    return Response.json({ ok: true });
  });
}
