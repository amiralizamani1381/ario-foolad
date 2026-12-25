import { fail, guarded, text } from '@/lib/api';
import { saveDoc } from '@/lib/db';
import { PERMISSIONS, type Admin } from '@/lib/types';
import { getAdmins, newPassword } from '@/lib/users';

export async function POST(request: Request) {
  return guarded('ceo', async () => {
    const input = (await request.json()) as { id?: string; name?: string; username?: string; password?: string; perms?: string[] };
    const list = await getAdmins();
    const old = list.find((a) => a.id === input.id);
    const name = text(input.name ?? old?.name, 60);
    const username = old?.username ?? text(input.username, 80).toLowerCase();
    const password = String(input.password ?? '');
    if (!name || !username) return fail('نام و نام کاربری لازم است.');
    if (!old && (list.some((a) => a.username === username) || username === process.env.ADMIN_USER?.toLowerCase())) return fail('این نام کاربری قبلاً استفاده شده است.');
    if ((!old || password) && password.length < 8) return fail('رمز دست‌کم ۸ حرف باشد.');
    const admin: Admin = {
      id: old?.id ?? `u${Date.now()}`, name, username,
      ...(password ? newPassword(password) : { salt: old!.salt, hash: old!.hash }),
      perms: PERMISSIONS.map((p) => p.key).filter((k) => (input.perms ?? old?.perms ?? []).includes(k)),
    };
    await saveDoc('admins', old ? list.map((a) => (a.id === admin.id ? admin : a)) : [...list, admin]);
    return Response.json({ ok: true });
  });
}

export async function DELETE(request: Request) {
  return guarded('ceo', async () => {
    const id = new URL(request.url).searchParams.get('id');
    await saveDoc('admins', (await getAdmins()).filter((a) => a.id !== id));
    return Response.json({ ok: true });
  });
}
