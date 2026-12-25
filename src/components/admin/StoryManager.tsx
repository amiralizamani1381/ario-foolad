'use client';
import { useState } from 'react';
import { STORY_HOURS, type Story } from '@/lib/types';
import { faDigits } from '@/lib/utils';
import { DropZone, shrink, useSave } from './common';

export function StoryManager({ stories, now }: { stories: Story[]; now: number }) {
  const { send, busy, notify, toast } = useSave();
  const [file, setFile] = useState<Blob | null>(null);
  const [preview, setPreview] = useState('');
  const [buttonText, setText] = useState('');
  const [buttonLink, setLink] = useState('');

  const pick = async (chosen: File) => {
    try {
      const small = await shrink(chosen);
      setFile(small);
      setPreview(URL.createObjectURL(small));
    } catch {
      notify('این عکس خوانده نشد. یک عکس دیگر انتخاب کنید.', true);
    }
  };

  const publish = async () => {
    if (!file) return notify('عکس را انتخاب کنید.', true);
    const data = new FormData();
    data.set('image', file, 'story.webp');
    data.set('buttonText', buttonText);
    data.set('buttonLink', buttonLink);
    if (await send('/api/admin/stories', 'POST', data, 'استوری منتشر شد')) { setFile(null); setPreview(''); setText(''); setLink(''); }
  };

  return (
    <>
      <section className="card step"><b>۱</b><div><h2 className="text-lg font-extrabold">عکس استوری</h2><DropZone preview={preview} onFile={pick} hint="عکس عمودی بهتر دیده می‌شود." /></div></section>
      <section className="card step"><b>۲</b><div>
        <h2 className="text-lg font-extrabold">دکمه‌ی پایین استوری (اختیاری)</h2>
        <label className="f">نوشته‌ی دکمه<input className="in" value={buttonText} maxLength={40} placeholder="مثلاً: تماس بگیرید" onChange={(e) => setText(e.target.value)} /></label>
        <label className="f">لینک دکمه<input className="in" dir="ltr" value={buttonLink} placeholder="tel:02177913030  /  https://..." onChange={(e) => setLink(e.target.value)} /><small>برای تماس: tel:شماره — برای سایت دیگر: https://</small></label>
      </div></section>
      <div><button type="button" className="b p" disabled={busy} onClick={publish}>{busy ? 'در حال ارسال…' : 'انتشار استوری'}</button></div>
      <section className="card">
        <h2 className="mb-1.5 text-lg font-extrabold">استوری‌های فعال</h2>
        {!stories.length && <p className="text-sm text-(--muted)">استوری فعالی نیست؛ نوار استوری در سایت دیده نمی‌شود.</p>}
        {stories.map((s) => (
          <div key={s.id} className="row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/stories/${s.id}/image`} alt="" className="thumb" />
            <span className="min-w-40 flex-1 font-bold">{s.buttonText || 'بدون دکمه'}<br /><small className="font-normal text-(--muted)">{faDigits(Math.max(1, Math.ceil((s.createdAt + STORY_HOURS * 3600_000 - now) / 3600_000)))} ساعت مانده</small></span>
            <button type="button" className="b s d" onClick={() => confirm('این استوری حذف شود؟') && send(`/api/admin/stories?id=${s.id}`, 'DELETE', undefined, 'حذف شد')}>حذف</button>
          </div>
        ))}
      </section>
      {toast}
    </>
  );
}
