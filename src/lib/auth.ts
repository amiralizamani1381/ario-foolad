// نشست پنل: کوکی امضاشده (۱۲ ساعت)؛ مقدار آن شناسه‌ی کاربر و زمان پایان است
export const SESSION_COOKIE = 'session';
export const SESSION_HOURS = 12;
export const CEO_ID = 'ceo';
const encoder = new TextEncoder();

export async function sign(text: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error('SESSION_SECRET is not set');
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(text)));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function createSession(userId: string) {
  const payload = `${userId}.${Date.now() + SESSION_HOURS * 3600_000}`;
  return `${payload}.${await sign(payload)}`;
}

export async function readSession(value: string | undefined): Promise<string | null> {
  const [userId, expires, mac] = (value ?? '').split('.');
  if (!mac || Number(expires) <= Date.now()) return null;
  return (await sign(`${userId}.${expires}`)) === mac ? userId : null;
}
