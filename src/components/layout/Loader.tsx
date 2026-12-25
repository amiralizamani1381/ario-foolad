'use client';
import { useEffect, useState } from 'react';

// انیمیشن ورود: فقط هنگام باز شدن سایت؛ تا تمام نشده صفحه اسکرول نمی‌خورد
export function Loader({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stop = (e: Event) => e.preventDefault();
    const options = { passive: false } as const;
    const finish = () => {
      root.classList.remove('lock');
      removeEventListener('wheel', stop);
      removeEventListener('touchmove', stop);
      root.classList.add('loaded');
      setDone(true);
    };
    if (reduced) { finish(); return; }
    history.scrollRestoration = 'manual';
    root.classList.add('lock');
    addEventListener('wheel', stop, options);
    addEventListener('touchmove', stop, options);
    const timer = setTimeout(finish, 3000);
    return () => { clearTimeout(timer); root.classList.remove('lock'); removeEventListener('wheel', stop); removeEventListener('touchmove', stop); };
  }, []);
  return done ? null : <div className="loader" aria-hidden="true">{children}</div>;
}
