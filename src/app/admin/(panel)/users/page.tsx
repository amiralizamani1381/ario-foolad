import { Head } from '@/components/admin/common';
import { UserManager } from '@/components/admin/UserManager';
import { requirePage } from '@/lib/panel';
import { getAdmins } from '@/lib/users';

export default async function UsersAdmin() {
  await requirePage('ceo');
  // رمزها هرگز به مرورگر فرستاده نمی‌شوند
  const people = (await getAdmins()).map(({ id, name, username, perms }) => ({ id, name, username, perms }));
  return (<><Head title="ادمین‌ها" sub="فقط مدیرعامل این صفحه را می‌بیند" /><UserManager people={people} /></>);
}
