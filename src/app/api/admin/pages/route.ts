import { fail, guarded, text } from '@/lib/api';
import { getPages } from '@/lib/content';
import { saveDoc } from '@/lib/db';

export async function PUT(request: Request) {
  return guarded('pages', async () => {
    const input = (await request.json()) as Record<string, unknown>;
    const next = await getPages();
    for (const key of ['about', 'domestic', 'foreign'] as const) if (key in input) next[key] = text(input[key], 4000);
    if (!next.about || !next.domestic || !next.foreign) return fail('متن نمی‌تواند خالی باشد.');
    await saveDoc('pages', next);
    return Response.json(next);
  });
}
