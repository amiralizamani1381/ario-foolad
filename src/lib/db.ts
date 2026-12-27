import 'server-only';
import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from 'mysql2/promise';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { STORY_HOURS, type Story } from './types';

// اگر مشخصات دیتابیس در .env باشد MySQL، وگرنه پوشه‌ی data روی همین کامپیوتر
const useMysql = Boolean(process.env.DB_NAME);
const DATA = path.join(process.cwd(), 'data');

let ready: Promise<Pool> | null = null;
function db(): Promise<Pool> {
  ready ??= (async () => {
    const pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost', port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER, password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME, charset: 'utf8mb4', connectionLimit: 4,
      // اتصال روی همان سرور هاست است، نه شبکه‌ی عمومی؛ برای سازگاری با MySQL 8 لازم است
      allowPublicKeyRetrieval: true,
    });
    // جدول‌ها بار اول خودکار ساخته می‌شوند
    await pool.query('CREATE TABLE IF NOT EXISTS documents (name VARCHAR(64) PRIMARY KEY, body LONGTEXT NOT NULL) CHARACTER SET utf8mb4');
    await pool.query('CREATE TABLE IF NOT EXISTS images (id BIGINT PRIMARY KEY, mime VARCHAR(40) NOT NULL, data MEDIUMBLOB NOT NULL)');
    await pool.query('CREATE TABLE IF NOT EXISTS stories (id BIGINT AUTO_INCREMENT PRIMARY KEY, button_text VARCHAR(80) NOT NULL, button_link VARCHAR(500) NOT NULL, image MEDIUMBLOB NOT NULL, mime VARCHAR(40) NOT NULL, created_at BIGINT NOT NULL) CHARACTER SET utf8mb4');
    return pool;
  })().catch((error) => { ready = null; throw error; });
  return ready;
}

async function readFileJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await readFile(path.join(DATA, file), 'utf8')) as T;
  } catch (error) {
    // فایل خراب نباید بی‌صدا با داده‌ی اولیه بازنویسی شود
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return fallback;
    throw error;
  }
}
async function writeData(file: string, data: string | Buffer) {
  await mkdir(DATA, { recursive: true });
  const target = path.join(DATA, file);
  await writeFile(`${target}.tmp`, data);
  await rename(`${target}.tmp`, target);
}

/** سند JSON با یک نام (مقالات، محصولات، قیمت‌ها و ...) */
export async function getDoc<T>(name: string, fallback: T): Promise<T> {
  if (!useMysql) return readFileJson(`${name}.json`, fallback);
  const [rows] = await (await db()).query<RowDataPacket[]>('SELECT body FROM documents WHERE name = ?', [name]);
  return rows[0] ? (JSON.parse(rows[0].body as string) as T) : fallback;
}

export async function saveDoc(name: string, value: unknown) {
  const body = JSON.stringify(value);
  if (!useMysql) return writeData(`${name}.json`, body);
  await (await db()).query('INSERT INTO documents (name, body) VALUES (?, ?) ON DUPLICATE KEY UPDATE body = ?', [name, body, body]);
}

// ---------- عکس‌های آپلودی ----------
export type StoredImage = { image: Buffer; mime: string };

export async function addImage({ image, mime }: StoredImage) {
  const id = Date.now();
  if (!useMysql) {
    await writeData(`image-${id}`, image);
    await writeData(`image-${id}.mime`, mime);
  } else await (await db()).query('INSERT INTO images (id, mime, data) VALUES (?, ?, ?)', [id, mime, image]);
  return id;
}

export async function getImage(id: number): Promise<StoredImage | null> {
  if (!useMysql) {
    try {
      return { image: await readFile(path.join(DATA, `image-${id}`)), mime: await readFile(path.join(DATA, `image-${id}.mime`), 'utf8') };
    } catch { return null; }
  }
  const [rows] = await (await db()).query<RowDataPacket[]>('SELECT data, mime FROM images WHERE id = ?', [id]);
  return rows[0] ? { image: rows[0].data as Buffer, mime: rows[0].mime as string } : null;
}

// ---------- استوری (۲۴ ساعته) ----------
type FileStory = Story & { mime: string };
const since = () => Date.now() - STORY_HOURS * 3600_000;

export async function getStories(): Promise<Story[]> {
  try {
    if (!useMysql) {
      return (await readFileJson<FileStory[]>('stories.json', [])).filter((s) => s.createdAt > since()).map(({ mime: _mime, ...story }) => story);
    }
    const [rows] = await (await db()).query<RowDataPacket[]>('SELECT id, button_text, button_link, created_at FROM stories WHERE created_at > ? ORDER BY created_at', [since()]);
    return rows.map((r) => ({ id: Number(r.id), buttonText: r.button_text as string, buttonLink: r.button_link as string, createdAt: Number(r.created_at) }));
  } catch (error) { console.error(error); return []; }
}

export async function addStory(input: StoredImage & { buttonText: string; buttonLink: string }) {
  const createdAt = Date.now();
  if (!useMysql) {
    const list = await readFileJson<FileStory[]>('stories.json', []);
    await writeData(`story-${createdAt}`, input.image);
    await writeData('stories.json', JSON.stringify([...list, { id: createdAt, buttonText: input.buttonText, buttonLink: input.buttonLink, createdAt, mime: input.mime }]));
    return;
  }
  const pool = await db();
  await pool.query('DELETE FROM stories WHERE created_at <= ?', [since()]);
  await pool.query<ResultSetHeader>('INSERT INTO stories (button_text, button_link, image, mime, created_at) VALUES (?, ?, ?, ?, ?)', [input.buttonText, input.buttonLink, input.image, input.mime, createdAt]);
}

export async function deleteStory(id: number) {
  if (!useMysql) return writeData('stories.json', JSON.stringify((await readFileJson<FileStory[]>('stories.json', [])).filter((s) => s.id !== id)));
  await (await db()).query('DELETE FROM stories WHERE id = ?', [id]);
}

export async function getStoryImage(id: number): Promise<StoredImage | null> {
  if (!useMysql) {
    const story = (await readFileJson<FileStory[]>('stories.json', [])).find((s) => s.id === id && s.createdAt > since());
    return story ? { image: await readFile(path.join(DATA, `story-${id}`)), mime: story.mime } : null;
  }
  const [rows] = await (await db()).query<RowDataPacket[]>('SELECT image, mime FROM stories WHERE id = ? AND created_at > ?', [id, since()]);
  return rows[0] ? { image: rows[0].image as Buffer, mime: rows[0].mime as string } : null;
}
