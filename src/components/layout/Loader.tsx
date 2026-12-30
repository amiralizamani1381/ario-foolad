'use client';
import { useEffect, useState } from 'react';

// انیمیشن ورود: فقط هنگام باز شدن سایت؛ تا تمام نشده صفحه اسکرول نمی‌خورد
export function Loader({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finish = () => {
      root.classList.remove('lock');
      root.classList.add('loaded');
      setDone(true);
    };
    if (reduced) { finish(); return; }
    history.scrollRestoration = 'manual';
    // قفل اسکرول با overflow:hidden (کلاس lock) کافی است؛ گوش‌دادن دستی به wheel/touchmove
    // روی موبایل هر لمس را مجبور می‌کرد منتظر جاوااسکریپت بماند و همزمان با انیمیشن، لگ ایجاد می‌کرد
    root.classList.add('lock');
    const timer = setTimeout(finish, 3000);
    return () => { clearTimeout(timer); root.classList.remove('lock'); };
  }, []);
  return done ? null : <div className="loader" aria-hidden="true">{children}</div>;
}
