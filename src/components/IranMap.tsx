// مرز و نقطه‌ها در یک فایل جدا هستند تا صفحه سبک بماند و مرورگر آن را نگه دارد
const SHAPE = '/images/iran.svg';

const HUB = [476, 429];
const CITIES = [[192, 273], [291, 457], [366, 562], [748, 350], [934, 425], [604, 663], [334, 678], [505, 787], [725, 811], [687, 907], [895, 736], [1020, 1060]];
const ABROAD = [[520, 45], [900, 70], [1215, 300], [1215, 860], [990, 1180], [620, 1195], [300, 1140], [70, 860], [45, 420], [90, 90]];

function arc([x1, y1]: number[], [x2, y2]: number[], lift: number) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, k = x2 > x1 ? lift : -lift;
  return `M${x1} ${y1}Q${Math.round(mx + (y2 - y1) * k)} ${Math.round(my - (x2 - x1) * k)} ${x2} ${y2}`;
}

/** نقشه‌ی متحرک: داخلی (مسیر به شهرها) یا خارجی (مسیر به بیرون مرز) */
export function IranMap({ domestic, label, id }: { domestic: boolean; label: string; id: string }) {
  const targets = domestic ? CITIES : ABROAD;
  const [hx, hy] = HUB;
  return (
    <svg viewBox="20 20 1214 1200" role="img" aria-label={label} fill="none" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full overflow-visible">
      <defs>
        <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={hx} cy={hy} r="720">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.42" /><stop offset="1" stopColor="var(--primary)" stopOpacity="0.04" />
        </radialGradient>
      </defs>
      <use href={`${SHAPE}#outline`} strokeWidth="30" stroke="var(--primary)" strokeOpacity="0.14" />
      <use href={`${SHAPE}#outline`} fill={`url(#${id})`} strokeWidth="7" stroke="var(--primary-hover)" />
      <use className="dots" href={`${SHAPE}#dots`} strokeWidth="10" />
      {targets.map((t, i) => (
        <g key={t.join()}>
          <path d={arc(HUB, t, domestic ? 0.2 : 0.26)} strokeWidth="4" stroke="var(--primary-hover)" strokeOpacity="0.5" />
          <path className="comet" d={arc(HUB, t, domestic ? 0.2 : 0.26)} pathLength={100} stroke="#FFD9A0" strokeWidth="12" style={{ animationDelay: `${((i % 6) * 0.45).toFixed(2)}s` }} />
          <circle cx={t[0]} cy={t[1]} r="14" fill="#FFE3A8" />
          <g className="hov">
            {domestic
              ? <circle className="gear" cx={t[0]} cy={t[1]} r="36" strokeWidth="10" stroke="#FFC27A" strokeDasharray="40 16.5" style={{ animationDirection: i % 2 ? 'reverse' : 'normal' }} />
              : <circle className="ping" cx={t[0]} cy={t[1]} r="30" strokeWidth="7" stroke="#FFC27A" style={{ animationDelay: `${((i % 5) * 0.3).toFixed(1)}s` }} />}
          </g>
        </g>
      ))}
      <circle className="gear" cx={hx} cy={hy} r="54" strokeWidth="12" stroke="var(--primary-hover)" strokeDasharray="62 22.8" />
      <circle cx={hx} cy={hy} r="22" fill="#FFF3D6" />
    </svg>
  );
}
