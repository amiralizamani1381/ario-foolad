'use client';
import { useState } from 'react';
import type { PriceCategory, PriceRow } from '@/lib/types';
import { cn, faDate, money } from '@/lib/utils';

type Currency = 'irr' | 'usd';
const CURRENCIES: { key: Currency; label: string; unit: string }[] = [{ key: 'irr', label: 'ریالی', unit: 'ریال' }, { key: 'usd', label: 'دلاری', unit: 'دلار' }];
const TINTS = ['210,64,26', '74,144,226', '60,190,130', '170,120,230'];

// درصد تغییر نسبت به قیمت قبلی
export function Change({ price, prev }: { price: number; prev: number }) {
  if (!prev || price === prev) return <span className="chg same">بدون تغییر</span>;
  const percent = ((price - prev) / prev) * 100;
  return <span className={cn('chg', percent > 0 ? 'up' : 'down')}>{percent > 0 ? '▲' : '▼'} {money(Math.round(Math.abs(percent) * 10) / 10)}٪</span>;
}

function Row({ row, currency, unit }: { row: PriceRow; currency: Currency; unit: string }) {
  const price = currency === 'irr' ? row.irr : row.usd;
  const prev = currency === 'irr' ? row.irrPrev : row.usdPrev;
  const value = row.available ? <>{money(price)} <small className="hidden text-[11px] font-normal text-(--muted) m:inline">{unit}</small></> : <span className="na">ناموجود</span>;
  const change = row.available ? <Change price={price} prev={prev} /> : <span className="chg same">—</span>;
  return (
    <div className={cn('pr', !row.available && 'off')}>
      {/* دسکتاپ */}
      <span className="fac m:!hidden">{row.grade}</span><span className="m:!hidden">{row.size}</span>
      <span className="fac hidden m:!block">{row.grade} · سایز {row.size}</span>
      <span className="val">{value}</span>
      <span className="m:!hidden">{change}</span><span className="meta">{faDate(row.date)}</span><span className="end hidden m:!block">{change}</span>
    </div>
  );
}

/** لیست قیمت: تب محصول، کلید ریالی/دلاری، دسته‌بندی بر اساس کارخانه */
export function PriceList({ categories, names, only }: { categories: PriceCategory[]; names: Record<string, string>; only?: string }) {
  const [tab, setTab] = useState(only ?? categories[0]?.slug);
  const [currency, setCurrency] = useState<Currency>('irr');
  const category = categories.find((c) => c.slug === tab);
  const unit = CURRENCIES.find((c) => c.key === currency)!.unit;
  const factories = [...new Set(categories.flatMap((c) => c.factories.map((f) => f.name)))];

  return (
    <div>
      <div className="mb-3.5 inline-flex gap-1 rounded-full border border-(--line) p-1" role="group" aria-label="واحد قیمت">
        {CURRENCIES.map((c) => (
          <button key={c.key} type="button" aria-pressed={currency === c.key} onClick={() => setCurrency(c.key)} className={cn('rounded-full px-[18px] py-1 text-[13px] font-bold', currency === c.key ? 'bg-(--primary) text-white' : 'text-(--muted)')}>{c.label}</button>
        ))}
      </div>
      {!only && (
        <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="محصول">
          {categories.map((c) => <button key={c.slug} type="button" role="tab" aria-selected={tab === c.slug} onClick={() => setTab(c.slug)} className="tab">{names[c.slug] ?? c.slug}</button>)}
        </div>
      )}
      <div className="card-p">
        {!category?.factories.length ? <p className="p-6 text-center text-(--muted)">هنوز قیمتی ثبت نشده است.</p> : (
          <>
            <div className="pr head"><span>نوع</span><span>سایز</span><span>قیمت ({unit})</span><span>تغییر</span><span>آخرین به‌روزرسانی</span></div>
            {category.factories.map((f) => (
              <div key={f.name} className="pgroup" style={{ '--t': TINTS[factories.indexOf(f.name) % TINTS.length] } as React.CSSProperties}>
                <h3>{f.name}</h3>
                {f.rows.map((row, i) => <Row key={`${row.grade}-${row.size}-${i}`} row={row} currency={currency} unit={unit} />)}
              </div>
            ))}
          </>
        )}
      </div>
      <p className="mt-3.5 text-xs text-(--muted)">قیمت‌ها و نام کارخانه‌ها نمونه‌اند و قیمت واقعی نیستند.</p>
    </div>
  );
}
