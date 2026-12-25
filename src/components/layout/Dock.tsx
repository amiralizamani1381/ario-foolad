'use client';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';
import { ExternalLink } from './ExternalLink';

// راست تلگرام، وسط واتساپ، چپ کانال بله
function Buttons({ className }: { className?: string }) {
  return (
    <div className={cn('dock', className)}>
      <ExternalLink to="telegram" label="تلگرام"><Icon name="send" size={21} /></ExternalLink>
      <ExternalLink to="whatsapp" label="واتساپ"><Icon name="whatsapp" size={21} /></ExternalLink>
      <ExternalLink to="bale" label="کانال بله"><Icon name="bale" size={21} /></ExternalLink>
    </div>
  );
}

/** دسکتاپ (صفحه‌ی اصلی): با اسکرول زیر هدر می‌چسبد و زمینه می‌گیرد */
export function DockRail() {
  const ref = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const check = () => setStuck(window.scrollY > 0 && (ref.current?.getBoundingClientRect().top ?? 999) <= 107);
    addEventListener('scroll', check, { passive: true });
    return () => removeEventListener('scroll', check);
  }, []);
  return <div ref={ref} className={cn('dockrail', stuck && 'stuck')}><Buttons /></div>;
}

/** موبایل: شناور و پیش از فوتر می‌ایستد */
export function DockFab() {
  return <div className="fabrail"><Buttons className="fab" /></div>;
}
