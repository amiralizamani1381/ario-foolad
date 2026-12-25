import 'server-only';
import { cookies } from 'next/headers';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { CEO_ID, readSession, SESSION_COOKIE, sign } from './auth';
import { getDoc } from './db';
import { PERMISSIONS, type Admin, type Permission, type User } from './types';

export const getAdmins = () => getDoc<Admin[]>('admins', []);
const hashOf = (password: string, salt: string) => scryptSync(password, salt, 32).toString('hex');
export function newPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  return { salt, hash: hashOf(password, salt) };
}

// مدیرعامل از .env است؛ بقیه‌ی ادمین‌ها در دیتابیس
export async function findLogin(username: string, password: string): Promise<string | null> {
  const name = username.trim().toLowerCase();
  const { ADMIN_USER, ADMIN_PASS } = process.env;
  if (ADMIN_USER && ADMIN_PASS && name === ADMIN_USER.toLowerCase()) {
    return (await sign(password)) === (await sign(ADMIN_PASS)) ? CEO_ID : null;
  }
  const admin = (await getAdmins()).find((a) => a.username === name);
  if (!admin) return null;
  return timingSafeEqual(Buffer.from(hashOf(password, admin.salt)), Buffer.from(admin.hash)) ? admin.id : null;
}

export async function currentUser(): Promise<User | null> {
  const id = await readSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!id) return null;
  if (id === CEO_ID) return { id, name: 'مدیرعامل', ceo: true, perms: PERMISSIONS.map((p) => p.key) };
  const admin = (await getAdmins()).find((a) => a.id === id);
  return admin ? { id, name: admin.name, ceo: false, perms: admin.perms } : null;
}

export const can = (user: User, need: Permission | 'ceo') => (need === 'ceo' ? user.ceo : user.perms.includes(need));
