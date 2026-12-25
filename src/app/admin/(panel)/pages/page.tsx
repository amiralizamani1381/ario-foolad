import { Head } from '@/components/admin/common';
import { PagesForm } from '@/components/admin/TextForms';
import { getPages } from '@/lib/content';
import { requirePage } from '@/lib/panel';

export default async function PagesAdmin() {
  await requirePage('pages');
  return (<><Head title="متن صفحه‌ها" sub="متن‌های ثابت سایت" /><PagesForm pages={await getPages()} /></>);
}
