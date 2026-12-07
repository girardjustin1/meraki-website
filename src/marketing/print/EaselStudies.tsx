/**
 * Three directions for making the easel poster feel more premium, more elegant
 * or more lively. Each is the Signature Manicure poster again, with the same
 * words, prices, values and QR code, so only the design differs:
 *
 *   editorial  the picture fills the top of the poster edge to edge and the
 *              headline sits on it; a deep teal base carries everything else
 *   gallery    a quiet sand ground, everything centered, the two people cut out
 *              in front of a soft disc, hairline rules, a lot of air
 *   lively     a color block, the picture in a tall arch, a very large
 *              headline with a brushed underline, a round price badge
 *
 * Two further versions keep the editorial layout and make it more playful: the
 * two people are cut out and stand in front of one big looping line on a flat
 * ground (`loop` on blush with an aqua line, `ribbon` on deep teal with a blush
 * ribbon and a blush base).
 *
 * Lively was the direction picked on Nov 16, 2026, so `LivelyPoster` now takes
 * any of the three easel posters (facial, manicure, gift cards) and is what the
 * Easel posters story shows.
 *
 * The first manicure picture had the team member leaning over the customer. It
 * was replaced by three new ones (`manicureArt`), each with the two people side
 * by side or facing each other, cut out so they sit on any ground.
 *
 * Studies for review, made on Nov 16, 2026. The pictures were generated with
 * Higgsfield for these compositions; every person is invented.
 */
import type { CSSProperties } from 'react';
import { painted } from '../../data/painted';
import { locationsV2 } from '../../v2/data/site';
import { Artboard, type ArtboardProps } from '../components/Artboard';
import { BrandLogo, cx, Eyebrow, toneClass, type Tone } from '../components/brand';
import c from '../components/creative.module.css';
import { formats } from '../data/formats';
import { easelPosters, merakiValues, type EaselPosterKey } from './EaselPoster';
import { QrCode } from './QrCode';
import s from './print.module.css';

export type StudyDirection = 'editorial' | 'gallery' | 'lively' | 'loop' | 'ribbon';

export const studyDirections: Record<StudyDirection, { label: string; aim: string }> = {
  editorial: { label: 'Editorial', aim: 'More premium: the picture is the poster.' },
  gallery: { label: 'Gallery', aim: 'More elegant: quiet, centered, a lot of air.' },
  lively: { label: 'Lively', aim: 'More lively: color, an arch, a big headline, a badge.' },
  loop: { label: 'Editorial · playful line, blush', aim: 'The editorial layout with the two people in front of one big aqua loop on blush.' },
  ribbon: { label: 'Editorial · playful line, teal', aim: 'The editorial layout on deep teal with a blush ribbon, and a blush base.' },
};

const poster = easelPosters.manicure;
const [first, second, third] = poster.headline;
const price = poster.chips ?? [];

const Places = () => (
  <ul className={s.posterPlaces}>
    {locationsV2.map((l) => (
      <li key={l.slug}>
        <strong>{l.name}</strong>
        <span>{l.street}</span>
        <span>{l.phone}</span>
      </li>
    ))}
  </ul>
);

const Code = ({ className, url = poster.url }: { className?: string; url?: string }) => (
  <div className={cx(s.posterCode, className)}>
    <QrCode value={url} className={s.qr} />
  </div>
);

/**
 * Three pictures of the manicure pair, cut out on a clear background. In each the
 * team member sits or stands beside the customer, never over her.
 */
export const manicureArt = {
  table: { key: 'posters/manicure-cutout-a', label: 'At the table, painting the last nail', fit: 'contain' },
  standing: { key: 'posters/manicure-cutout-b', label: 'Standing side by side, showing the finished nails', fit: 'cover' },
  choosing: { key: 'posters/manicure-cutout-c', label: 'Across the table, choosing a polish', fit: 'contain' },
} as const;

export type ManicureArt = keyof typeof manicureArt;

