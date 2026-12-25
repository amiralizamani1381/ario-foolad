import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHead } from '@/components/PageHead';
import { Button } from '@/components/ui/buttons';
import { getProducts } from '@/lib/content';
import { imageSrc } from '@/lib/images';

export const revalidate = 60;

export const metadata: Metadata = { title: 'محصولات فولادی: میلگرد، شمش، آهن اسفنجی، پروفیل', description: 'انواع محصولات فولادی آریو فولاد خاورمیانه: میلگرد، شمش فولادی، آهن اسفنجی و پروفیل.', alternates: { canonical: '/products' } };

export default async function Products() {
  const products = await getProducts();
  return (
    <>
      <PageHead title="محصولات" crumbs={[{ label: 'محصولات' }]} sub="انواع محصولات فولادی آریو فولاد خاورمیانه" />
      <div className="grid grid-cols-2 gap-6 px-[72px] py-14 m:grid-cols-1 m:gap-3.5 m:px-4 m:py-5">
        {products.map((p, i) => (
          <article key={p.slug} className="more flex overflow-hidden rounded-3xl border border-(--line) bg-(--surface) m:flex-col m:rounded-[18px]">
            <Image src={imageSrc(p.image, 'desktop')} alt={p.alt} width={900} height={900} quality={50} sizes="(max-width:820px) 100vw, 22vw" loading={i < 2 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} className="h-auto min-h-[300px] w-[44%] flex-none self-stretch object-cover m:aspect-[16/11] m:min-h-0 m:w-full" />
            <div className="flex flex-col items-start justify-center gap-3.5 p-[30px] m:gap-2 m:p-3.5">
              <h2 className="text-[28px] font-extrabold m:text-lg">{p.name}</h2>
              <p className="text-[15px] leading-loose text-(--muted) m:text-[13px]">{p.info}</p>
              <Button href={`/products/${p.slug}`}>درباره محصول</Button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
