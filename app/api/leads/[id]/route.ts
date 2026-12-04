import { NextResponse, type NextRequest } from 'next/server';
import { isAuthed } from '@/lib/auth';
import { STATUSES, clean, deleteLead, getLead, isDate, saveLead, type Status } from '@/lib/leads';

export const dynamic = 'force-dynamic';
type Ctx = { params: Promise<{ id: string }> };
const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const pretty = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Admin: change status, set follow-up, add a note, or log a contact action. */
export async function PATCH(req: NextRequest, { params }: Ctx) {
  if (!isAuthed(req)) return json({ error: 'Please sign in' }, 401);
  const { id } = await params;
  const b = await req.json().catch(() => null);
  if (!b) return json({ error: 'Bad request' }, 400);

  try {
    const lead = await getLead(id);
    if (!lead) return json({ error: 'Lead not found' }, 404);
    const at = new Date().toISOString();

    if (b.status !== undefined) {
      if (!STATUSES.includes(b.status)) return json({ error: 'Unknown status' }, 400);
      if (b.status !== lead.status) {
        lead.activity.push({ at, type: 'status', text: `Status: ${lead.status} → ${b.status}` });
        lead.status = b.status as Status;
      }
    }
    if (b.followUp !== undefined) {
      if (b.followUp !== '' && !isDate(b.followUp)) return json({ error: 'Bad follow-up date' }, 400);
      if (b.followUp !== lead.followUp) {
        lead.activity.push({ at, type: 'followup', text: b.followUp ? `Follow-up set for ${pretty(b.followUp)}` : 'Follow-up cleared' });
        lead.followUp = b.followUp;
      }
    }
    const note = clean(b.note, 1000);
    if (note) lead.activity.push({ at, type: 'note', text: note });
    const action = clean(b.logAction, 120);
    if (action) lead.activity.push({ at, type: 'action', text: action });

    return json({ ok: true, lead: await saveLead(lead) });
  } catch (e) {
    console.error(e);
    return json({ error: 'Could not update the lead' }, 500);
  }
}

/** Admin: remove a lead for good. */
export async function DELETE(req: NextRequest, { params }: Ctx) {
  if (!isAuthed(req)) return json({ error: 'Please sign in' }, 401);
  const { id } = await params;
  try {
    await deleteLead(id);
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return json({ error: 'Could not delete the lead' }, 500);
  }
}
