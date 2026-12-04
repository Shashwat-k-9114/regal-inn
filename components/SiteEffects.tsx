'use client';
import { useEffect } from 'react';

/** Page-wide progressive enhancement: reveals, films that only play on screen, the drifting crown. */
export function SiteEffects() {
  useEffect(() => {
    const $$ = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const cleanups: (() => void)[] = [];

    if (calm) $$('svg.wv').forEach(v => (v as unknown as SVGSVGElement).pauseAnimations?.());

    // fade sections in as they arrive
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    $$('.rv').forEach(el => io.observe(el));
    cleanups.push(() => io.disconnect());

    // valley film: right size for the screen, never on reduced motion or data saver, plays only on screen
    const vv = document.getElementById('valleyVid') as HTMLVideoElement | null;
    if (vv && !calm && !saveData) {
      vv.muted = true;
      let loaded = false;
      const vo = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) {
          if (!loaded) { vv.src = innerWidth > 1100 ? '/media/valley.mp4' : '/media/valley-720.mp4'; loaded = true; vv.addEventListener('playing', () => vv.classList.add('on'), { once: true }); }
          vv.play().catch(() => {});
        } else vv.pause();
      }), { rootMargin: '200px 0px', threshold: 0 });
      vo.observe(vv);
      cleanups.push(() => vo.disconnect());
    } else vv?.remove();

    // crown: muted autoplay (set in JS, React doesn't render the muted attribute), only while visible
    const cv = document.getElementById('crownVid') as HTMLVideoElement | null;
    if (cv) {
      cv.muted = true;
      const co = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? cv.play().catch(() => {}) : cv.pause())));
      co.observe(cv);
      cleanups.push(() => co.disconnect());
    }

    // crown drifts slowly upward on scroll
    const film = document.querySelector<HTMLElement>('.crown-film');
    const onScroll = () => { if (film && scrollY < innerHeight) film.style.transform = `translateY(${scrollY * -0.12}px)`; };
    addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => removeEventListener('scroll', onScroll));

    return () => cleanups.forEach(c => c());
  }, []);
  return null;
}
