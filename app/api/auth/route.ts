import { NextResponse, type NextRequest } from 'next/server';
import { adminConfigured, checkPassword, clearSession, clientIp, isAuthed, setSession } from '@/lib/auth';
import { hit } from '@/lib/db';

export const dynamic = 'force-dynamic';
const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

/** Am I signed in? */
export function GET(req: NextRequest) {
  return json({ authed: isAuthed(req), configured: adminConfigured() });
}

/** Sign in with { password }. */
export async function POST(req: NextRequest) {
  if (!adminConfigured()) return json({ error: 'The admin password has not been set on the server (ADMIN_PASSWORD).' }, 503);
  const tries = await hit('login:' + clientIp(req), 15 * 60).catch(() => 0);
  if (tries > 10) return json({ error: 'Too many attempts. Try again in 15 minutes.' }, 429);

  const { password } = await req.json().catch(() => ({}));
  if (!checkPassword(String(password ?? ''))) {
    await new Promise(r => setTimeout(r, 600));
    return json({ error: 'That password is not right.' }, 401);
  }
  const res = json({ ok: true });
  setSession(req, res);
  return res;
}

/** Sign out. */
export function DELETE(req: NextRequest) {
  const res = json({ ok: true });
  clearSession(req, res);
  return res;
}
