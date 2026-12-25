import { fail, guarded, text, validLink } from '@/lib/api';
import { getSettings } from '@/lib/content';
import { saveDoc } from '@/lib/db';

export async function PUT(request: Request) {
  return guarded('settings', async () => {
    const input = (await request.json()) as Record<string, unknown>;
    const next = await getSettings();
    for (const key of Object.keys(next) as (keyof typeof next)[]) if (key in input) next[key] = text(input[key], 300);
    for (const key of ['telegram', 'whatsapp', 'bale', 'english'] as const) {
      if (next[key] && !(validLink(next[key]) && /^https?:/i.test(next[key]))) return fail('لینک‌ها باید با https:// شروع شوند.');
    }
    if (!next.phone1 || !next.email || !next.address) return fail('تلفن، ایمیل و نشانی لازم است.');
    await saveDoc('settings', next);
    return Response.json(next);
  });
}
