'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Icon } from '@/components/Icon';

/** ارسال به سرور همراه پیام «ذخیره شد» */
export function useSave() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);
  const notify = (text: string, error = false) => { setToast({ text, error }); setTimeout(() => setToast(null), error ? 5000 : 2500); };

  async function send<T = unknown>(url: string, method: string, body?: unknown, done = 'ذخیره شد'): Promise<T | null> {
    setBusy(true);
    try {
      const form = body instanceof FormData;
      const response = await fetch(url, { method, headers: body && !form ? { 'Content-Type': 'application/json' } : undefined, body: form ? body : body ? JSON.stringify(body) : undefined });
      const result = await response.json().catch(() => ({}));
      if (response.status === 401) { location.href = '/admin/login'; return null; }
      if (!response.ok) { notify(result.error ?? 'ذخیره نشد.', true); return null; }
      if (done) notify(done);
      router.refresh();
      return result as T;
    } catch {
      notify('ارتباط برقرار نشد. اینترنت را بررسی کنید.', true);
      return null;
    } finally {
      setBusy(false);
    }
  }

  const view = <div className={`toast ${toast ? 'on' : ''} ${toast?.error ? 'err' : ''}`} role="status">{toast?.text}</div>;
  return { send, busy, notify, toast: view };
}

export function Head({ title, sub, children }: { title: string; sub: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3.5">
      <div><h1 className="text-[26px] font-extrabold">{title}</h1><p className="text-sm text-(--muted)">{sub}</p></div>
      {children}
    </div>
  );
}

// عکس قبل از ارسال کوچک و سبک می‌شود
export async function shrink(file: File, max = 1600): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('image'))), 'image/webp', 0.84));
}

export function FilePick({ label, onFile, className = 'b s' }: { label: string; onFile: (file: File) => void; className?: string }) {
  return (
    <label className={`${className} cursor-pointer`}>
      {label}
      <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ''; }} />
    </label>
  );
}

export function DropZone({ preview, onFile, hint }: { preview: string; onFile: (file: File) => void; hint: string }) {
  return (
    <label className="drop-zone">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {preview ? <img src={preview} alt="پیش‌نمایش عکس" className="max-h-64 rounded-xl" /> : <Icon name="up" size={30} className="text-(--primary-hover)" />}
      <b>{preview ? 'عوض‌کردن عکس' : 'انتخاب عکس'}</b>
      <span className="text-[13px] text-(--muted)">{hint}</span>
      <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ''; }} />
    </label>
  );
}
