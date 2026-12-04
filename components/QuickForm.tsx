'use client';
import { useEffect, useState } from 'react';
import { GUESTS, PREFILL_EVENT, addDays, isoDay, type Prefill } from '@/lib/site';

/** The hero capsule: carries dates and guests down into the enquiry form. */
export function QuickForm() {
  const [arrive, setArrive] = useState('');
  const [leave, setLeave] = useState('');
  const [guests, setGuests] = useState<string>(GUESTS[0]);
  const [today, setToday] = useState('');

  useEffect(() => { // set on the client so the dates are the visitor's own "today"
    const t = new Date();
    setToday(isoDay(t)); setArrive(isoDay(t)); setLeave(isoDay(addDays(t, 3)));
  }, []);

  const onArrive = (v: string) => {
    setArrive(v);
    if (v && leave <= v) setLeave(isoDay(addDays(new Date(v + 'T00:00'), 1)));
  };

  return (
    <form className="book" onSubmit={e => {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: { arrive, leave, guests } }));
      document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
    }}>
      <label>Arrive<input type="date" required value={arrive} min={today} onChange={e => onArrive(e.target.value)} /></label>
      <label>Leave<input type="date" required value={leave} min={arrive || today} onChange={e => setLeave(e.target.value)} /></label>
      <label>Guests<select value={guests} onChange={e => setGuests(e.target.value)}>{GUESTS.slice(0, 4).map(g => <option key={g}>{g}</option>)}</select></label>
      <button className="btn fill" type="submit">Check availability</button>
    </form>
  );
}
