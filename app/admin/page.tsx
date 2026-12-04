'use client';
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import type { Lead, Status } from '@/lib/leads';

/* ---------- helpers ---------- */
const STATUSES: Status[] = ['new', 'contacted', 'confirmed', 'lost'];
const NEXT: Partial<Record<Status, Status>> = { new: 'contacted', contacted: 'confirmed' };
type Filter = Status | 'all' | 'due';
type Sort = 'new' | 'arrive' | 'follow';

const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => isoDay(new Date());
const inDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return isoDay(d); };
const dshort = (v: string) => (v ? new Date(v + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—');
const dlong = (v: string) => (v ? new Date(v + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '—');
const stamp = (v: string) => new Date(v).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const nights = (l: Lead) => (l.arrive && l.leave ? Math.round((new Date(l.leave).getTime() - new Date(l.arrive).getTime()) / 864e5) : null);
const ago = (v: string) => {
  const s = (Date.now() - new Date(v).getTime()) / 1000;
  if (s < 60) return 'now'; if (s < 3600) return Math.floor(s / 60) + 'm'; if (s < 86400) return Math.floor(s / 3600) + 'h';
  if (s < 604800) return Math.floor(s / 86400) + 'd'; return dshort(v.slice(0, 10));
};
const isDue = (l: Lead) => Boolean(l.followUp) && l.followUp <= today() && (l.status === 'new' || l.status === 'contacted');
const waNum = (p: string) => { let d = p.replace(/\D/g, ''); if (d.length === 10) d = '91' + d; else if (d.startsWith('0')) d = '91' + d.replace(/^0+/, ''); return d; };
const telNum = (p: string) => p.replace(/[^\d+]/g, '');
const first = (n: string) => n.split(' ')[0];
const waReply = (l: Lead) =>
  `Hello ${first(l.name)}, thank you for your enquiry at The Regal Inn (ref ${l.id})${l.arrive ? ` for ${dlong(l.arrive)} to ${dlong(l.leave)}` : ''}. `;
const summary = (l: Lead) => {
  const n = nights(l);
  return [`${l.name} · ${l.id}`, `Phone: ${l.phone}`, l.email && `Email: ${l.email}`, `Stay: ${dlong(l.arrive)} → ${dlong(l.leave)}${n ? ` (${n} nights)` : ''}`,
    `Room: ${l.room}`, `Guests: ${l.guests}`, l.message && `Note: ${l.message}`, `Status: ${l.status}`].filter(Boolean).join('\n');
};

class SignedOut extends Error {}
async function api<T = Record<string, unknown>>(method: string, url: string, data?: unknown): Promise<T> {
  const r = await fetch(url, { method, headers: data ? { 'Content-Type': 'application/json' } : {}, body: data ? JSON.stringify(data) : undefined, cache: 'no-store' });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && url !== '/api/auth') throw new SignedOut();
  if (!r.ok) throw new Error(j.error || 'Something went wrong');
  return j as T;
}

function useMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = matchMedia('(max-width:860px)');
    const on = () => setM(mq.matches); on();
    mq.addEventListener('change', on); return () => mq.removeEventListener('change', on);
  }, []);
  return m;
}

const Icon = ({ n }: { n: string }) => <svg className="i"><use href={`#i-${n}`} /></svg>;
const Sprite = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></symbol>
    <symbol id="i-wa" viewBox="0 0 24 24"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></symbol>
    <symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></symbol>
    <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" /></symbol>
    <symbol id="i-down" viewBox="0 0 24 24"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12" /></symbol>
    <symbol id="i-out" viewBox="0 0 24 24"><path d="M14 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2M9 12h12l-3-3m0 6 3-3" /></symbol>
    <symbol id="i-back" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" /><path d="m21 21-6-6" /></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12" /><circle cx="12" cy="12" r="3" /></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></symbol>
  </svg>
);

type Toast = { text: string; action?: string; fn?: () => void; key: number } | null;