const ValuesRow = ({ className }: { className?: string }) => (
  <ul className={cx(s.values, className)}>
    {merakiValues.map(([a, b]) => (
      <li key={a}>
        <b>{a}</b>
        <span>{b}</span>
      </li>
    ))}
  </ul>
);

type Frame = Pick<ArtboardProps, 'scale' | 'fitHeight' | 'guides' | 'label'>;

/** How each version of the editorial layout is dressed. */
const editorialLooks: Record<'editorial' | 'loop' | 'ribbon', { name: string; base: Tone; ink: string; ground: string; lines?: string }> = {
  // The painted scene itself fills the top.
  editorial: { name: 'Editorial', base: 'deep', ink: 'var(--color-deep-700)', ground: '#ddf3f4' },
  // The two people, cut out, in front of a looping line. Grounds are sampled from the line pictures.
  loop: { name: 'Editorial · playful line, blush', base: 'deep', ink: 'var(--color-deep-700)', ground: '#f2cbc7', lines: 'posters/lines-blush' },
  ribbon: { name: 'Editorial · playful line, teal', base: 'blush', ink: 'var(--color-white)', ground: '#0a423f', lines: 'posters/lines-teal' },
};

/** The picture fills the top edge to edge; the headline sits in the open space beside the people. */
function Editorial({ look = 'editorial', art: pick = 'standing', ...frame }: { look?: keyof typeof editorialLooks; art?: ManicureArt } & Frame) {
  const { name, base, ink, ground, lines } = editorialLooks[look];
  const art = painted(manicureArt[pick].key);
  const backdrop = lines ? painted(lines) : undefined;
  const artStyle = {
    // The line picture is drawn a little larger than the frame and held to the top, so its loop clears
    // the headline and the line still runs off every edge of the poster.
    background: backdrop ? `${ground} url("${backdrop.src}") center top / 113% auto no-repeat` : ground,
    '--c-logo': ink,
    '--c-quiet': ink,
    '--ed-ink': ink,
  } as CSSProperties;
  return (
    <Artboard format={formats.printPoster} name={name} {...frame}>
      <div className={cx(c.creative, toneClass(base), s.study, s.editorial)}>
        <div className={cx(s.edArt, s.edCutout, pick !== 'standing' && s.edTable)} style={artStyle}>
          <img src={art.src} alt={art.alt} width={art.width} height={art.height} />
          <div className={s.edTop}>
            <BrandLogo className={s.posterLogo} />
            <Eyebrow>{poster.eyebrow}</Eyebrow>
            <p className={cx(c.headline, s.edHead)}>
              <span>{first}</span>
              <span>{second}</span>
              <span>
                <em>{third}</em>
              </span>
            </p>
          </div>
        </div>
        <div className={s.edBase}>
          <div className={s.edIntro}>
            <p className={s.edLead}>{poster.description}</p>
            <p className={s.edPrice}>{price.join('  ·  ')}</p>
          </div>
          <ValuesRow className={s.edValues} />
          <div className={s.scanRow}>
            <div className={s.scanCopy}>
              <p className={cx(c.headline, s.scanTitle)}>{poster.scanTitle}</p>
              <Places />
            </div>
            <Code />
          </div>
        </div>
      </div>
    </Artboard>
  );
}

/** Sand ground, everything centered, the two people cut out in front of a soft disc. */
function Gallery({ art: pick = 'standing', ...frame }: { art?: ManicureArt } & Frame) {
  const art = painted(manicureArt[pick].key);
  return (
    <Artboard format={formats.printPoster} name="Gallery" {...frame}>
      <div className={cx(c.creative, toneClass('white'), s.study, s.gallery)} style={{ '--c-bg': '#f3ece2', '--c-logo': 'var(--color-deep-700)' } as CSSProperties}>
        <div className={s.galTop}>
          <BrandLogo className={s.galLogo} />
          <Eyebrow>{poster.eyebrow}</Eyebrow>
        </div>
        <p className={cx(c.headline, s.galHead)}>
          {first} {second} <em>{third}</em>
        </p>
        <div className={s.galStage}>
          <span className={s.galDisc} />
          <img src={art.src} alt={art.alt} width={art.width} height={art.height} />
        </div>
        <div className={s.galText}>
          <p className={s.galLead}>{poster.description}</p>
          <p className={s.galPrice}>{price.join('  ·  ')}</p>
        </div>
        <ValuesRow className={s.galValues} />
        <div className={s.galScan}>
          <Code className={s.galCode} />
          <div className={s.scanCopy}>
            <p className={cx(c.headline, s.galScanTitle)}>{poster.scanTitle}</p>
            <Places />
          </div>
        </div>
      </div>
    </Artboard>
  );
}

