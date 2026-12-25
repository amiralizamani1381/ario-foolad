import { fail, guarded, text } from '@/lib/api';
import { getPrices, getProducts } from '@/lib/content';
import { saveDoc } from '@/lib/db';
import type { Product } from '@/lib/types';

export async function POST(request: Request) {
  return guarded('products', async () => {
    const input = (await request.json()) as Partial<Product>;
    const list = await getProducts();
    const old = list.find((p) => p.slug === input.slug);
    const name = text(input.name ?? old?.name, 60);
    if (!name) return fail('نام محصول را بنویسید.');
    const product: Product = {
      slug: old?.slug ?? `p${Date.now()}`, name,
      info: text(input.info ?? old?.info, 500),
      image: text(input.image ?? old?.image) || 'ario-profile',
      alt: text(input.alt ?? old?.alt) || name,
    };
    await saveDoc('products', old ? list.map((p) => (p.slug === product.slug ? product : p)) : [...list, product]);
    return Response.json(product);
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
