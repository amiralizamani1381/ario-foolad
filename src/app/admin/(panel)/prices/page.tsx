import { Head } from '@/components/admin/common';
import { PriceEditor } from '@/components/admin/PriceEditor';
import { getPrices, getProducts } from '@/lib/content';
import { requirePage } from '@/lib/panel';

export default async function PricesAdmin() {
  await requirePage('prices');
  const [prices, products] = await Promise.all([getPrices(), getProducts()]);
  return (<><Head title="لیست قیمت" sub="دسته را انتخاب کنید، بعد قیمت‌ها را زیر هر کارخانه بنویسید" /><PriceEditor key={products.map((p) => p.slug).join()} initial={prices} products={products} /></>);
}