/** How each Lively poster is colored: the block behind the headline, the arch's ground and the badge. */
const livelyLooks: Record<EaselPosterKey, { block: string; ground: string; badge: string }> = {
  facial: { block: '#f6d3ce', ground: '#fdf3ee', badge: '#a8dfda' },
  manicure: { block: '#a8dfda', ground: '#fdf3ee', badge: '#fbdedb' },
  giftCards: { block: '#cdebe6', ground: '#fdf3ee', badge: '#fbdedb' },
};

export interface LivelyPosterProps extends Frame {
  version?: EaselPosterKey;
  /** Which manicure picture to show. Only the manicure poster has a choice. */
  art?: ManicureArt;
}

/** A color block, the picture in a tall arch, a very large headline, a round price badge. */
export function LivelyPoster({ version = 'manicure', art: pick = 'standing', ...frame }: LivelyPosterProps) {
  const p = easelPosters[version];
  const look = livelyLooks[version];
  const cutout = version === 'manicure' ? manicureArt[pick] : undefined;
  const art = cutout ? painted(cutout.key) : p.image;
  const [one, two, three] = p.headline;
  const chips: string[] = 'chips' in p ? p.chips : [];
  const style = { '--c-logo': 'var(--color-deep-700)', '--liv-block': look.block, '--liv-ground': look.ground, '--liv-badge': look.badge } as CSSProperties;
  return (
    <Artboard format={formats.printPoster} name={`Lively · ${p.eyebrow}`} {...frame}>
      <div className={cx(c.creative, toneClass('white'), s.study, s.lively)} style={style}>
        <span className={s.livBlock} />
        <div className={s.livTop}>
          <BrandLogo className={s.posterLogo} />
          <Eyebrow>{p.eyebrow}</Eyebrow>
        </div>
        <div className={cx(s.livArch, cutout && s.livCutout, cutout?.fit === 'cover' && s.livFill)}>
          <img src={art.src} alt={art.alt} width={art.width} height={art.height} />
        </div>
        <p className={cx(c.headline, s.livHead)}>
          <span>{one}</span>
          <span>{two}</span>
          <span className={s.livLast}>
            <em>{three}</em>
            {/* A brushed underline, drawn here and not generated. */}
            <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 15c40-9 84-11 128-7 46 4 92 7 164-2" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
            </svg>
          </span>
        </p>
        {chips.length > 0 && (
          <p className={s.livBadge}>
            <span>From</span>
            <b>{chips[0]?.replace('From ', '')}</b>
            <span>{chips[1]}</span>
          </p>
        )}
        <div className={s.livSheet}>
          <p className={s.livLead}>{p.description}</p>
          <ul className={s.livPills}>
            {merakiValues.map(([a, b]) => (
              <li key={a}>
                {a} {b}
              </li>
            ))}
          </ul>
          <div className={s.scanRow}>
            <div className={s.scanCopy}>
              <p className={cx(c.headline, s.scanTitle)}>{p.scanTitle}</p>
              <Places />
            </div>
            <Code className={s.livCode} url={p.url} />
          </div>
        </div>
      </div>
    </Artboard>
  );
}

export function EaselStudy({ direction, art, ...frame }: { direction: StudyDirection; art?: ManicureArt } & Frame) {
  if (direction === 'gallery') return <Gallery art={art} {...frame} />;
  if (direction === 'lively') return <LivelyPoster version="manicure" art={art} {...frame} />;
  return <Editorial look={direction} art={art} {...frame} />;
}
