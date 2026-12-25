import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createSession, SESSION_COOKIE, SESSION_HOURS } from '@/lib/auth';
import { findLogin } from '@/lib/users';

// جلوی حدس زدن پشت‌سرهم رمز: ده تلاش ناموفق در ۱۵ دقیقه
const attempts = new Map<string, { count: number; until: number }>();

export async function POST(request: Request) {
  const form = await request.formData();
  const username = String(form.get('username') ?? '');
  const key = username.trim().toLowerCase();
  const now = Date.now();
  const record = attempts.get(key);
  if (record && record.until > now && record.count >= 10) redirect('/admin/login?error=wait');

  const userId = await findLogin(username, String(form.get('password') ?? '').trim());
  if (!userId) {
    attempts.set(key, { count: record && record.until > now ? record.count + 1 : 1, until: now + 15 * 60_000 });
    redirect('/admin/login?error=1');
  }
  attempts.delete(key);
  const secure = (request.headers.get('x-forwarded-proto') ?? new URL(request.url).protocol).startsWith('https');
  (await cookies()).set(SESSION_COOKIE, await createSession(userId), { httpOnly: true, sameSite: 'strict', secure, maxAge: SESSION_HOURS * 3600, path: '/' });
  redirect('/admin');
}
