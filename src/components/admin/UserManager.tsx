'use client';
import { useState } from 'react';
import { PERMISSIONS, type Permission } from '@/lib/types';
import { useSave } from './common';

type Person = { id: string; name: string; username: string; perms: Permission[] };
const EMPTY = { id: '', name: '', username: '', password: '', perms: ['stories', 'articles'] as Permission[] };

export function UserManager({ people }: { people: Person[] }) {
  const { send, busy, toast } = useSave();
  const [form, setForm] = useState(EMPTY);
  const editing = Boolean(form.id);
  const toggle = (key: Permission) => setForm((f) => ({ ...f, perms: f.perms.includes(key) ? f.perms.filter((p) => p !== key) : [...f.perms, key] }));
  const names = (perms: Permission[]) => PERMISSIONS.filter((p) => perms.includes(p.key)).map((p) => p.label).join('، ') || 'بدون دسترسی';

  const save = async () => { if (await send('/api/admin/admins', 'POST', form, editing ? 'ذخیره شد' : 'ادمین ساخته شد')) setForm(EMPTY); };
  const resetPassword = (p: Person) => {
    const password = prompt(`رمز تازه برای ${p.name} (دست‌کم ۸ حرف)`);
    if (password) void send('/api/admin/admins', 'POST', { id: p.id, password }, 'رمز عوض شد');
  };

  return (
    <>
      <section className="card">
        <div className="row"><span className="flex size-11 items-center justify-center rounded-full bg-[rgba(210,64,26,.18)] font-extrabold">م</span><span className="flex-1 font-bold">مدیرعامل<br /><small className="font-normal text-(--muted)">دسترسی کامل</small></span><span className="tag">شما</span></div>
        {people.map((p) => (
          <div key={p.id} className="row">
            <span className="flex size-11 items-center justify-center rounded-full bg-[rgba(210,64,26,.18)] font-extrabold">{p.name[0]}</span>
            <span className="min-w-40 flex-1 font-bold">{p.name} <small className="font-normal text-(--muted)" dir="ltr">({p.username})</small><br /><small className="font-normal text-(--muted)">{names(p.perms)}</small></span>
            <button type="button" className="b s" onClick={() => setForm({ ...p, password: '' })}>ویرایش</button>
            <button type="button" className="b s" onClick={() => resetPassword(p)}>رمز تازه</button>
            <button type="button" className="b s d" onClick={() => confirm(`${p.name} حذف شود؟`) && send(`/api/admin/admins?id=${p.id}`, 'DELETE', undefined, 'حذف شد')}>حذف</button>
          </div>
        ))}
      </section>
      <form className="card flex flex-col gap-3.5" onSubmit={(e) => { e.preventDefault(); void save(); }}>
        <h2 className="text-lg font-extrabold">{editing ? 'ویرایش ادمین' : 'ساخت ادمین جدید'}</h2>
        <div className="grid">
          <label className="f">نام و نام خانوادگی<input className="in" value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label className="f">نام کاربری<input className="in" dir="ltr" value={form.username} required disabled={editing} autoComplete="off" onChange={(e) => setForm({ ...form, username: e.target.value })} /></label>
          {!editing && <label className="f">رمز اولیه<input className="in" type="password" dir="ltr" value={form.password} required minLength={8} autoComplete="new-password" onChange={(e) => setForm({ ...form, password: e.target.value })} /><small>دست‌کم ۸ حرف.</small></label>}
        </div>
        <fieldset className="f m-0 border-0 p-0"><legend className="mb-1.5 p-0">به کدام بخش‌ها دسترسی داشته باشد؟</legend>
          <div className="checks">{PERMISSIONS.map((p) => <label key={p.key} className="check"><input type="checkbox" checked={form.perms.includes(p.key)} onChange={() => toggle(p.key)} />{p.label}</label>)}</div>
        </fieldset>
        <div className="flex gap-2.5"><button type="submit" className="b p" disabled={busy}>{editing ? 'ذخیره' : 'ساخت ادمین'}</button>{editing && <button type="button" className="b" onClick={() => setForm(EMPTY)}>انصراف</button>}</div>
      </form>
      {toast}
    </>
  );
}
