import { NextResponse, type NextRequest } from 'next/server';
import { clientIp, isAuthed } from '@/lib/auth';
import { hit } from '@/lib/db';
import { clean, insertLead, isDate, isRef, listLeads, newRef } from '@/lib/leads';

export const dynamic = 'force-dynamic';
const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

/** Admin: every lead, newest first. */
export async function GET(req: NextRequest) {
  if (!isAuthed(req)) return json({ error: 'Please sign in' }, 401);
  try {
    return json({ leads: await listLeads() });
  } catch (e) {
    console.error(e);
    return json({ error: 'Could not load leads' }, 500);
  }
}

/** Public: store an enquiry sent from the website form. */
export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== 'object') return json({ error: 'Bad request' }, 400);
  if (b.website) return json({ ok: true, ref: newRef() }, 201); // honeypot: quietly drop bots

  const lead = {
    name: clean(b.name, 80),
    phone: clean(b.phone, 30),
    email: clean(b.email, 120),
    arrive: isDate(b.arrive) ? b.arrive : '',
    leave: isDate(b.leave) ? b.leave : '',
    room: clean(b.room, 60),
    guests: clean(b.guests, 60),
    message: clean(b.message, 1000),
    source: clean(b.source, 40) || 'website',
  };
  if (lead.name.length < 2) return json({ error: 'Please tell us your name.' }, 400);
  if (lead.phone.replace(/\D/g, '').length < 7) return json({ error: 'Please give a phone number we can reach.' }, 400);
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) lead.email = '';
  if (lead.arrive && lead.leave && lead.leave <= lead.arrive) lead.leave = '';

  try {
    if ((await hit('lead:' + clientIp(req), 3600)) > 20)
      return json({ error: 'Too many enquiries from this connection. Please message us on WhatsApp.' }, 429);

    const activity = [{ at: new Date().toISOString(), type: 'created' as const, text: 'Enquiry received from the website' }];
    let id = isRef(b.ref) ? b.ref : newRef();
    if (!(await insertLead({ id, ...lead, activity }))) {
      id = newRef();
      await insertLead({ id, ...lead, activity });
    }
    return json({ ok: true, ref: id }, 201);
  } catch (e) {
    console.error(e);
    return json({ error: 'Could not save your enquiry' }, 500);
  }
}
