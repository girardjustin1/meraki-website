import type { SiteImage } from '../../data/images';
import { responsive } from '../../lib/responsive';
import styles from './ConceptImage.module.css';

export interface ConceptImageProps {
  image: SiteImage;
  /** CSS aspect-ratio, e.g. "4 / 5". Defaults to the image's own ratio; "fill" sizes to the parent instead. */
  ratio?: string;
  /** Load immediately — use only for the largest above-the-fold image. */
  priority?: boolean;
  /** Focal point passed to object-position, e.g. "50% 30%". */
  focus?: string;
  className?: string;
}

/**
 * Responsive image with explicit dimensions (no layout shift) and lazy loading.
 * Concept art is marked with `concept: true` in src/data/images.ts so it
 * can be found and replaced before launch; it no longer shows an on-image label.
 */
export function ConceptImage({ image, ratio, priority, focus, className }: ConceptImageProps) {
  return (
    <figure
      className={[styles.figure, className].filter(Boolean).join(' ')}
      style={ratio === 'fill' ? undefined : { aspectRatio: ratio ?? `${image.width} / ${image.height}` }}
    >
      <img
        src={image.src}
        {...responsive(image, { lazy: !priority })}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={focus ? { objectPosition: focus } : undefined}
        className={styles.img}
      />
    </figure>
  );
}
