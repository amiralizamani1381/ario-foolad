'use client';
import Link from 'next/link';
import { useState } from 'react';
import { imageSrc } from '@/lib/images';
import type { Article } from '@/lib/types';
import { faDate } from '@/lib/utils';
import { useSave } from './common';

export function ArticleList({ articles, search = true }: { articles: Article[]; search?: boolean }) {
  const { send, toast } = useSave();
  const [query, setQuery] = useState('');
  const shown = articles.filter((a) => a.title.includes(query.trim()));
  return (
    <>
      {search && <label className="f">جستجو<input className="in" type="search" value={query} placeholder="بخشی از عنوان را بنویسید" onChange={(e) => setQuery(e.target.value)} /></label>}
      <div>
        {!shown.length && <p className="py-3 text-sm text-(--muted)">مقاله‌ای پیدا نشد.</p>}
        {shown.map((a) => (
          <div key={a.slug} className="row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {a.image ? <img src={imageSrc(a.image, 'mobile')} alt="" className="thumb" /> : <span className="thumb bg-white/5" />}
            <span className="min-w-44 flex-1 font-bold">{a.title}<br /><small className="font-normal text-(--muted)">{faDate(a.date)}</small></span>
            <span className={a.published ? 'tag' : 'tag off'}>{a.published ? 'منتشر شده' : 'پیش‌نویس'}</span>
            <Link className="b s" href={`/admin/articles/${a.slug}`}>ویرایش</Link>
            {search && <button type="button" className="b s d" onClick={() => confirm(`«${a.title}» حذف شود؟`) && send(`/api/admin/articles?slug=${a.slug}`, 'DELETE', undefined, 'حذف شد')}>حذف</button>}
          </div>
        ))}
      </div>
      {toast}
    </>
  );
}
