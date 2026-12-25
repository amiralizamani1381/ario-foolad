import { Head } from '@/components/admin/common';
import { ProductManager } from '@/components/admin/ProductManager';
import { getProducts } from '@/lib/content';
import { requirePage } from '@/lib/panel';

export default async function ProductsAdmin() {
  await requirePage('products');
  return (<><Head title="محصولات" sub="هر محصول جدید، تب قیمت و صفحه‌ی خودش را در سایت می‌گیرد" /><ProductManager products={await getProducts()} /></>);
}