/* ---------- page ---------- */
export default function AdminPage() {
  const [auth, setAuth] = useState<'loading' | 'out' | 'in'>('loading');
  const [loginErr, setLoginErr] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<Sort>('new');
  const [sel, setSel] = useState<string | null>(null);
  const [open, setOpen] = useState(false); // mobile detail sheet
  const [synced, setSynced] = useState('');
  const [toast, setToastState] = useState<Toast>(null);
  const mobile = useMobile();
  const known = useRef<Set<string> | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback((text: string, action?: string, fn?: () => void) => {
    setToastState({ text, action, fn: fn && (() => { setToastState(null); fn(); }), key: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastState(null), action ? 6000 : 3000);
  }, []);

  const fail = useCallback((e: unknown) => {
    if (e instanceof SignedOut) { setAuth('out'); setLeads([]); known.current = null; return; }
    showToast((e as Error).message);
  }, [showToast]);

  /* data */
  const selectLead = useCallback((id: string) => {
    setSel(id);
    if (matchMedia('(max-width:860px)').matches) { setOpen(true); history.pushState({ lead: id }, '', '#' + id); }
    else history.replaceState(null, '', '#' + id);
  }, []);

  const load = useCallback(async (quiet = false) => {
    try {
      const { leads } = await api<{ leads: Lead[] }>('GET', '/api/leads');
      const fresh = known.current ? leads.filter(l => !known.current!.has(l.id)) : [];
      known.current = new Set(leads.map(l => l.id));
      setLeads(leads);
      setSynced(new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }));
      if (fresh.length) showToast(fresh.length === 1 ? `New enquiry from ${fresh[0].name}` : `${fresh.length} new enquiries`, 'View', () => selectLead(fresh[0].id));
      return leads;
    } catch (e) { if (!quiet || e instanceof SignedOut) fail(e); return null; }
  }, [fail, showToast, selectLead]);

  const patch = useCallback(async (id: string, data: Record<string, unknown>, msg?: string, undo?: () => void) => {
    try {
      const { lead } = await api<{ lead: Lead }>('PATCH', '/api/leads/' + encodeURIComponent(id), data);
      setLeads(ls => ls.map(l => (l.id === id ? lead : l)));
      if (msg) showToast(msg, undo ? 'Undo' : undefined, undo);
      return lead;
    } catch (e) { fail(e); return null; }
  }, [fail, showToast]);

  /* start: am I signed in? */
  useEffect(() => {
    api<{ authed: boolean; configured: boolean }>('GET', '/api/auth')
      .then(async a => {
        if (!a.authed) { setAuth('out'); if (!a.configured) setLoginErr('The admin password has not been set on the server yet.'); return; }
        setAuth('in');
        const ls = await load();
        const h = location.hash.slice(1);
        if (ls && h && ls.some(l => l.id === h) && !matchMedia('(max-width:860px)').matches) setSel(h);
      })
      .catch(() => { setAuth('out'); setLoginErr("Can't reach the server."); });
  }, [load]);

  /* keep fresh: every 45 s while visible, and on returning to the tab */
  useEffect(() => {
    if (auth !== 'in') return;
    const t = setInterval(() => document.visibilityState === 'visible' && load(true), 45000);
    const v = () => document.visibilityState === 'visible' && load(true);
    document.addEventListener('visibilitychange', v);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', v); };
  }, [auth, load]);

  /* mobile sheet: back button closes it; lock the page behind it */
  useEffect(() => {
    const pop = () => setOpen(false);
    addEventListener('popstate', pop); return () => removeEventListener('popstate', pop);
  }, []);
  useEffect(() => { document.body.style.overflow = open && mobile ? 'hidden' : ''; }, [open, mobile]);
  const closeSheet = () => { setOpen(false); if (history.state?.lead) history.back(); };

  /* derived */
  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: leads.length, due: leads.filter(isDue).length, new: 0, contacted: 0, confirmed: 0, lost: 0 };
    leads.forEach(l => c[l.status]++);
    return c;
  }, [leads]);
  useEffect(() => { document.title = (counts.new ? `(${counts.new}) ` : '') + 'Leads · The Regal Inn'; }, [counts.new]);

  const visible = useMemo(() => {
    const s = q.toLowerCase().trim(), t = today();
    const out = leads.filter(l =>
      (filter === 'all' || (filter === 'due' ? isDue(l) : l.status === filter)) &&
      (!s || [l.name, l.phone, l.email, l.id, l.room, l.message].join(' ').toLowerCase().includes(s)));
    const upcoming = (d: string) => (!d ? 'zz' : d >= t ? d : 'z' + d); // past arrivals sink to the bottom
    if (sort === 'arrive') out.sort((a, b) => upcoming(a.arrive).localeCompare(upcoming(b.arrive)));
    if (sort === 'follow') out.sort((a, b) => (a.followUp || 'z').localeCompare(b.followUp || 'z'));
    return out;
  }, [leads, filter, q, sort]);

  const lead = leads.find(l => l.id === sel) || null;

  /* keyboard: / to search, j/k to move */
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (auth !== 'in' || /INPUT|TEXTAREA|SELECT/.test((document.activeElement as HTMLElement)?.tagName)) return;
      if (e.key === '/') { e.preventDefault(); document.getElementById('q')?.focus(); }
      if ((e.key === 'j' || e.key === 'k') && visible.length) {
        const i = visible.findIndex(l => l.id === sel);
        const n = visible[Math.max(0, Math.min(visible.length - 1, i + (e.key === 'j' ? 1 : -1)))];
        selectLead(n.id);
        document.querySelector(`.item[data-id="${CSS.escape(n.id)}"]`)?.scrollIntoView({ block: 'nearest' });
      }
    };
    addEventListener('keydown', on); return () => removeEventListener('keydown', on);
  }, [auth, visible, sel, selectLead]);

  /* actions */
  const setStatus = (l: Lead, s: Status) => {
    if (l.status === s) return;
    const prev = l.status;
    patch(l.id, { status: s }, `Marked ${s}`, () => patch(l.id, { status: prev }, `Back to ${prev}`));
  };
  // calling or messaging a new lead logs it and moves it to "contacted"
  const onContact = (l: Lead, what: string) => {
    const data: Record<string, unknown> = { logAction: what };
    if (l.status === 'new') data.status = 'contacted';
    setTimeout(() => patch(l.id, data, data.status ? 'Marked contacted' : undefined, data.status ? () => patch(l.id, { status: 'new' }, 'Back to new') : undefined), 400);
  };
  const remove = async (l: Lead) => {
    try {
      await api('DELETE', '/api/leads/' + encodeURIComponent(l.id));
      setLeads(ls => ls.filter(x => x.id !== l.id));
      known.current?.delete(l.id);
      setSel(null); if (open) closeSheet();
      showToast(`Deleted ${l.name}`);
    } catch (e) { fail(e); }
  };
  const exportCsv = () => {
    if (!visible.length) return showToast('Nothing to export');
    const cols: (keyof Lead)[] = ['id', 'createdAt', 'status', 'name', 'phone', 'email', 'arrive', 'leave', 'room', 'guests', 'message', 'followUp', 'source'];
    const cell = (v: unknown) => { let s = String(v ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const csv = '﻿' + [cols.join(','), ...visible.map(l => cols.map(c => cell(l[c])).join(','))].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `regal-inn-leads-${today()}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const signOut = async () => { await api('DELETE', '/api/auth').catch(() => {}); setLeads([]); known.current = null; setSel(null); setAuth('out'); };

  /* ---------- render ---------- */
  if (auth === 'loading') return <><Sprite /><main className="login" /></>;
  if (auth === 'out') return <><Sprite /><Login err={loginErr} onIn={async () => { setLoginErr(''); setAuth('in'); await load(); }} setErr={setLoginErr} /><ToastView t={toast} /></>;

  const t = today(), wk = inDays(7), month = t.slice(0, 7);
  const kpis: [Filter, number, string, boolean][] = [
    ['new', counts.new, 'New, needs reply', counts.new > 0],
    ['due', counts.due, 'Follow-ups due', counts.due > 0],
    ['confirmed', leads.filter(l => l.status === 'confirmed' && l.arrive >= t && l.arrive <= wk).length, 'Arriving in 7 days', false],
    ['all', leads.filter(l => l.createdAt.slice(0, 7) === month).length, 'Enquiries this month', false],
  ];
  const chips: [Filter, string][] = [['all', 'All'], ['new', 'New'], ['due', 'Follow-up due'], ['contacted', 'Contacted'], ['confirmed', 'Confirmed'], ['lost', 'Lost']];

  return (
    <div className={`app${open ? ' open' : ''}`}>
      <Sprite />
      <header className="bar">
        <a className="brand" href="/" target="_blank" rel="noopener" title="Open the website"><img src="/media/crown-mark.png" alt="" /><b>The Regal Inn</b><span>Leads</span></a>
        <span className="sync">{synced && `Updated ${synced}`}</span>
        <BusyButton className="b" title="Refresh" onClick={() => load()}><Icon n="refresh" /><span className="lbl">Refresh</span></BusyButton>
        <button className="b" title="Download CSV" onClick={exportCsv}><Icon n="down" /><span className="lbl">Export</span></button>
        <button className="b" title="Sign out" onClick={signOut}><Icon n="out" /><span className="lbl">Sign out</span></button>
      </header>

      <div className="layout">
        <section className="listpane" aria-label="Enquiries">
          <div className="kpis">
            {kpis.map(([f, n, label, hot]) => (
              <button key={label} className={`kpi${hot ? ' hot' : ''}`} onClick={() => { setFilter(f); if (f === 'confirmed') setSort('arrive'); }}>
                <b>{n}</b><span>{label}</span>
              </button>
            ))}
          </div>
          <div className="tools">
            <label className="search"><Icon n="search" /><input type="search" id="q" placeholder="Search name, phone, ref, room…" aria-label="Search leads" value={q} onChange={e => setQ(e.target.value)} /></label>
            <div className="chips" role="group" aria-label="Filter by status">
              {chips.map(([f, label]) => <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{label} <i>{counts[f]}</i></button>)}
            </div>
            <div className="sortrow">
              <span>{visible.length} {visible.length === 1 ? 'enquiry' : 'enquiries'}</span>
              <label>Sort <select value={sort} onChange={e => setSort(e.target.value as Sort)}><option value="new">Newest first</option><option value="arrive">Arriving soonest</option><option value="follow">Follow-up date</option></select></label>
            </div>
          </div>
          <div id="list">
            {visible.length ? visible.map(l => {
              const n = nights(l);
              return (
                <button key={l.id} className={`item${l.status === 'new' ? ' unread' : ''}`} data-id={l.id} aria-current={sel === l.id} onClick={() => selectLead(l.id)}>
                  <div className="top"><span className="nm">{l.name}</span>{isDue(l) && <span className="pill due">Follow up</span>}<span className={`pill ${l.status}`}>{l.status}</span></div>
                  <div className="ln"><b>{dshort(l.arrive)} → {dshort(l.leave)}</b>{n ? <span>· {n}n</span> : null}<span>· {l.guests}</span></div>
                  <div className="ln"><span>{l.room}</span><span style={{ marginLeft: 'auto' }}>{ago(l.createdAt)}</span></div>
                </button>
              );
            }) : (
              <Empty title={leads.length ? 'Nothing matches' : 'No enquiries yet'} text={leads.length ? 'Try another filter or search.' : 'Enquiries from the website form will land here.'} />
            )}
          </div>
        </section>

        <section className="detail" aria-label="Lead details">
          {lead
            ? <Detail key={lead.id} l={lead} onBack={closeSheet} onStatus={s => setStatus(lead, s)} onContact={w => onContact(lead, w)}
                onPatch={(d, m) => patch(lead.id, d, m)} onDelete={() => remove(lead)} onCopy={async () => {
                  try { await navigator.clipboard.writeText(summary(lead)); showToast('Details copied'); } catch { showToast('Copy is not available here'); }
                }} />
            : leads.length ? <Empty title="Choose an enquiry" text="Select a lead on the left to call, message or update it." /> : null}
        </section>
      </div>

      {lead && (
        <nav className="mbar" aria-label="Quick actions">
          <a className="b" href={'tel:' + telNum(lead.phone)} onClick={() => onContact(lead, 'Called the guest')}><Icon n="phone" />Call</a>
          <a className="b wa" href={`https://wa.me/${waNum(lead.phone)}?text=${encodeURIComponent(waReply(lead))}`} target="_blank" rel="noopener" onClick={() => onContact(lead, 'Opened WhatsApp chat')}><Icon n="wa" />WhatsApp</a>
          {NEXT[lead.status]
            ? <button className="b pri" onClick={() => setStatus(lead, NEXT[lead.status]!)}><Icon n="check" />{NEXT[lead.status] === 'contacted' ? 'Contacted' : 'Confirm'}</button>
            : <button className="b pri" onClick={() => document.getElementById('noteTxt')?.focus()}>Add note</button>}
        </nav>
      )}
      <ToastView t={toast} />
    </div>
  );
}

