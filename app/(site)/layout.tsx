import type { Metadata } from 'next';
import './site.css';

export const metadata: Metadata = {
  title: 'The Regal Inn · Manali',
  description: 'The Regal Inn — a small, grand house on the Left Bank of the Beas, Manali. Managed by Suvin Hospitality Pvt. Ltd.',
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
