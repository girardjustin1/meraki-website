import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { painted } from '../../../data/painted';
import { asset } from '../../../lib/asset';
import { Artboard } from '../../../marketing/components/Artboard';
import { formats } from '../../../marketing/data/formats';
import '../../../v2/v2.css';
import { program } from './rewards';
import s from './dec31.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/** Words on hold, or filled in by the booking system. Highlighted, so nobody takes them for final wording. */
export const Ph = ({ children }: { children: ReactNode }) => <mark className={s.ph}>{children}</mark>;

/** Highlights "$30 or more" wherever it appears: whether exactly $30 counts is still to be confirmed. */
export const Check = ({ text }: { text: string }) => {
  const [before, ...rest] = text.split('$30 or more');
  return rest.length ? (
    <>
      {before}
      <Ph>$30 or more</Ph>
      {rest.join('$30 or more')}
    </>
  ) : (
    text
  );
};

export const Board = ({
  title,
  lead,
  legend = 'are still to be confirmed.',
  noPrint,
  children,
}: {
  title: string;
  lead?: ReactNode;
  legend?: string | false;
  noPrint?: boolean;
  children: ReactNode;
}) => (
  <main className={cx('v2', s.page, noPrint && s.noPrint)}>
    <header className={s.head}>
      <h1>{title}</h1>
      {lead && <p>{lead}</p>}
      {legend && (
        <p className={s.legend}>
          <Ph>Highlighted words</Ph> {legend}
        </p>
      )}
    </header>
    {children}
  </main>
);

export const Section = ({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) => (
  <section className={s.section}>
    <h2>{title}</h2>
    {note && <p className={s.sectionNote}>{note}</p>}
    {children}
  </section>
);

export const Frames = ({ children, max }: { children: ReactNode; max?: string }) => (
  <div className={s.frames} style={max ? ({ '--max': max } as CSSProperties) : undefined}>
    {children}
  </div>
);

export const Frame = ({ name, note, mark = 'Draft', tone, children }: { name: string; note?: ReactNode; mark?: string; tone?: 'go' | 'wait'; children: ReactNode }) => (
  <figure className={s.frame}>
    <figcaption>
      <span className={cx(s.chip, tone && s[tone])}>{mark}</span>
      <strong>{name}</strong>
      {note && <span className={s.frameNote}>{note}</span>}
    </figcaption>
    {children}
  </figure>
);

/** Laid out at a fixed width and scaled to its column, but as tall as its words need. */
export function Fit({ width = 375, children }: { width?: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ scale: 1, height: 0 });
  useEffect(() => {
    const measure = () => {
      if (!box.current || !inner.current) return;
      const scale = Math.min(1, box.current.clientWidth / width);
      setSize({ scale, height: inner.current.offsetHeight * scale });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box.current!);
    observer.observe(inner.current!);
    return () => observer.disconnect();
  }, [width]);
  return (
    <div ref={box} className={s.fit} style={{ height: size.height || undefined }}>
      <div ref={inner} style={{ width, transform: `scale(${size.scale})` }}>
        {children}
      </div>
    </div>
  );
}

/** Puts a draft piece next to something on a real page, so the page's own code is untouched. */
export function Slot({ at, where = 'afterend', children }: { at: string; where?: InsertPosition; children: ReactNode }) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const el = document.createElement('div');
    document.querySelector(at)?.insertAdjacentElement(where, el);
    setSlot(el);
    return () => el.remove();
  }, [at, where]);
  return slot && createPortal(children, slot);
}

/** The bar at the foot of every page on a phone. */
const BOOK_BAR = 76;