/* ---------- pieces ---------- */
function Login({ err, setErr, onIn }: { err: string; setErr: (s: string) => void; onIn: () => void }) {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { await api('POST', '/api/auth', { password: pw }); setPw(''); onIn(); }
    catch (x) { setErr((x as Error).message); }
    finally { setBusy(false); }
  };
  return (
    <main className="login">
      <form onSubmit={submit}>
        <img src="/media/crown-mark.png" alt="" />
        <h1>Front desk</h1>
        <p>Sign in to see enquiries from the website.</p>
        <div className="pw">
          <input type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="Password" required aria-label="Password" autoFocus value={pw} onChange={e => setPw(e.target.value)} />
          <button type="button" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} onClick={() => setShow(s => !s)}><Icon n="eye" /></button>
        </div>
        <button className="b pri" type="submit" aria-busy={busy || undefined}>Sign in</button>
        <div className="err" role="alert">{err}</div>
      </form>
    </main>
  );
}

function Detail({ l, onBack, onStatus, onContact, onPatch, onDelete, onCopy }: {
  l: Lead; onBack: () => void; onStatus: (s: Status) => void; onContact: (what: string) => void;
  onPatch: (d: Record<string, unknown>, msg?: string) => Promise<Lead | null>; onDelete: () => void; onCopy: () => void;
}) {
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 4000); return () => clearTimeout(t); }, [armed]);

  const n = nights(l);
  const tel = 'tel:' + telNum(l.phone);
  const wa = `https://wa.me/${waNum(l.phone)}?text=${encodeURIComponent(waReply(l))}`;
  const follow = (v: string) => onPatch({ followUp: v }, v ? `Follow-up set for ${dshort(v)}` : 'Follow-up cleared');
  const saveNote = async () => {
    const v = note.trim(); if (!v) return;
    setSaving(true);
    if (await onPatch({ note: v }, 'Note saved')) setNote('');
    setSaving(false);
  };

  return (
    <div className="dwrap">
      <div className="dhead">
        <button className="b ghost back" onClick={onBack} aria-label="Back to list"><Icon n="back" /></button>
        <div style={{ flex: 1 }}>
          <h2>{l.name}</h2>
          <div className="dmeta">
            <span className={`pill ${l.status}`}>{l.status}</span>{isDue(l) && <span className="pill due">Follow-up due</span>}
            <span>{l.id}</span><span>· received {stamp(l.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="acts">
        <a className="b" href={tel} onClick={() => onContact('Called the guest')}><Icon n="phone" />Call</a>
        <a className="b wa" href={wa} target="_blank" rel="noopener" onClick={() => onContact('Opened WhatsApp chat')}><Icon n="wa" />WhatsApp</a>
        {l.email && <a className="b" href={`mailto:${l.email}?subject=${encodeURIComponent('Your enquiry at The Regal Inn · ' + l.id)}`} onClick={() => onContact('Emailed the guest')}><Icon n="mail" />Email</a>}
        <button className="b" onClick={onCopy}><Icon n="copy" />Copy details</button>
      </div>

      <div className="sect"><h4>Status</h4>
        <div className="seg" role="group" aria-label="Status">
          {STATUSES.map(s => <button key={s} data-s={s} aria-pressed={l.status === s} onClick={() => onStatus(s)}>{s}</button>)}
        </div>
      </div>

      <div className="sect"><h4>The stay</h4>
        <div className="facts">
          <div><small>Arrive</small><span>{dlong(l.arrive)}</span></div>
          <div><small>Leave</small><span>{dlong(l.leave)}</span></div>
          <div><small>Nights</small><span>{n ?? '—'}</span></div>
          <div><small>Room</small><span>{l.room || '—'}</span></div>
          <div><small>Guests</small><span>{l.guests || '—'}</span></div>
          <div><small>Phone</small><span><a href={tel}>{l.phone}</a></span></div>
          <div><small>Email</small><span>{l.email ? <a href={`mailto:${l.email}`}>{l.email}</a> : '—'}</span></div>
          <div><small>Source</small><span>{l.source || 'website'}</span></div>
        </div>
      </div>

      {l.message && <div className="sect"><h4>Guest&apos;s note</h4><div className="quote">{l.message}</div></div>}

      <div className="sect"><h4>Follow-up {l.followUp && <small style={{ font: '400 .8rem var(--sans)', color: 'var(--muted)' }}>{dlong(l.followUp)}</small>}</h4>
        <div className="fu">
          <input type="date" aria-label="Follow-up date" value={l.followUp} onChange={e => follow(e.target.value)} />
          <button className="b sm" onClick={() => follow(inDays(1))}>Tomorrow</button>
          <button className="b sm" onClick={() => follow(inDays(3))}>In 3 days</button>
          <button className="b sm" onClick={() => follow(inDays(7))}>Next week</button>
          {l.followUp && <button className="b sm ghost" onClick={() => follow('')}>Clear</button>}
        </div>
      </div>

      <div className="sect note"><h4>Add a note</h4>
        <textarea id="noteTxt" placeholder="Quoted ₹8,500/night, guest will confirm by Friday…" value={note} onChange={e => setNote(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) saveNote(); }} />
        <div className="row"><button className="b pri" onClick={saveNote} aria-busy={saving || undefined}>Save note</button></div>
      </div>

      <div className="sect"><h4>Activity</h4>
        <ul className="tl">
          {[...l.activity].reverse().map((a, i) => <li key={i} className={a.type}><time>{stamp(a.at)}</time><p>{a.text}</p></li>)}
        </ul>
      </div>

      <div className="danger-zone">
        <span>Last updated {stamp(l.updatedAt)}</span>
        <button className={`b sm danger${armed ? ' arm' : ''}`} onClick={() => (armed ? onDelete() : setArmed(true))}>{armed ? 'Tap again to delete' : 'Delete lead'}</button>
      </div>
    </div>
  );
}

function BusyButton({ onClick, children, ...rest }: { onClick: () => Promise<unknown>; children: React.ReactNode; className?: string; title?: string }) {
  const [busy, setBusy] = useState(false);
  return <button {...rest} aria-busy={busy || undefined} onClick={async () => { setBusy(true); await onClick(); setBusy(false); }}>{children}</button>;
}

const Empty = ({ title, text }: { title: string; text: string }) => (
  <div className="empty"><div><img src="/media/crown-mark.png" alt="" /><h3>{title}</h3><p>{text}</p></div></div>
);

function ToastView({ t }: { t: Toast }) {
  const [last, setLast] = useState<Toast>(null);
  useEffect(() => { if (t) setLast(t); }, [t]);
  const shown = t || last;
  return (
    <div id="toast" className={t ? 'on' : undefined} role="status" aria-live="polite">
      <span>{shown?.text}</span>
      {shown?.action && <button onClick={() => shown.fn?.()}>{shown.action}</button>}
    </div>
  );
}
