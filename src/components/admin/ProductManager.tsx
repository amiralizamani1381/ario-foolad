'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { imageSrc } from '@/lib/images';
import type { Product } from '@/lib/types';
import { FilePick, shrink, useSave } from './common';

function ProductCard({ product, dragHandle }: { product: Product; dragHandle: React.ReactNode }) {
  const { send, busy, notify, toast } = useSave();
  const [form, setForm] = useState(product);

  const changeImage = async (file: File) => {
    try {
      const data = new FormData();
      data.set('image', await shrink(file), 'image.webp');
      const uploaded = await send<{ url: string }>('/api/admin/images', 'POST', data, '');
      if (uploaded) setForm((f) => ({ ...f, image: uploaded.url }));
    } catch {
      notify('این عکس خوانده نشد.', true);
    }
  };

  return (
    <section className="card flex flex-col gap-3">
      {dragHandle}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageSrc(form.image, 'mobile')} alt={form.alt} className="aspect-[16/10] w-full rounded-[14px] object-cover" />
      <label className="f">نام محصول<input className="in" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, alt: form.alt })} /></label>
      <label className="f">درباره‌ی محصول<textarea className="in" rows={3} value={form.info} onChange={(e) => setForm({ ...form, info: e.target.value })} /></label>
      <label className="f">آدرس در لینک<input className="in" dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /><small>فقط حروف انگلیسی کوچک، عدد و خط‌تیره. آدرس سایت: /products/{form.slug || '...'}</small></label>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="b p" disabled={busy} onClick={() => send('/api/admin/products', 'POST', { ...form, id: product.slug })}>ذخیره</button>
        <FilePick label="عوض‌کردن عکس" className="b" onFile={changeImage} />
        <Link className="b" href="/admin/prices">قیمت‌ها</Link>
        <button type="button" className="b d" onClick={() => confirm(`«${product.name}» با قیمت‌هایش حذف شود؟`) && send(`/api/admin/products?slug=${product.slug}`, 'DELETE', undefined, 'حذف شد')}>حذف</button>
      </div>
      {toast}
    </section>
  );
}

export function ProductManager({ products }: { products: Product[] }) {
  const { send, toast } = useSave();
  const [order, setOrder] = useState(() => products.map((p) => p.slug));
  const dragFrom = useRef<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const ordered = order.map((slug) => bySlug.get(slug)).filter((p): p is Product => Boolean(p));

  const add = () => {
    const name = prompt('نام محصول جدید را بنویسید')?.trim();
    if (name) void send('/api/admin/products', 'POST', { name }, 'محصول ساخته شد');
  };

  const moveTo = (to: number) => {
    const from = dragFrom.current;
    dragFrom.current = null;
    setDragOver(null);
    if (from === null || from === to) return;
    const next = [...order];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setOrder(next);
    void send('/api/admin/products', 'PUT', { order: next }, '');
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2"><button type="button" className="b p" onClick={add}><Icon name="plus" size={18} />محصول (دسته‌ی) جدید</button><small className="text-(--muted)">ترتیب با گرفتن دسته‌ی ⠿ و کشیدن عوض می‌شود؛ همان ترتیب در سایت و تب‌های قیمت دیده می‌شود.</small></div>
      <div className="grid !grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
        {ordered.map((p, i) => (
          <div key={p.slug} className={dragOver === i ? 'outline-2 outline-dashed outline-(--primary) rounded-[20px]' : ''}
            onDragOver={(e) => { e.preventDefault(); setDragOver(i); }} onDragLeave={() => setDragOver((d) => (d === i ? null : d))} onDrop={() => moveTo(i)}>
            <ProductCard product={p} dragHandle={
              <span className="flex w-fit cursor-grab items-center gap-1 self-start text-xs font-bold text-(--muted) active:cursor-grabbing" draggable
                onDragStart={(e) => { dragFrom.current = i; e.dataTransfer.effectAllowed = 'move'; }} onDragEnd={() => setDragOver(null)}>
                <Icon name="grip" size={16} />ترتیب
              </span>
            } />
          </div>
        ))}
      </div>
      {toast}
    </>
  );
}
