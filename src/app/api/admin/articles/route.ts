import { fail, guarded, text } from '@/lib/api';
import { getAllArticles } from '@/lib/content';
import { saveDoc } from '@/lib/db';
import type { Article } from '@/lib/types';
import { slugify, todayJalali } from '@/lib/utils';

export async function POST(request: Request) {
  return guarded('articles', async () => {
    const input = (await request.json()) as Partial<Article> & { id?: string };
    const list = await getAllArticles();
    // id آدرس قبلی است (برای پیدا کردن رکورد)، slug آدرس تازه‌ای است که کاربر می‌خواهد
    const old = list.find((a) => a.slug === (input.id || input.slug));
    const wanted = slugify(text(input.slug ?? ''));
    const slug = wanted || old?.slug || slugify(text(input.title)) || `a${Date.now()}`;
    if (list.some((a) => a.slug === slug && a.slug !== old?.slug)) return fail('این آدرس قبلاً برای مقاله‌ی دیگری استفاده شده؛ یک آدرس دیگر بنویسید.');
    const article: Article = {
      slug,
      title: text(input.title), excerpt: text(input.excerpt, 400), body: text(input.body, 30000),
      image: text(input.image), alt: text(input.alt), published: Boolean(input.published),
      date: old?.published ? old.date : todayJalali(),
    };
    if (!article.title) return fail('عنوان مقاله را بنویسید.');
    if (article.published && (!article.excerpt || !article.body || !article.image)) return fail('برای انتشار، خلاصه، عکس و متن لازم است.');
    await saveDoc('articles', [article, ...list.filter((a) => a.slug !== (old ? old.slug : slug))]);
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
