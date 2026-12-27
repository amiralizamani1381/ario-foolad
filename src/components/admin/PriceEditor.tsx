'use client';
import { useRef, useState } from 'react';
import { Change } from '@/components/PriceList';
import { Icon } from '@/components/Icon';
import type { PriceCategory, Product } from '@/lib/types';
import { cn, faDigits, faDate } from '@/lib/utils';
import { useSave } from './common';

type Row = { id: string; grade: string; size: string; irr: string; usd: string; irrPrev: number; usdPrev: number; available: boolean; date?: [number, number, number] };
type Fac = { id: string; name: string; rows: Row[] };

let counter = 0;
const uid = () => `n${(counter += 1)}`;
const num = (v: string) => Number(v.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace('٫', '.').replace(/[^0-9.]/g, '')) || 0;
const show = (n: number) => (n ? faDigits(n.toLocaleString('en-US', { maximumFractionDigits: 2 })).replace(/,/g, '٬').replace('.', '٫') : '');
const emptyRow = (grade = ''): Row => ({ id: uid(), grade, size: '', irr: '', usd: '', irrPrev: 0, usdPrev: 0, available: true });

const toState = (list: PriceCategory[]) => Object.fromEntries(list.map((c) => [c.slug, c.factories.map((f): Fac => ({
  id: uid(), name: f.name,
  rows: f.rows.map((r) => ({ id: uid(), grade: r.grade, size: r.size, irr: show(r.irr), usd: show(r.usd), irrPrev: r.irrPrev, usdPrev: r.usdPrev, available: r.available, date: r.date })),
}))]));

