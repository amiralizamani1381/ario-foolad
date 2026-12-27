import { fail, guarded, text } from '@/lib/api';
import { getPrices, getProducts } from '@/lib/content';
import { saveDoc } from '@/lib/db';
import type { Product } from '@/lib/types';
import { slugify } from '@/lib/utils';

export async function POST(request: Request) {
  return guarded('products', async () => {
    const input = (await request.json()) as Partial<Product> & { id?: string };
    const list = await getProducts();
    // id آدرس قبلی است (برای پیدا کردن رکورد)، slug آدرس تازه‌ای است که کاربر می‌خواهد
    const old = list.find((p) => p.slug === (input.id || input.slug));
    const name = text(input.name ?? old?.name, 60);
    if (!name) return fail('نام محصول را بنویسید.');
    const wanted = slugify(text(input.slug ?? ''));
    const slug = wanted || old?.slug || slugify(name) || `p${Date.now()}`;
    if (list.some((p) => p.slug === slug && p.slug !== old?.slug)) return fail('این آدرس قبلاً برای محصول دیگری استفاده شده؛ یک آدرس دیگر بنویسید.');
    const product: Product = {
      slug, name,
      info: text(input.info ?? old?.info, 500),
      image: text(input.image ?? old?.image) || 'ario-profile',
      alt: text(input.alt ?? old?.alt) || name,
    };
    await saveDoc('products', [...list.filter((p) => p.slug !== (old ? old.slug : slug)), product]);
    // اگر آدرس عوض شد، قیمت‌های همین محصول هم به آدرس تازه منتقل شوند
    if (old && old.slug !== slug) {
      const prices = await getPrices();
      const idx = prices.findIndex((c) => c.slug === old.slug);
      if (idx !== -1) await saveDoc('prices', prices.map((c, i) => (i === idx ? { ...c, slug } : c)));
    }
    return Response.json(product);
  });
}

// ترتیب نمایش محصولات در سایت و تب‌های لیست قیمت
export async function PUT(request: Request) {
  return guarded('products', async () => {
    const { order } = (await request.json()) as { order?: unknown };
    if (!Array.isArray(order)) return fail('ترتیب نامعتبر است.');
    const list = await getProducts();
    const bySlug = new Map(list.map((p) => [p.slug, p]));
    const next = order.filter((s): s is string => typeof s === 'string' && bySlug.has(s)).map((s) => bySlug.get(s)!);
    for (const p of list) if (!next.includes(p)) next.push(p); // محصولی که در لیست ترتیب نیامده، گم نشود
    await saveDoc('products', next);
    return Response.json(next);
  });
}

export async function DELETE(request: Request) {
  return guarded('products', async () => {
    const slug = new URL(request.url).searchParams.get('slug');
    await saveDoc('products', (await getProducts()).filter((p) => p.slug !== slug));
    await saveDoc('prices', (await getPrices()).filter((c) => c.slug !== slug));
    return Response.json({ ok: true });
  });
}
