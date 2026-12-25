'use client';
import type { Settings } from '@/lib/types';
import { useSettings } from './SettingsContext';

// لینک خارجی؛ تا وقتی آدرسش در config نیامده دکمه‌ی بی‌اثر است
export function ExternalLink({ to, label, className, children }: { to: keyof Pick<Settings, 'telegram' | 'whatsapp' | 'bale' | 'english'>; label: string; className?: string; children: React.ReactNode }) {
  const url = useSettings()[to];
  return url
    ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>{children}</a>
    : <button type="button" aria-label={label} className={className}>{children}</button>;
}