export function PriceEditor({ initial, products }: { initial: PriceCategory[]; products: Product[] }) {
  const [data, setData] = useState<Record<string, Fac[]>>(() => toState(initial));
  const [tab, setTab] = useState(products[0]?.slug ?? '');
  const { send, busy, notify, toast } = useSave();
  const active = products.find((p) => p.slug === tab) ?? products[0];
  const slug = active?.slug ?? '';
  const factories = data[slug] ?? [];

  // ترتیب تب‌های دسته (همان ترتیب محصولات در سایت)
  const [order, setOrder] = useState(() => products.map((p) => p.slug));
  const dragFrom = useRef<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const orderedProducts = order.map((s) => bySlug.get(s)).filter((p): p is Product => Boolean(p));
  const moveTab = (to: number) => {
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

  const setFactories = (change: (list: Fac[]) => Fac[]) => setData((all) => ({ ...all, [slug]: change(all[slug] ?? []) }));
  const setRows = (facId: string, change: (rows: Row[]) => Row[]) => setFactories((list) => list.map((f) => (f.id === facId ? { ...f, rows: change(f.rows) } : f)));
  const setRow = (facId: string, rowId: string, patch: Partial<Row>) => setRows(facId, (rows) => rows.map((r) => (r.id === rowId ? { ...r, ...patch } : r)));

  // با Enter ردیف بعدی با همان «نوع» باز می‌شود
  const nextRow = (event: React.KeyboardEvent, facId: string, row: Row) => {
    if (event.key !== 'Enter' || (event.target as HTMLElement).tagName !== 'INPUT') return;
    event.preventDefault();
    const added = emptyRow(row.grade);
    setRows(facId, (rows) => rows.flatMap((r) => (r.id === row.id ? [r, added] : [r])));
    requestAnimationFrame(() => document.getElementById(`size-${added.id}`)?.focus());
  };

  const save = async () => {
    const body = products.map((p) => ({ slug: p.slug, factories: (data[p.slug] ?? []).map((f) => ({ name: f.name, rows: f.rows.map((r) => ({ grade: r.grade, size: r.size, irr: num(r.irr), usd: num(r.usd), available: r.available })) })) }));
    const saved = await send<PriceCategory[]>('/api/admin/prices', 'PUT', body, 'ذخیره شد و در سایت دیده می‌شود');
    if (saved) setData(toState(saved));
  };

  // دسته‌ها همان محصولات‌اند
  const addCategory = async () => {
    const name = prompt('نام دسته‌ی جدید را بنویسید')?.trim();
    if (!name) return;
    const made = await send<Product>('/api/admin/products', 'POST', { name }, 'دسته ساخته شد');
    if (made) setTab(made.slug);
  };
  const rename = () => {
    const name = prompt('نام تازه‌ی دسته', active?.name)?.trim();
    if (name) void send('/api/admin/products', 'POST', { slug, name });
  };
  const removeCategory = () => confirm('این دسته، محصول و همه‌ی قیمت‌هایش حذف شود؟') && send(`/api/admin/products?slug=${slug}`, 'DELETE', undefined, 'حذف شد');

  // فایل CSV (خروجی اکسل): کارخانه، نوع، سایز، قیمت ریالی، قیمت دلاری
  const importCsv = async (file: File) => {
    if (!/\.csv$/i.test(file.name)) return notify('در اکسل «Save As» بزنید و نوع CSV UTF-8 را انتخاب کنید.', true);
    const lines = (await file.text()).replace(/^﻿/, '').split(/\r?\n/).slice(1).filter(Boolean);
    setFactories((list) => {
      const next = list.map((f) => ({ ...f, rows: [...f.rows] }));
      for (const line of lines) {
        const [factory = '', grade = '', size = '', irr = '', usd = ''] = line.split(/[,;\t]/).map((v) => v.trim());
        let target = next.find((f) => f.name === factory);
        if (!target) next.push((target = { id: uid(), name: factory, rows: [] }));
        target.rows.push({ ...emptyRow(grade), size, irr: show(num(irr)), usd: show(num(usd)) });
      }
      return next;
    });
    notify(`${faDigits(lines.length)} ردیف اضافه شد؛ «ذخیره» را بزنید`);
  };
  const sample = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['﻿کارخانه,نوع,سایز,قیمت ریالی,قیمت دلاری\n'], { type: 'text/csv' }));
    link.download = 'price-sample.csv';
    link.click();
  };

  return (
    <>
      <section className="card flex flex-col gap-3">
        <h2 className="text-lg font-extrabold">بارگذاری از اکسل</h2>
        <p className="text-[13px] text-(--muted)">۱) فایل نمونه را بگیرید. ۲) در اکسل پر کنید و با نوع CSV ذخیره کنید. ۳) همین‌جا بارگذاری کنید؛ ردیف‌ها زیر کارخانه‌ی خودشان در دسته‌ی باز اضافه می‌شوند.</p>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" className="b" onClick={sample}>دریافت فایل نمونه</button>
          <label className="b p cursor-pointer"><Icon name="up" size={18} />انتخاب فایل اکسل<input type="file" accept=".csv,.xlsx" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) void importCsv(f); e.target.value = ''; }} /></label>
        </div>
      </section>

      <div className="plabels !mb-0">
        {orderedProducts.map((p, i) => (
          <button key={p.slug} type="button" aria-pressed={p.slug === slug} draggable
            className={cn(p.slug === slug && 'on', dragOver === i && 'drag-over')}
            onClick={() => setTab(p.slug)}
            onDragStart={(e) => { dragFrom.current = i; e.dataTransfer.effectAllowed = 'move'; }}
            onDragOver={(e) => { e.preventDefault(); setDragOver(i); }}
            onDragLeave={() => setDragOver((d) => (d === i ? null : d))}
            onDrop={() => moveTab(i)}
            onDragEnd={() => setDragOver(null)}
          ><Icon name="grip" size={14} className="opacity-50" />{p.name}</button>
        ))}
        <button type="button" onClick={addCategory}>+ دسته‌ی جدید</button>
      </div>
      <p className="-mt-2.5 text-xs text-(--muted)">ترتیب تب‌ها را می‌توانید بکشید و جابه‌جا کنید؛ همان ترتیب در سایت دیده می‌شود.</p>

      <section className="card">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2.5">
          <h2 className="text-lg font-extrabold">قیمت‌های {active?.name}</h2>
          <span className="flex flex-wrap gap-2"><button type="button" className="b s" onClick={rename}>تغییر نام دسته</button><button type="button" className="b s d" onClick={removeCategory}>حذف دسته</button></span>
        </div>
        <p className="mb-3.5 text-[13px] text-(--muted)">نام کارخانه را یک بار بنویسید و سایزها را زیرش وارد کنید. با زدن Enter ردیف بعدی باز می‌شود.</p>
        {factories.map((f) => (
          <div key={f.id} className="fac">
            <div className="mb-2 flex flex-wrap items-end gap-2.5">
              <label className="f max-w-sm flex-1">نام کارخانه<input className="in" value={f.name} placeholder="مثلاً: ذوب آهن" onChange={(e) => setFactories((l) => l.map((x) => (x.id === f.id ? { ...x, name: e.target.value } : x)))} /></label>
              <button type="button" className="b s d" onClick={() => confirm('این کارخانه و ردیف‌هایش حذف شود؟') && setFactories((l) => l.filter((x) => x.id !== f.id))}>حذف کارخانه</button>
            </div>
            <div className="scroll">
              <table className="tbl ptbl">
                <thead><tr><th>نوع</th><th>سایز</th><th>قیمت ریالی</th><th>قیمت دلاری</th><th>قیمت قبلی</th><th>تغییر</th><th>موجودی</th><th /></tr></thead>
                <tbody>
                  {f.rows.map((r) => (
                    <tr key={r.id} className={r.available ? '' : 'off'} onKeyDown={(e) => nextRow(e, f.id, r)}>
                      {([['grade', 'نوع'], ['size', 'سایز'], ['irr', 'قیمت ریالی'], ['usd', 'قیمت دلاری']] as const).map(([key, label]) => (
                        <td key={key} data-l={label}>
                          <input id={`${key}-${r.id}`} className={`in ${key === 'irr' || key === 'usd' ? 'price' : ''}`} aria-label={label} value={r[key]} inputMode={key === 'irr' || key === 'usd' ? 'decimal' : 'text'}
                            onChange={(e) => setRow(f.id, r.id, { [key]: e.target.value })} onBlur={() => (key === 'irr' || key === 'usd') && setRow(f.id, r.id, { [key]: show(num(r[key])) })} />
                        </td>
                      ))}
                      <td data-l="قیمت قبلی">
                        <span className="block whitespace-nowrap">ریالی: {show(r.irrPrev) || '—'}</span>
                        <span className="block whitespace-nowrap">دلاری: {show(r.usdPrev) || '—'}</span>
                        {r.date && <small className="text-(--muted)">{faDate(r.date)}</small>}
                      </td>
                      <td data-l="تغییر">
                        <span className="block whitespace-nowrap">ریالی: {r.irrPrev ? <Change price={num(r.irr)} prev={r.irrPrev} /> : '—'}</span>
                        <span className="block whitespace-nowrap">دلاری: {r.usdPrev ? <Change price={num(r.usd)} prev={r.usdPrev} /> : '—'}</span>
                      </td>
                      <td data-l="موجودی"><button type="button" role="switch" aria-checked={r.available} aria-label="موجود است" className="switch" onClick={() => setRow(f.id, r.id, { available: !r.available })}><i /><em>{r.available ? 'موجود' : 'ناموجود'}</em></button></td>
                      <td><button type="button" className="b s d" onClick={() => setRows(f.id, (rows) => rows.filter((x) => x.id !== r.id))}>حذف</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" className="b s mt-2.5" onClick={() => setRows(f.id, (rows) => [...rows, emptyRow(rows.at(-1)?.grade)])}>+ ردیف جدید</button>
          </div>
        ))}
        <button type="button" className="b p" onClick={() => setFactories((l) => [...l, { id: uid(), name: '', rows: [emptyRow()] }])}>+ کارخانه‌ی جدید</button>
      </section>

      <div className="save-bar flex flex-wrap items-center gap-2.5">
        <button type="button" className="b p" disabled={busy} onClick={save}>{busy ? 'در حال ذخیره…' : 'ذخیره‌ی قیمت‌ها'}</button>
        <span className="text-[13px] text-(--muted)">تاریخ و درصد تغییر خودکار ثبت می‌شود.</span>
      </div>
      {toast}
    </>
  );
}
