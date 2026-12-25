import 'server-only';
import { revalidatePath } from 'next/cache';
import { can, currentUser } from './users';
import type { Permission, User } from './types';

export const fail = (error: string, status = 400) => Response.json({ error }, { status });
export const text = (value: unknown, max = 200) => String(value ?? '').trim().slice(0, max);

/** هر درخواستِ تغییر: ورود و دسترسی بررسی می‌شود، بعد صفحه‌های سایت تازه می‌شوند */
export async function guarded(need: Permission | 'ceo', run: (user: User) => Promise<Response>) {
  try {
    const user = await currentUser();
    if (!user) return fail('اول وارد پنل شوید.', 401);
    if (!can(user, need)) return fail('شما به این بخش دسترسی ندارید.', 403);
    const response = await run(user);
    if (response.ok) revalidatePath('/', 'layout');
    return response;
  } catch (error) {
    console.error(error);
    return fail('ذخیره نشد. اتصال دیتابیس را بررسی کنید.', 500);
  }
}

export const MAX_IMAGE = 4 * 1024 * 1024;

// نوع فایل از روی محتوای آن تشخیص داده می‌شود
export async function readImage(file: unknown): Promise<{ image: Buffer; mime: string } | string> {
  if (!(file instanceof File) || !file.size) return 'عکس را انتخاب کنید.';
  if (file.size > MAX_IMAGE) return 'حجم عکس زیاد است.';
  const image = Buffer.from(await file.arrayBuffer());
  if (image.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return { image, mime: 'image/jpeg' };
  if (image.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return { image, mime: 'image/png' };
  if (image.toString('ascii', 0, 4) === 'RIFF' && image.toString('ascii', 8, 12) === 'WEBP') return { image, mime: 'image/webp' };
  return 'فقط عکس JPG، PNG یا WebP پذیرفته می‌شود.';
}

export const validLink = (link: string) => /^(https?:\/\/|tel:|mailto:|\/(?!\/))/i.test(link);
