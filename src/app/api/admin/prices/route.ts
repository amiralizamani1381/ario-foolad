import { fail, guarded, text } from '@/lib/api';
import { getPrices } from '@/lib/content';
import { saveDoc } from '@/lib/db';
import type { PriceCategory, PriceRow } from '@/lib/types';
import { todayJalali } from '@/lib/utils';

type Input = { slug: string; factories: { name: string; rows: { grade: string; size: string; irr: number; usd: number; available: boolean }[] }[] };

const amount = (v: unknown) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : 0);

export async function PUT(request: Request) {
  return guarded('prices', async () => {
    const input = (await request.json().catch(() => null)) as Input[] | null;
    if (!Array.isArray(input)) return fail('داده‌ی نامعتبر');

    // قیمت قبلی و تاریخ را سرور حساب می‌کند: اگر قیمت عوض شده، قبلی نگه داشته می‌شود
    const old = new Map<string, PriceRow>();
    for (const c of await getPrices()) for (const f of c.factories) for (const r of f.rows) old.set([c.slug, f.name, r.grade, r.size].join('|'), r);
    const today = todayJalali();

    const next: PriceCategory[] = input.map((c) => ({
      slug: text(c.slug),
      factories: (c.factories ?? []).map((f) => {
        const name = text(f.name, 80);
        return {
          name,
          rows: (f.rows ?? []).filter((r) => text(r.grade) || text(r.size)).map((r): PriceRow => {
            const grade = text(r.grade, 60), size = text(r.size, 40);
            const before = old.get([text(c.slug), name, grade, size].join('|'));
            const irr = amount(r.irr), usd = amount(r.usd);
            const changedIrr = Boolean(before && before.irr !== irr), changedUsd = Boolean(before && before.usd !== usd);
            return {
              grade, size, irr, usd, available: Boolean(r.available),
              irrPrev: before ? (changedIrr ? before.irr : before.irrPrev) : 0,
              usdPrev: before ? (changedUsd ? before.usd : before.usdPrev) : 0,
              date: !before || changedIrr || changedUsd ? today : before.date,
              prevDate: before && (changedIrr || changedUsd) ? before.date : (before?.prevDate ?? today),
            };
          }),
        };
      }).filter((f) => f.name),
    }));

    await saveDoc('prices', next);
    return Response.json(next);
  });
}
