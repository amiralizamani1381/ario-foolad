import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Crumbs, HEAD_BG } from '@/components/PageHead';
import { PriceList } from '@/components/PriceList';
import { Button } from '@/components/ui/buttons';
import { getPrices, getProducts } from '@/lib/content';
import { imageSrc } from '@/lib/images';

export const revalidate = 60;
export const generateStaticParams = async () => (await getProducts()).map((p) => ({ slug: p.slug }));
const find = async (slug: string) => (await getProducts()).find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<'/products/[slug]'>): Promise<Metadata> {
  const product = await find((await params).slug);
  if (!product) return {};
  return { title: `قیمت و معرفی ${product.name}`, description: `معرفی و لیست قیمت ${product.name} به تفکیک کارخانه و سایز از آریو فولاد خاورمیانه.`, alternates: { canonical: `/products/${product.slug}` } };
}

export default async function ProductPage({ params }: PageProps<'/products/[slug]'>) {
  const product = await find((await params).slug);
  if (!product) notFound();
  const prices = await getPrices();
  const category = prices.filter((c) => c.slug === product.slug);
  return (
    <>
      <div className={`${HEAD_BG} px-[72px] py-9 m:px-4 m:pt-4 m:pb-[18px]`}>
        <Crumbs items={[{ label: 'محصولات', href: '/products' }, { label: product.name }]} />
        <div className="mt-[22px] flex items-center gap-[30px] m:mt-3.5 m:items-start m:gap-3.5">
          <Image src={imageSrc(product.image, 'tablet')} alt={product.alt} width={640} height={640} preload className="size-[190px] flex-none rounded-[36px] border-2 border-[rgba(210,64,26,.6)] object-cover m:size-[92px] m:rounded-[22px]" />
          <div className="flex min-w-0 flex-col items-start gap-2.5 m:gap-1.5">
            <h1 className="text-[34px] leading-relaxed font-extrabold m:text-xl">{product.name}</h1>
            <p className="max-w-[640px] text-[15px] leading-loose text-[#D5D8DD] m:text-[12.5px]">{product.info}</p>
            <div className="mt-1 flex flex-wrap gap-2">
              <Button href="/contact" className="sm">استعلام و تماس</Button>
              <Button href="/products" kind="ghost" className="sm">همه محصولات</Button>
            </div>
          </div>
        </div>
      </div>
      <section className="px-[72px] pt-10 pb-24 m:px-4 m:pt-5 m:pb-9">
        <h2 className="mb-[18px] text-[28px] font-extrabold m:mb-3 m:text-[19px]">لیست قیمت {product.name}</h2>
        <PriceList categories={category.length ? category : [{ slug: product.slug, factories: [] }]} names={{ [product.slug]: product.name }} only={product.slug} />
      </section>
    </>
  );
}
