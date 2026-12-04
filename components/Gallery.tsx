'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GALLERY, fullSrc } from '@/lib/photos';
import { Pic } from './Pic';

/** Photo grid; tap a photo to open it full screen, then swipe or use the arrow keys. */
export function Gallery() {
  const [i, setI] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const n = GALLERY.length;

  const go = useCallback((d: number) => setI(c => (c === null ? c : (c + d + n) % n)), [n]);

  useEffect(() => {
    const el = dlg.current; if (!el) return;
    if (i !== null && !el.open) el.showModal();
    if (i === null && el.open) el.close();
  }, [i]);

  useEffect(() => {
    if (i === null) return;
    const on = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    addEventListener('keydown', on); return () => removeEventListener('keydown', on);
  }, [i, go]);

  // warm the neighbours so swiping feels instant
  useEffect(() => {
    if (i === null) return;
    [1, -1].forEach(d => { const im = new Image(); im.src = fullSrc(GALLERY[(i + d + n) % n]); });
  }, [i, n]);

  const ph = i === null ? null : GALLERY[i];

  return (
    <div className="gallery">
      <div className="gal-head rv">
        <div className="label">Around the inn</div>
        <p>Step inside before you arrive. Tap any photograph to see it larger.</p>
      </div>
      <div className="gal-grid">
        {GALLERY.map((p, k) => (
          <button key={p.name} className="gal-item rv" onClick={() => setI(k)} aria-label={`View photo: ${p.alt}`}>
            <Pic ph={p} sizes="(max-width:600px) 46vw, (max-width:900px) 31vw, 24vw" />
          </button>
        ))}
      </div>

      <dialog ref={dlg} className="lightbox" aria-label="Photo viewer" onClose={() => setI(null)}
        onClick={e => { if (e.target === e.currentTarget) setI(null); }}
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current; touchX.current = null;
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        }}>
        {ph && (
          <>
            <figure>
              <img key={ph.name} src={fullSrc(ph)} alt={ph.alt} width={ph.w} height={ph.h} />
              <figcaption><span>{ph.alt}</span><small>{(i ?? 0) + 1} / {n}</small></figcaption>
            </figure>
            <button className="lb-btn lb-close" onClick={() => setI(null)} aria-label="Close">×</button>
            <button className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
            <button className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next photo">›</button>
          </>
        )}
      </dialog>
    </div>
  );
}
