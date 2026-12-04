'use client';
import { useEffect, useState } from 'react';

const LINKS = [['#house', 'The house'], ['#rooms', 'Rooms'], ['#days', 'Days here'], ['#journey', 'Getting here']];

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(scrollY > 40);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="hdr" className={solid ? 'solid' : undefined}>
      <div className="wrap">
        <a className="mark" href="#top"><img src="/media/crown-mark.png" alt="" /><b>The Regal Inn</b></a>
        <nav id="nav" className={open ? 'open' : undefined}>
          {LINKS.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="btn" href="#reserve">Enquire</a>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
