import { createHash, createHmac, timingSafeEqual } from 'crypto';
import type { NextRequest, NextResponse } from 'next/server';

/* Admin sign-in: ADMIN_PASSWORD is required. The session is an HMAC-signed, HttpOnly cookie;
   changing ADMIN_PASSWORD (or SESSION_SECRET) signs every device out. */
const COOKIE = 'regal_admin';
const MAX_AGE = 7 * 24 * 3600;
const secret = () => process.env.SESSION_SECRET || 'regal:' + (process.env.ADMIN_PASSWORD || '');
const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('base64url');

function safeEqual(a: string, b: string) {
  const x = createHash('sha256').update(a).digest();
  const y = createHash('sha256').update(b).digest();
  return timingSafeEqual(x, y);
}

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);
export const checkPassword = (pw: string) => adminConfigured() && safeEqual(pw, process.env.ADMIN_PASSWORD!);

export function isAuthed(req: NextRequest) {
  if (!adminConfigured()) return false;
  const c = req.cookies.get(COOKIE)?.value;
  if (!c) return false;
  const [exp, sig] = c.split('.');
  return Number(exp) > Date.now() / 1000 && Boolean(sig) && safeEqual(sig, sign(exp));
}

export function setSession(req: NextRequest, res: NextResponse) {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  res.cookies.set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true, sameSite: 'strict', path: '/', maxAge: MAX_AGE, secure: req.nextUrl.protocol === 'https:',
  });
}

export function clearSession(req: NextRequest, res: NextResponse) {
  res.cookies.set(COOKIE, '', { httpOnly: true, sameSite: 'strict', path: '/', maxAge: 0, secure: req.nextUrl.protocol === 'https:' });
}

export const clientIp = (req: NextRequest) => (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