/** Another story in a phone, moved to the draft piece. A picture: taps do nothing. */
export function Phone({
  id,
  title,
  find = '[data-draft-piece]',
  width = 375,
  height = 760,
  top,
}: {
  id: string;
  title: string;
  find?: string;
  width?: number;
  height?: number;
  top?: boolean;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (top) return;
    let tries = 0;
    // The page grows while its pictures arrive, so it is lined up again for a few seconds.
    const timer = setInterval(() => {
      const view = frame.current?.contentWindow;
      const el = frame.current?.contentDocument?.querySelector(find);
      if (view && el) {
        const box = el.getBoundingClientRect();
        view.scrollTo({ top: view.scrollY + box.top - Math.max(20, (view.innerHeight - BOOK_BAR - box.height) / 2), behavior: 'instant' });
      }
      if (++tries > 40) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, [find, top]);
  return (
    <div className={s.phone}>
      <Artboard width={width} height={height} label={false} fitHeight={false}>
        <iframe ref={frame} inert title={title} src={`./iframe.html?id=${id}&viewMode=story`} width={width} height={height} />
      </Artboard>
    </div>
  );
}

export const Art = ({ art, className }: { art: string; className?: string }) => {
  const image = painted(art);
  return <img src={image.src} alt="" width={image.width} height={image.height} className={className} />;
};

export const Avatar = () => (
  <span className={s.avatar}>
    <img src={asset('/brand/meraki-swan-teal.min.svg')} alt="" width={406} height={533} />
  </span>
);

/* ── The new pictures ──────────────────────────────────── */

/** The new pictures are drafts, like the wording. Each names a picture from the library to fall back to. */
const files = import.meta.glob<string>('./art/*.webp', { eager: true, query: '?url', import: 'default' });
const newArt = {
  nails: ['01-ten-nails-wide', 'posters/lines-blush'],
  bottles: ['02-bottles-post', 'keystone/objects'],
  storyTeal: ['03-story-teal', 'swan/story'],
  phone: ['04-phone-blank', 'people/gift-by-phone'],
  counter: ['05-counter-sign', 'scenes/front-desk'],
  friend: ['07-bring-a-friend', 'scenes/friends'],
  tryNew: ['08-try-something-new', 'elements/hand-mirror'],
  friendCut: ['07-bring-a-friend-cut', 'elements/swatch-row'],
  tryNewCut: ['08-try-something-new-cut', 'elements/hand-mirror'],
  rebook: ['09-rebook', 'elements/clock'],
  banner: ['10-email-banner', 'swan/evening'],
} satisfies Record<string, [string, string]>;
export type NewArt = keyof typeof newArt;

export const newArtSrc = (name: NewArt) => files[`./art/${newArt[name][0]}.webp`] ?? painted(newArt[name][1]).src;
export const NewPicture = ({ art, className }: { art: NewArt; className?: string }) => <img src={newArtSrc(art)} alt="" className={className} />;

/* ── Ten nails ─────────────────────────────────────────── */

export const NAIL =
  'M15 2C7.500 2 3.200 11 2.200 25 1.700 33 1.600 38 3.200 41.500 4.600 44.600 9 46 15 46s10.400-1.400 11.800-4.500c1.600-3.500 1.500-8.500 1-16.500C26.800 11 22.500 2 15 2Z';
/** The four polishes, each with its darker half, in the order of the picture. */
const light: [string, string][] = [
  ['#2f7e78', '#1f5f5b'],
  ['#7ed0cc', '#5bbdb9'],
  ['#ebe6e8', '#d5cfd2'],
  ['#fbcfca', '#f3b8b2'],
];
/** On a light page the white polish is a soft gray, so a part-filled nail still shows. */
const dark: [string, string][] = [['#4fb3ae', '#3a9a95'], light[1], ['#ffffff', '#ece9ea'], light[3]];

/**
 * Two hands, ten nails: each nail is 30 points, and the tenth has the bow. Shows any balance, and bonus points
 * part-fill a nail from the cuticle up.
 */
export function Nails({ points = program.goal, onDeep, row, className }: { points?: number; onDeep?: boolean; row?: boolean; className?: string }) {
  const id = useId();
  const polish = onDeep ? dark : light;
  return (
    <span className={cx(s.nails, row && s.nailsRow, onDeep && s.nailsDeep, className)} role="img" aria-label={`${points} of ${program.goal} points`}>
      {Array.from({ length: 10 }, (_, i) => {
        const fill = Math.min(1, Math.max(0, points / program.perVisit - i));
        const [base, shade] = polish[(i % 5) % 4];
        return (
          <svg key={i} viewBox="0 0 30 48" aria-hidden="true">
            <clipPath id={`${id}-${i}`}>
              <rect x="0" y={46 - 44 * fill} width="30" height="48" />
            </clipPath>
            <path d={NAIL} className={s.nailEmpty} />
            <g clipPath={`url(#${id}-${i})`}>
              <path d={NAIL} fill={base} />
              <path d={NAIL} fill={shade} style={{ clipPath: 'inset(0 0 0 50%)' }} />
            </g>
            <path d={NAIL} className={s.nailLine} />
            {i === 9 && (
              <g className={s.bow}>
                <path d="M15 37C9 29 1 29 0 33c-1 5 1 9 4 9 4 0 8-2 11-5ZM15 37c6-8 14-8 15-4 1 5-1 9-4 9-4 0-8-2-11-5Z" />
                <path d="m14 38-7 9 4-1 1 3 4-10ZM16 38l7 9-4-1-1 3-4-10Z" />
                <circle cx="15" cy="37.500" r="3" />
              </g>
            )}
          </svg>
        );
      })}
    </span>
  );
}

/* ── A flat piece set into a picture ───────────────────── */

type Point = [number, number];

/** Maps a w × h box onto four corners (top left, top right, bottom right, bottom left), as a CSS matrix3d. */
function onto(w: number, h: number, [a, b, c, d]: [Point, Point, Point, Point]) {
  const dx1 = b[0] - c[0];
  const dx2 = d[0] - c[0];
  const sx = a[0] - b[0] + c[0] - d[0];
  const dy1 = b[1] - c[1];
  const dy2 = d[1] - c[1];
  const sy = a[1] - b[1] + c[1] - d[1];
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / den;
  const k = (dx1 * sy - sx * dy1) / den;
  const col = (x: number, y: number, z: number) => [x, y, 0, z];
  return `matrix3d(${[
    ...col((b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, g / w),
    ...col((d[0] - a[0] + k * d[0]) / h, (d[1] - a[1] + k * d[1]) / h, k / h),
    0,
    0,
    1,
    0,
    a[0],
    a[1],
    0,
    1,
  ].join(',')})`;
}

/** `corners` are shares of the picture's width and height. */
export function InPicture({
  art,
  width,
  height,
  corners,
  box,
  children,
}: {
  art: NewArt;
  width: number;
  height: number;
  corners: [Point, Point, Point, Point];
  box: [number, number];
  children: ReactNode;
}) {
  const at = corners.map(([x, y]) => [x * width, y * height]) as [Point, Point, Point, Point];
  return (
    <div className={s.inPicture} style={{ width, height }}>
      <NewPicture art={art} />
      <div style={{ width: box[0], height: box[1], transform: onto(box[0], box[1], at) }}>{children}</div>
    </div>
  );
}

/* ── Boards ────────────────────────────────────────────── */

/** A print piece or a picture for social media, at its real size and scaled to its column. */
export const Sized = ({ width, height, children }: { width: number; height: number; children: ReactNode }) => (
  <Artboard width={width} height={height} label={false} fitHeight={false}>
    {children}
  </Artboard>
);
export const Portrait = ({ children }: { children: ReactNode }) => (
  <Artboard format={formats.feedPortrait} label={false} fitHeight={false}>
    {children}
  </Artboard>
);
export const StoryBoard = ({ children }: { children: ReactNode }) => (
  <Artboard format={formats.story} label={false} fitHeight={false}>
    {children}
  </Artboard>
);
