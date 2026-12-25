import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';

export function Button({ href, children, kind = 'primary', className }: { href: string; children: React.ReactNode; kind?: 'primary' | 'ghost'; className?: string }) {
  return <Link href={href} className={cn('btn', kind, className)}>{children}<Icon name="arrow" size={18} /></Link>;
}

/** دکمه با حاشیه‌ی نارنجی چرخان */
export function RingButton({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="ring ring-btn"><span className="in">{children}<Icon name="arrow" size={18} /></span></Link>;
}
