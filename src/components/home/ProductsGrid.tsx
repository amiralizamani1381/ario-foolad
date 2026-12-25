import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { getProducts } from '@/lib/content';
import { imageSrc } from '@/lib/images';
import { SECTION, SectionMore, SectionTitle } from './SectionTitle';

export async function ProductsGrid() {
  const products = await getProducts();
  return (
    <section id="products" className={SECTION}>
      <SectionTitle title="محصولات" more={{ href: '/products', label: 'مشاهده همه محصولات' }} />
      <div className="prods grid grid-cols-4 gap-5 m:grid-cols-2 m:gap-3">
        {products.map((p) => (
          <Link key={p.slug} href={`/products/${p.slug}`} className="ring">
            <span className="in">
              <Image src={imageSrc(p.image, 'desktop')} alt={p.alt} width={900} height={900} sizes="(max-width:820px) 50vw, 25vw" className="aspect-[4/5] h-auto w-full object-cover m:aspect-square" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-b from-transparent to-[rgba(8,9,11,.96)] px-6 pt-16 pb-5 m:px-3 m:pt-8 m:pb-2.5">
                <span className="pname text-[21px] font-extrabold m:text-[15px]">{p.name}</span>
                <Icon name="arrow" className="text-(--primary)" />
              </span>
            </span>
          </Link>
        ))}
      </div>
      <SectionMore href="/products" label="مشاهده همه محصولات" />
    </section>
  );
}
