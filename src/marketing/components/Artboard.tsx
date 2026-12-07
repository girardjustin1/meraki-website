/**
 * A fixed-pixel frame for one creative. The board is always laid out at its
 * true export size and scaled with a transform to fit the Storybook canvas, so
 * what you see is the file you export. See Marketing/Overview for how to export.
 */
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import '../../v2/v2.css';
import { safeOf, shapeOf, sizeLabel, type Format, type SafeArea } from '../data/formats';
import s from './artboard.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

export interface ArtboardProps {
  /** A size from data/formats.ts. Gives the width, height, name and safe areas in one go. */
  format?: Format;
  width?: number;
  height?: number;
  name?: string;
  safe?: SafeArea;
  /** `fit` scales down to the space available; a number is a fixed scale; 1 is actual pixels. */
  scale?: 'fit' | number;
  /** With `fit`, also keep the whole board inside the browser window. */
  fitHeight?: boolean;
  /** Overlay the platform safe areas and the margin. Never part of an export. */
  guides?: boolean;
  /** Extra guide drawn over the board, e.g. a circular crop. Shown only with `guides`. */
  overlay?: ReactNode;
  /** Show the name, pixel size and scale above the board. */
  label?: boolean;
  /** Corner radius of the preview frame only, for round crops. */
  rounded?: boolean;
  children: ReactNode;
}

/** Type and spacing unit: about 1% of the board, weighted so wide and tall boards stay legible. */
export const unitOf = (width: number, height: number) => Math.min(Math.sqrt(width * height), width * 1.15) / 100;

export function Artboard({ format, width = format?.width ?? 1080, height = format?.height ?? 1080, name = format?.name, safe = format ? safeOf(format) : undefined, scale = 'fit', fitHeight = true, guides, overlay, label = true, rounded, children }: ArtboardProps) {
  const ref = useRef<HTMLElement>(null);
  const [fitted, setFitted] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (scale !== 'fit') return;
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const room = fitHeight ? Math.max(320, window.innerHeight - 112) : Infinity;
      setFitted(Math.min(1, el.clientWidth / width, room / height));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [scale, fitHeight, width, height]);

  const k = scale === 'fit' ? (fitted ?? Math.min(1, 560 / width)) : scale;
  const area = safe ?? { top: 0, right: 0, bottom: 0, left: 0 };
  const hasSafe = area.top + area.right + area.bottom + area.left > 0;
  const boardStyle = {
    width,
    height,
    transform: k === 1 ? undefined : `scale(${k})`,
    '--u': `${unitOf(width, height)}px`,
    '--safe-t': `${area.top}px`,
    '--safe-r': `${area.right}px`,
    '--safe-b': `${area.bottom}px`,
    '--safe-l': `${area.left}px`,
  } as CSSProperties;

  return (
    <figure ref={ref} className={s.artboard}>
      {label && (
        <figcaption className={s.label}>
          {name && <strong>{name}</strong>}
          <span>{sizeLabel({ width, height })}</span>
          <span>{k === 1 ? 'actual size' : `shown at ${Math.round(k * 100)}%`}</span>
        </figcaption>
      )}
      <div className={cx(s.frame, rounded && s.rounded)} style={{ width: width * k, height: height * k }}>
        <div className={`v2 ${s.board}`} data-artboard={format?.key ?? `${width}x${height}`} data-shape={shapeOf({ width, height })} style={boardStyle}>
          {children}
          {guides && (
            <div className={s.guides} aria-hidden="true">
              {!overlay && <div className={s.margin} />}
              {area.top > 0 && <div className={s.zone} style={{ top: 0, left: 0, right: 0, height: area.top }}><span>Platform bar: keep clear</span></div>}
              {area.bottom > 0 && <div className={s.zone} style={{ bottom: 0, left: 0, right: 0, height: area.bottom }}><span>Caption and buttons: keep clear</span></div>}
              {area.right > 0 && <div className={cx(s.zone, s.side)} style={{ top: area.top, bottom: area.bottom, right: 0, width: area.right }} />}
              {area.left > 0 && <div className={cx(s.zone, s.side)} style={{ top: area.top, bottom: area.bottom, left: 0, width: area.left }} />}
              {overlay}
            </div>
          )}
        </div>
      </div>
      {guides && !hasSafe && !overlay && <p className={s.hint}>Dashed line: the margin. This size has no platform safe area.</p>}
    </figure>
  );
}

/** Quiet backdrop for a story, so white boards read as boards. */
export function Canvas({ children, title, note }: { children: ReactNode; title?: string; note?: ReactNode }) {
  return (
    <div className={s.canvas}>
      {(title || note) && (
        <header className={s.canvasHead}>
          {title && <h1>{title}</h1>}
          {note && <p>{note}</p>}
        </header>
      )}
      {children}
    </div>
  );
}

/** Boards side by side, each scaled to its column. */
export function Sheet({ children, columns = 3 }: { children: ReactNode; columns?: number }) {
  return (
    <div className={s.sheet} style={{ '--cols': columns } as CSSProperties}>
      {children}
    </div>
  );
}
