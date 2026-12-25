import { Logo } from '@/components/Logo';
import { SITE } from '@/config/site';

// رگه‌های مذاب که از اطراف به لوگو می‌رسند
function paths(width: number, height: number) {
  const cx = width / 2, cy = height / 2 - 20;
  const ends = [[-20, 0.1], [-20, 0.42], [-20, 0.86], [0.22, 1.04], [0.8, -0.04], [1.02, 0.14], [1.02, 0.6], [0.72, 1.04]];
  return ends.map(([ex, ey], i) => {
    const x = ex > -1.5 && ex < 1.5 ? ex * width : ex;
    const y = ey * height;
    const mx = (x + cx) / 2, my = (y + cy) / 2, k = i % 2 ? 0.28 : -0.28;
    const r = Math.round;
    return `M${r(x)} ${r(y)}C${r(mx - (y - cy) * k)} ${r(my + (x - cx) * k)} ${r(mx + (y - cy) * k * 0.6)} ${r(my - (x - cx) * k * 0.6)} ${r(cx)} ${r(cy)}`;
  });
}

const STROKES = [[16, '#FF5A14', 0.16], [6, '#FF6A1F', 0.9], [2, '#FFD27A', 1]] as const;

function Streams({ width, height, className }: { width: number; height: number; className: string }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" fill="none" strokeLinecap="round" className={`absolute inset-0 h-full w-full ${className}`}>
      {paths(width, height).map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#2A0F07" strokeWidth="12" />
          {STROKES.map(([w, color, opacity]) => (
            <path key={w} className="flow" d={d} pathLength={1000} stroke={color} strokeOpacity={opacity} strokeWidth={w} style={{ animationDelay: `${(i * 0.07).toFixed(2)}s` }} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function LoaderScene() {
  return (
    <div className="stage">
      <Streams width={1440} height={900} className="m:hidden" />
      <Streams width={390} height={844} className="hidden m:block" />
      <div className="heat" />
      <div className="load-mark">
        <Logo width={300} mode="load" className="m:w-[190px]" />
        <div className="load-name">{SITE.name}</div>
      </div>
    </div>
  );
}
