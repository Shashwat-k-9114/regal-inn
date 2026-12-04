'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ANY_ROOM, GUESTS, PREFILL_EVENT, ROOMS, WHATSAPP, addDays, isoDay, type Prefill } from '@/lib/site';

type Fields = { name: string; phone: string; email: string; arrive: string; leave: string; room: string; guests: string; message: string; website: string };
const EMPTY: Fields = { name: '', phone: '', email: '', arrive: '', leave: '', room: ANY_ROOM, guests: GUESTS[0], message: '', website: '' };

const day = (v: string) => new Date(v + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
const year = (v: string) => new Date(v + 'T00:00').getFullYear();
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const makeRef = () => 'RI-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), b => ALPHABET[b % 32]).join('');

/** The message the guest sends to the front desk, written in their own voice. */
function guestMessage(f: Fields, ref: string) {
  const nights = Math.round((new Date(f.leave).getTime() - new Date(f.arrive).getTime()) / 864e5);
  const sameYear = year(f.arrive) === year(f.leave);
  const dates = `${day(f.arrive)}${sameYear ? '' : ' ' + year(f.arrive)} to ${day(f.leave)} ${year(f.leave)}`;
  return [
    `Hi! I'd like to book a room at The Regal Inn.`,
    '',
    `I'm looking at ${dates} (${nights} night${nights === 1 ? '' : 's'}), for ${/^(family|group)/i.test(f.guests) ? 'a ' : ''}${f.guests.toLowerCase()}.`,
    f.room === ANY_ROOM ? `Any room is fine. Happy to go with what you suggest.` : `I'd love ${/^the /i.test(f.room) ? f.room : 'the ' + f.room} if it's free.`,
    f.message ? `\n${f.message}` : '',
    '',
    `Could you let me know if you have availability and what the rate would be?`,
    '',
    `My name is ${f.name}. You can reach me on ${f.phone}${f.email ? ` or ${f.email}` : ''}.`,
    `Thank you!`,
    '',
    `(Ref: ${ref})`,
  ].join('\n').replace(/\n{3,}/g, '\n\n');
}

const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" /></svg>
);

export function LeadForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [today, setToday] = useState('');
  const [invalid, setInvalid] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ name: string; ref: string; url: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const resetDates = () => { const t = new Date(); setToday(isoDay(t)); setF(p => ({ ...p, arrive: isoDay(t), leave: isoDay(addDays(t, 3)) })); };
  useEffect(resetDates, []);

  // dates and guests handed down from the hero capsule
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<Prefill>).detail;
      setF(p => ({ ...p, ...d }));
      setTimeout(() => (formRef.current?.elements.namedItem('name') as HTMLInputElement | null)?.focus({ preventScroll: true }), 700);
    };
    addEventListener(PREFILL_EVENT, on);
    return () => removeEventListener(PREFILL_EVENT, on);
  }, []);

  useEffect(() => { if (done) doneRef.current?.focus(); }, [done]);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    const v = e.target.value;
    setInvalid(p => ({ ...p, [k]: false }));
    setF(p => {
      const n = { ...p, [k]: v };
      if (k === 'arrive' && v && n.leave <= v) n.leave = isoDay(addDays(new Date(v + 'T00:00'), 1));
      return n;
    });
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const d = { ...f, name: f.name.trim(), phone: f.phone.trim(), email: f.email.trim(), message: f.message.trim() };
    const bad: [keyof Fields, string][] = [];
    if (d.name.length < 2) bad.push(['name', 'Please tell us your name.']);
    if (d.phone.replace(/\D/g, '').length < 7) bad.push(['phone', 'Please add a phone number we can reach you on.']);
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) bad.push(['email', "That email doesn't look right."]);
    if (!d.arrive) bad.push(['arrive', 'Please choose your arrival date.']);
    if (!d.leave || d.leave <= d.arrive) bad.push(['leave', 'Your departure should be after your arrival.']);
    if (bad.length) {
      setInvalid(Object.fromEntries(bad.map(([k]) => [k, true])));
      setError(bad[0][1]);
      (e.currentTarget.elements.namedItem(bad[0][0]) as HTMLElement | null)?.focus();
      return;
    }

    const ref = makeRef();
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(guestMessage(d, ref))}`;

    // 1) store it for the admin panel (keepalive lets it finish even as WhatsApp takes over the screen)
    setBusy(true);
    fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, ref, source: 'website' }), keepalive: true })
      .catch(() => {}).finally(() => setBusy(false));
    // 2) open WhatsApp inside the tap so it isn't treated as a pop-up; the thank-you card has a fallback button
    window.open(url, '_blank', 'noopener');
    setDone({ name: d.name.split(' ')[0], ref, url });
  }

  const inv = (k: keyof Fields) => (invalid[k] ? true : undefined);

  return (
    <div className="res-wrap rv">
      <form ref={formRef} className="res" noValidate onSubmit={submit} hidden={Boolean(done)}>
        <label>Full name<input name="name" required autoComplete="name" maxLength={80} value={f.name} onChange={set('name')} aria-invalid={inv('name')} /></label>
        <label>Phone / WhatsApp<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" maxLength={30} value={f.phone} onChange={set('phone')} aria-invalid={inv('phone')} /></label>
        <label className="full"><span>Email <small>(optional)</small></span><input name="email" type="email" autoComplete="email" maxLength={120} value={f.email} onChange={set('email')} aria-invalid={inv('email')} /></label>
        <label>Arrive<input type="date" name="arrive" required min={today} value={f.arrive} onChange={set('arrive')} aria-invalid={inv('arrive')} /></label>
        <label>Leave<input type="date" name="leave" required min={f.arrive || today} value={f.leave} onChange={set('leave')} aria-invalid={inv('leave')} /></label>
        <label>Room<select name="room" value={f.room} onChange={set('room')}>{[...ROOMS, ANY_ROOM].map(r => <option key={r}>{r}</option>)}</select></label>
        <label>Guests<select name="guests" value={f.guests} onChange={set('guests')}>{GUESTS.map(g => <option key={g}>{g}</option>)}</select></label>
        <label className="full"><span>A note for us <small>(optional)</small></span><textarea name="message" rows={2} maxLength={1000} placeholder="An anniversary, an early arrival, a dietary wish…" value={f.message} onChange={set('message')} /></label>
        <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label>
        <div className="send">
          <button className="btn fill" type="submit" aria-busy={busy || undefined}><WaIcon />Send enquiry</button>
          <span className="msg" role="status" aria-live="polite">{error}</span>
        </div>
        <p className="full fine">Tapping send opens WhatsApp with your message ready to go. Just press send there.</p>
      </form>

      {done && (
        <div className="done" ref={doneRef} tabIndex={-1}>
          <div className="label">Enquiry received</div>
          <h3>Thank you, <em>{done.name}</em>.</h3>
          <p>Your reference is <b>{done.ref}</b>. If WhatsApp didn&apos;t open, tap below so the front desk gets your message straight away.</p>
          <div className="row">
            <a className="btn fill" href={done.url} target="_blank" rel="noopener">Open WhatsApp</a>
            <button className="btn" type="button" onClick={() => { setF(EMPTY); resetDates(); setDone(null); }}>Send another</button>
          </div>
        </div>
      )}
    </div>
  );
}
