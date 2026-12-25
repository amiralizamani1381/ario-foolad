'use client';
import { useState } from 'react';
import type { Pages, Settings } from '@/lib/types';
import { useSave } from './common';

export function PagesForm({ pages }: { pages: Pages }) {
  const { send, busy, toast } = useSave();
  const [form, setForm] = useState(pages);
  const blocks = [['about', 'درباره ما'], ['domestic', 'بازرگانی داخلی'], ['foreign', 'بازرگانی خارجی']] as const;
  return (
    <>
      {blocks.map(([key, label]) => (
        <section key={key} className="card flex flex-col gap-3">
          <label className="f">{label}<textarea className="in" rows={4} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>
          <div><button type="button" className="b p" disabled={busy} onClick={() => send('/api/admin/pages', 'PUT', { [key]: form[key] })}>ذخیره</button></div>
        </section>
      ))}
      {toast}
    </>
  );
}

export function SettingsForm({ settings }: { settings: Settings }) {
  const { send, busy, toast } = useSave();
  const [form, setForm] = useState(settings);
  const field = (key: keyof Settings, label: string, placeholder = '', hint = '') => (
    <label className="f">{label}<input className="in" dir="ltr" value={form[key]} placeholder={placeholder} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />{hint && <small>{hint}</small>}</label>
  );
  return (
    <>
      <section className="card flex flex-col gap-3.5">
        <h2 className="text-lg font-extrabold">لینک‌ها</h2>
        <div className="grid">{field('telegram', 'تلگرام', 'https://t.me/...')}{field('whatsapp', 'واتساپ', 'https://wa.me/...')}{field('bale', 'کانال بله', 'https://ble.ir/...')}{field('english', 'سایت انگلیسی', 'https://...')}</div>
      </section>
      <section className="card flex flex-col gap-3.5">
        <h2 className="text-lg font-extrabold">اطلاعات تماس</h2>
        <div className="grid">{field('phone1', 'تلفن اول')}{field('phone2', 'تلفن دوم')}{field('email', 'ایمیل دریافت پیام‌ها', '', 'پیام‌های فرم تماس به این نشانی می‌رود.')}</div>
        <label className="f">نشانی<textarea className="in" rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
      </section>
      <div><button type="button" className="b p" disabled={busy} onClick={() => send('/api/admin/settings', 'PUT', form)}>ذخیره</button></div>
      {toast}
    </>
  );
}
