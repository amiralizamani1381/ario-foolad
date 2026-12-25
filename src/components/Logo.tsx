import { LOGO_FULL, LOGO_STRIPS } from '@/content/logo';

const ROLLERS = [{ cy: 161, dir: 'cw' }, { cy: 582.5, dir: 'ccw' }] as const;

/** لوگو: ساده، انیمیشن ورود (load) یا لوگوی متحرک بالای صفحه (hero) */
export function Logo({ width, mode, className }: { width: number; mode?: 'load' | 'hero'; className?: string }) {
  const box = { viewBox: '-12 -12 1024 768', width, 'aria-hidden': true, className, style: { overflow: 'visible', flex: 'none' } } as const;
  if (!mode) return <svg {...box}><path fill="var(--primary)" fillRule="evenodd" d={LOGO_FULL} /></svg>;
  const id = `logo-${mode}`;
  return (
    <svg {...box}>
      <defs>
        <clipPath id={`${id}-s`}><rect className={`${mode}-wipe`} x="-12" y="150" width="1024" height="450" /></clipPath>
        <clipPath id={`${id}-a`}><path d={LOGO_FULL} /></clipPath>
        <linearGradient id={`${id}-g`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#FFE3B0" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}-s)`}><path className={`${mode}-strips`} fill="var(--primary)" d={LOGO_STRIPS} /></g>
      {ROLLERS.map(({ cy, dir }) => {
        const origin = { transformOrigin: `500px ${cy}px` };
        return (
          <g key={cy} className={`${mode}-roller`} style={origin}>
            <circle cx="500" cy={cy} r="124" fill="none" strokeWidth="74" stroke="var(--primary)" />
            <circle cx="500" cy={cy} r="36" fill="var(--primary)" />
            {mode === 'load' ? (
              <circle className={`notch ${dir}`} cx="500" cy={cy} r="124" fill="none" strokeWidth="76" strokeDasharray="16 113.9" stroke="var(--bg)" style={origin} />
            ) : (
              <circle className={`glint ${dir}`} cx="500" cy={cy} r="124" fill="none" stroke="#FFD9A0" strokeOpacity="0.55" strokeWidth="16" strokeLinecap="round" strokeDasharray="120 660" style={origin} />
            )}
          </g>
        );
      })}
      {mode === 'hero' && <g clipPath={`url(#${id}-a)`}><rect className="sweep" x="-420" y="-20" width="300" height="790" fill={`url(#${id}-g)`} /></g>}
    </svg>
  );
}
