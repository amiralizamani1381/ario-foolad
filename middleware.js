// محافظت از پنل ادمین. نام کاربری، رمز و کلید نشست در تنظیمات هاست (متغیر محیطی) هستند
export const config = { matcher: ['/admin', '/admin/:path*'] };

const HOURS = 12;
const encoder = new TextEncoder();

async function sign(text) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(process.env.SESSION_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(text)));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

// مقایسه‌ی امضای دو مقدار، تا زمان پاسخ چیزی را لو ندهد
const same = async (a, b) => (await sign(a)) === (await sign(b));

async function loggedIn(request) {
  const match = /(?:^|;\s*)session=(\d+)\.([0-9a-f]+)/.exec(request.headers.get('cookie') || '');
  return Boolean(match) && Number(match[1]) > Date.now() && (await sign(match[1])) === match[2];
}

function go(url, path, cookie) {
  const headers = { Location: new URL(path, url).toString(), 'Cache-Control': 'no-store' };
  if (cookie !== undefined) headers['Set-Cookie'] = cookie;
  return new Response(null, { status: 303, headers });
}

const cookie = (value, age) => `session=${value}; Path=/admin; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;

export default async function middleware(request) {
  const url = new URL(request.url);
  const { ADMIN_USER, ADMIN_PASS, SESSION_SECRET } = process.env;
  if (!ADMIN_USER || !ADMIN_PASS || !SESSION_SECRET) return new Response('Admin is not configured', { status: 503 });

  if (url.pathname === '/admin/login' && request.method === 'POST') {
    const form = await request.formData();
    const user = String(form.get('username') || '').trim().toLowerCase();
    const pass = String(form.get('password') || '').trim();
    const userOk = await same(user, ADMIN_USER.toLowerCase());
    const passOk = await same(pass, ADMIN_PASS);
    if (!userOk || !passOk) return go(url, '/admin/AdminLogin.html?error=1');
    const expires = String(Date.now() + HOURS * 3600 * 1000);
    return go(url, '/admin/AdminHome.html', cookie(`${expires}.${await sign(expires)}`, HOURS * 3600));
  }
  if (url.pathname === '/admin/logout') return go(url, '/admin/AdminLogin.html', cookie('', 0));
  if (url.pathname === '/admin/AdminLogin.html') return;
  if (!(await loggedIn(request))) return go(url, '/admin/AdminLogin.html');
  if (url.pathname === '/admin' || url.pathname === '/admin/' || url.pathname === '/admin/login') return go(url, '/admin/AdminHome.html');
}
