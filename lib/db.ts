import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

/* Neon Postgres (provisioned through the Vercel Marketplace; DATABASE_URL is set by the integration). */

let client: NeonQueryFunction<false, false> | null = null;
export function sql() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL is not set. Run `vercel env pull .env.local`.');
    client = neon(url);
  }
  return client;
}

let ready: Promise<void> | null = null;
/** Creates the tables on first use, once per server instance. */
export function ensureSchema() {
  ready ??= (async () => {
    const q = sql();
    await q.query(`CREATE TABLE IF NOT EXISTS leads (
      id          text PRIMARY KEY,
      name        text NOT NULL,
      phone       text NOT NULL,
      email       text NOT NULL DEFAULT '',
      arrive      date,
      leave       date,
      room        text NOT NULL DEFAULT '',
      guests      text NOT NULL DEFAULT '',
      message     text NOT NULL DEFAULT '',
      source      text NOT NULL DEFAULT 'website',
      status      text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','confirmed','lost')),
      follow_up   date,
      activity    jsonb NOT NULL DEFAULT '[]'::jsonb,
      created_at  timestamptz NOT NULL DEFAULT now(),
      updated_at  timestamptz NOT NULL DEFAULT now()
    )`);
    await q.query(`CREATE INDEX IF NOT EXISTS leads_created_idx ON leads (created_at DESC)`);
    await q.query(`CREATE TABLE IF NOT EXISTS rate_limits (
      key       text PRIMARY KEY,
      count     integer NOT NULL,
      reset_at  timestamptz NOT NULL
    )`);
  })().catch(e => { ready = null; throw e; });
  return ready;
}

/** Fixed-window counter: returns how many hits `key` has had in the current window. */
export async function hit(key: string, windowSec: number): Promise<number> {
  await ensureSchema();
  const rows = await sql().query(
    `INSERT INTO rate_limits (key, count, reset_at) VALUES ($1, 1, now() + make_interval(secs => $2))
     ON CONFLICT (key) DO UPDATE SET
       count    = CASE WHEN rate_limits.reset_at < now() THEN 1 ELSE rate_limits.count + 1 END,
       reset_at = CASE WHEN rate_limits.reset_at < now() THEN now() + make_interval(secs => $2) ELSE rate_limits.reset_at END
     RETURNING count`,
    [key, windowSec],
  );
  return Number(rows[0].count);
}
