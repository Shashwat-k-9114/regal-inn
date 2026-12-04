/** The front desk's WhatsApp number, digits only (country code first). */
export const WHATSAPP = '919310759125';
export const WHATSAPP_DISPLAY = '+91 93107 59125';
export const EMAIL = 'sales@theregalinn.com';

export const ROOMS = ['Luxury Room', 'Executive Room', 'Mudhouse Duplex', 'Family Room with Bunk Beds'] as const;
export const ANY_ROOM = 'Not sure yet';
export const GUESTS = ['2 adults', '1 adult', '2 adults, 1 child', 'Family of 4', 'Group (5+)'] as const;

/** Local calendar date as YYYY-MM-DD. */
export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

/** Fired by the hero capsule so the enquiry form picks up the dates and guests. */
export const PREFILL_EVENT = 'regal:prefill';
export type Prefill = { arrive: string; leave: string; guests: string };
