import { createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { query } from '@/lib/db';

// Server-only admin authentication. Never import this from a client component.

const COOKIE_NAME = 'admin_session';
const SESSION_SECONDS = 8 * 60 * 60;

interface AdminRow {
  id: number | null; // null = local development without a database
  email: string;
  password: string; // scrypt hash, or plain text in rows from before hashing was added
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

function deriveKey(password: string, salt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (err, key) => (err ? reject(err) : resolve(key.toString('hex'))));
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  return `scrypt:${salt}:${await deriveKey(password, salt)}`;
}

function isHashed(stored: string) {
  return /^scrypt:[0-9a-f]{32}:[0-9a-f]{128}$/.test(stored);
}

async function verifyPassword(password: string, stored: string) {
  if (!isHashed(stored)) return safeEqual(password, stored);
  const [, salt, key] = stored.split(':');
  return safeEqual(await deriveKey(password, salt), key);
}

async function loadAdmin(): Promise<AdminRow | null> {
  if (!process.env.DATABASE_URL && process.env.NODE_ENV !== 'production') {
    return { id: null, email: '1', password: '1' };
  }
  const res = await query('SELECT id, email, password FROM admin_credentials ORDER BY id LIMIT 1');
  return res.rows[0] ?? null;
}

// Sessions are signed with the stored password hash, so changing the password
// signs out every existing session.
function sign(expires: string, admin: AdminRow) {
  return createHmac('sha256', admin.password).update(`${admin.email}|${expires}`).digest('hex');
}

async function startSession(admin: AdminRow) {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE_NAME, `${expires}.${sign(expires, admin)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_SECONDS,
  });
}

/** Returns the signed-in admin, or null when the request has no valid session. */
export async function getSessionAdmin(): Promise<AdminRow | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;
  const [expires, signature] = token.split('.');
  if (!signature || !(Number(expires) > Date.now())) return null;
  const admin = await loadAdmin();
  return admin && safeEqual(signature, sign(expires, admin)) ? admin : null;
}

export async function login(email: string, password: string): Promise<boolean> {
  const admin = await loadAdmin();
  if (!admin) return false;
  const passwordOk = await verifyPassword(password, admin.password);
  if (!passwordOk || !safeEqual(email, admin.email)) return false;

  // Replace a plain-text password from before hashing was added.
  if (admin.id !== null && !isHashed(admin.password)) {
    admin.password = await hashPassword(password);
    await query('UPDATE admin_credentials SET password = $1 WHERE id = $2', [admin.password, admin.id]);
  }
  await startSession(admin);
  return true;
}

export async function logout() {
  (await cookies()).delete(COOKIE_NAME);
}

export async function changeCredentials(admin: AdminRow, email: string, password: string) {
  if (admin.id === null) throw new Error('No database is connected.');
  const hashed = await hashPassword(password);
  await query('UPDATE admin_credentials SET email = $1, password = $2 WHERE id = $3', [email, hashed, admin.id]);
  await startSession({ id: admin.id, email, password: hashed });
}
