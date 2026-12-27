import { Head } from '@/components/admin/common';
import { ProductManager } from '@/components/admin/ProductManager';
import { getProducts } from '@/lib/content';
import { requirePage } from '@/lib/panel';

export default async function ProductsAdmin() {
  await requirePage('products');
  const products = await getProducts();
  return (<><Head title="محصولات" sub="هر محصول جدید، تب قیمت و صفحه‌ی خودش را در سایت می‌گیرد" /><ProductManager key={products.map((p) => p.slug).join()} products={products} /></>);
}
