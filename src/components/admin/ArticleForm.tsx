'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { imageSrc } from '@/lib/images';
import type { Article } from '@/lib/types';
import { DropZone, FilePick, shrink, useSave } from './common';

export function ArticleForm({ article }: { article: Article | null }) {
  const router = useRouter();
  const { send, busy, notify, toast } = useSave();
  const [form, setForm] = useState({ slug: article?.slug ?? '', title: article?.title ?? '', excerpt: article?.excerpt ?? '', body: article?.body ?? '', image: article?.image ?? '', alt: article?.alt ?? '' });
  const body = useRef<HTMLTextAreaElement>(null);
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  const upload = async (file: File) => {
    try {
      const data = new FormData();
      data.set('image', await shrink(file), 'image.webp');
      return (await send<{ url: string }>('/api/admin/images', 'POST', data, ''))?.url ?? null;
    } catch {
      notify('این عکس خوانده نشد. یک عکس دیگر انتخاب کنید.', true);
      return null;
    }
  };
  // تیتر، متن ساده یا عکس در محل نشانگر
  const insert = (piece: string) => {
    const at = body.current?.selectionStart ?? form.body.length;
    set({ body: `${form.body.slice(0, at)}${at ? '\n' : ''}${piece}${form.body.slice(at)}` });
    body.current?.focus();
  };
  const save = async (published: boolean) => {
    const saved = await send<Article>('/api/admin/articles', 'POST', { ...form, id: article?.slug, published }, published ? 'مقاله منتشر شد' : 'پیش‌نویس ذخیره شد');
    if (saved) router.replace('/admin/articles');
  };

  return (
    <>
      <section className="card step"><b>۱</b><div>
        <h2 className="text-lg font-extrabold">عنوان و خلاصه</h2>
        <label className="f">عنوان مقاله<input className="in" value={form.title} placeholder="مثلاً: کاربرد میلگرد در ساختمان" onChange={(e) => set({ title: e.target.value })} /></label>
        <label className="f">خلاصه<textarea className="in" rows={2} value={form.excerpt} placeholder="یک یا دو جمله" onChange={(e) => set({ excerpt: e.target.value })} /><small>همین متن زیر کارت مقاله دیده می‌شود.</small></label>
        <label className="f">آدرس در لینک<input className="in" dir="ltr" value={form.slug} placeholder="مثلاً: rebar-price" onChange={(e) => set({ slug: e.target.value })} /><small>فقط حروف انگلیسی کوچک، عدد و خط‌تیره؛ خالی بگذارید تا خودکار ساخته شود. آدرس سایت: /news/{form.slug || '...'}</small></label>
      </div></section>
      <section className="card step"><b>۲</b><div>
        <h2 className="text-lg font-extrabold">عکس مقاله</h2>
        <DropZone preview={form.image ? imageSrc(form.image, 'tablet') : ''} onFile={async (f) => { const url = await upload(f); if (url) set({ image: url }); }} hint="هر اندازه‌ای باشد، خودش برش می‌خورد و سبک می‌شود." />
        <label className="f">توضیح عکس (برای گوگل)<input className="in" value={form.alt} placeholder="در عکس چه چیزی دیده می‌شود؟" onChange={(e) => set({ alt: e.target.value })} /></label>
      </div></section>
      <section className="card step"><b>۳</b><div>
        <h2 className="text-lg font-extrabold">متن مقاله</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="b s" onClick={() => insert('## ')}>تیتر</button>
          <button type="button" className="b s" onClick={() => insert('\n')}>متن ساده</button>
          <FilePick label="عکس داخل متن" onFile={async (f) => { const url = await upload(f); if (url) insert(`[عکس:${url}]\n`); }} />
        </div>
        <textarea ref={body} className="in" rows={12} value={form.body} placeholder="متن را اینجا بنویسید" aria-label="متن مقاله" onChange={(e) => set({ body: e.target.value })} />
        <small className="text-xs text-(--muted)">هر خط یک پاراگراف است. خطی که با ## شروع شود تیتر می‌شود.</small>
      </div></section>
      <div className="flex flex-wrap gap-2.5">
        <button type="button" className="b p" disabled={busy} onClick={() => save(true)}>انتشار مقاله</button>
        <button type="button" className="b" disabled={busy} onClick={() => save(false)}>ذخیره‌ی پیش‌نویس</button>
        <Link className="b" href="/admin/articles">انصراف</Link>
      </div>
      {toast}
    </>
  );
}
