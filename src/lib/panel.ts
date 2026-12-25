import 'server-only';
import { redirect } from 'next/navigation';
import { can, currentUser } from './users';
import type { Permission } from './types';

/** صفحه‌ی پنل: بدون ورود به ورود، بدون دسترسی به خانه‌ی پنل */
export async function requirePage(need?: Permission | 'ceo') {
  const user = await currentUser();
  if (!user) redirect('/admin/login');
  if (need && !can(user, need)) redirect('/admin');
  return user;
}
