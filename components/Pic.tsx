import { srcSet, type Photo } from '@/lib/photos';

/** A responsive <picture>: WebP with a JPEG fallback, two widths each. */
export function Pic({ ph, sizes, className, eager }: { ph: Photo; sizes: string; className?: string; eager?: boolean }) {
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet(ph, 'webp')} sizes={sizes} />
      <img src={`/media/inn/${ph.name}-640.jpg`} srcSet={srcSet(ph, 'jpg')} sizes={sizes} width={ph.w} height={ph.h}
        alt={ph.alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  );
}
