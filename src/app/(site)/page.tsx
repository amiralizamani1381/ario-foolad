import { AboutSection } from '@/components/home/AboutSection';
import { Hero } from '@/components/home/Hero';
import { NewsSection } from '@/components/home/NewsSection';
import { ProductsGrid } from '@/components/home/ProductsGrid';
import { SECTION, SectionTitle } from '@/components/home/SectionTitle';
import { Stories } from '@/components/home/Stories';
import { TradeSection } from '@/components/home/TradeSection';
import { NewsCard } from '@/components/NewsCard';
import { PriceList } from '@/components/PriceList';
import { getArticles, getPrices, getProducts } from '@/lib/content';
import { getStories } from '@/lib/db';

export const revalidate = 60;

export default async function Home() {
  const [prices, stories, products, articles] = await Promise.all([getPrices(), getStories(), getProducts(), getArticles()]);
  const names = Object.fromEntries(products.map((p) => [p.slug, p.name]));
  // تب‌ها به ترتیب محصولات
  const categories = products.map((p) => prices.find((c) => c.slug === p.slug) ?? { slug: p.slug, factories: [] });
  return (
    <>
      <Stories initial={stories} />
      <Hero />
      <ProductsGrid />
      <section className={SECTION}>
        <SectionTitle title="لیست قیمت" />
        <PriceList categories={categories} names={names} />
      </section>
      <TradeSection />
      <NewsSection>{articles.slice(0, 3).map((a) => <NewsCard key={a.slug} article={a} />)}</NewsSection>
      <AboutSection />
    </>
  );
}
