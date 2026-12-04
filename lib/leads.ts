import { randomBytes } from 'crypto';
import { sql, ensureSchema } from './db';

export const STATUSES = ['new', 'contacted', 'confirmed', 'lost'] as const;
export type Status = (typeof STATUSES)[number];
export type Activity = { at: string; type: 'created' | 'status' | 'followup' | 'note' | 'action'; text: string };
export type Lead = {
  id: string; name: string; phone: string; email: string;
  arrive: string; leave: string; room: string; guests: string; message: string; source: string;
  status: Status; followUp: string; activity: Activity[]; createdAt: string; updatedAt: string;
};

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const newRef = () => 'RI-' + Array.from(randomBytes(6), b => ALPHABET[b % 32]).join('');
export const isRef = (v: unknown): v is string => typeof v === 'string' && /^RI-[A-Z2-9]{6}$/.test(v);
export const isDate = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v));
export const clean = (v: unknown, max: number) =>
  String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);

// dates come back as plain YYYY-MM-DD text so time zones never shift them
const COLS = `id, name, phone, email, coalesce(arrive::text, '') AS arrive, coalesce(leave::text, '') AS leave,
  room, guests, message, source, status, coalesce(follow_up::text, '') AS "followUp", activity,
  to_json(created_at) #>> '{}' AS "createdAt", to_json(updated_at) #>> '{}' AS "updatedAt"`;

export async function listLeads(): Promise<Lead[]> {
  await ensureSchema();
  return (await sql().query(`SELECT ${COLS} FROM leads ORDER BY created_at DESC`)) as Lead[];
}

export async function getLead(id: string): Promise<Lead | null> {
  await ensureSchema();
  const rows = await sql().query(`SELECT ${COLS} FROM leads WHERE id = $1`, [id]);
  return (rows[0] as Lead) ?? null;
}

/** Inserts a lead; returns false if the id is already taken. */
export async function insertLead(l: Omit<Lead, 'status' | 'followUp' | 'createdAt' | 'updatedAt'>): Promise<boolean> {
  await ensureSchema();
  const rows = await sql().query(
    `INSERT INTO leads (id, name, phone, email, arrive, leave, room, guests, message, source, activity)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb)
     ON CONFLICT (id) DO NOTHING RETURNING id`,
    [l.id, l.name, l.phone, l.email, l.arrive || null, l.leave || null, l.room, l.guests, l.message, l.source, JSON.stringify(l.activity)],
  );
  return rows.length === 1;
}

export async function saveLead(l: Lead): Promise<Lead> {
  const rows = await sql().query(
    `UPDATE leads SET status = $2, follow_up = $3, activity = $4::jsonb, updated_at = now() WHERE id = $1 RETURNING ${COLS}`,
    [l.id, l.status, l.followUp || null, JSON.stringify(l.activity)],
  );
  return rows[0] as Lead;
}

export async function deleteLead(id: string) {
  await ensureSchema();
  await sql().query(`DELETE FROM leads WHERE id = $1`, [id]);
}
