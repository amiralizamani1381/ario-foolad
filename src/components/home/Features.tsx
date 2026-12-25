'use client';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// در موبایل کادرها وقتی به آن‌ها برسید یکی‌یکی بالا می‌آیند
export function Features({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<boolean | null>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => { setSeen(entry.isIntersecting); if (entry.isIntersecting) observer.disconnect(); }, { threshold: 0.25 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div className={cn(seen !== null && 'js')}><div ref={ref} className={cn('feats', seen && 'in')}>{children}</div></div>;
}
