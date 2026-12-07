/**
 * An easel poster for the front of the salon, 22 × 28 in. Laid out after the
 * reference poster the client shared (a three-word stacked headline, the logo, one
 * picture and a code to scan), in Meraki's own words and brand. Nothing is
 * copied from that poster.
 *
 * Under the picture, as on that poster: a short rule, a row of four short
 * items and a full rule. Where the original listed event offers, this lists
 * what makes Meraki a good place to come to, in the words of the About page.
 * Then one quiet line saying what to scan for, the salons in small type, and
 * the QR code on its own. A phone graphic was tried here and dropped as too
 * busy.
 *
 * Each picture was painted for the poster's own 2:3 frame, with a team member
 * and a customer together filling it.
 *
 * Prices, times and salons are read from the menu. The three-word headlines are
 * draft copy for Meraki to approve. There is no offer, date or discount here:
 * an offer is a slot for Meraki to fill, never a default.
 */
import type { SiteImage } from '../../data/images';
import { painted } from '../../data/painted';
import { formatMinutes, formatPrice } from '../../lib/format';
import type { LocationSlug } from '../../v2/data/site';
import { locationsV2 } from '../../v2/data/site';
import { Accent } from '../../lib/Accent';
import { Artboard, type ArtboardProps } from '../components/Artboard';
import { BrandLogo, cx, Eyebrow, Photo, toneClass, type Tone } from '../components/brand';
import c from '../components/creative.module.css';
import { campaigns } from '../data/campaigns';
import { formats } from '../data/formats';
import { leadPrice, salon, service } from '../data/picks';
import { utmBookUrl, utmUrl } from '../data/utm';
import { QrCode } from './QrCode';
import type { QrLevel } from './qr';
import s from './print.module.css';

export interface EaselPosterProps {
  /** Small line above the headline: the kind of service. */
  eyebrow: string;
  /** Three short words, one per line. The last is set in the italic accent. */
  headline: [string, string, string];
  description: string;
  /** Optional price and time under the description, e.g. ["From $100", "50 min"]. Read from the menu. */
  chips?: string[];
  image: SiteImage;
  /** CSS object-position for the picture. */
  focus?: string;
  /** The small line above the values. Wrap the closing words in *asterisks*. */
  meaning?: string;
  /** Four values, each as two short lines. */
  values?: readonly (readonly [string, string])[];
  /** The full URL the code opens, with its UTM tags. */
  url: string;
  /** The one line beside the code, e.g. "Scan to book your facial". */
  scanTitle: string;
  /** Print one salon's details; leave empty for both. */
  location?: LocationSlug;
  level?: QrLevel;
  tone?: Tone;
  scale?: ArtboardProps['scale'];
  fitHeight?: boolean;
  guides?: boolean;
}

/** From the About page: what the word means. The same on every poster. */
export const merakiMeans = 'Meraki means soul, creativity *and love.*';

/** The first four value cards on the About page (src/v2/data/aboutContent.ts), each broken into two lines. */
export const merakiValues = [
  ['Clean tools,', 'every guest'],
  ['Prices', 'up front'],
  ['Time that', 'is yours'],
  ['Two salons,', 'one standard'],
] as const;

export function EaselPoster({ eyebrow, headline, description, chips, image, focus, meaning = merakiMeans, values = merakiValues, url, scanTitle, location, level = 'M', tone = 'white', ...frame }: EaselPosterProps) {
  const places = location ? [salon(location)] : locationsV2;
  return (
    <Artboard format={formats.printPoster} {...frame}>
      <div className={cx(c.creative, toneClass(tone), s.poster)}>
        <div className={s.top}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <BrandLogo className={s.posterLogo} />
        </div>

        <div className={s.posterMain}>
          <div className={s.posterCopy}>
            <p className={cx(c.headline, s.posterHead)}>
              {headline.map((word, i) => (
                <span key={word}>{i === headline.length - 1 ? <em>{word}</em> : word}</span>
              ))}
            </p>
            <div className={s.posterText}>
              <p className={cx(c.sub, s.posterLead)}>{description}</p>
              {chips && (
                <p className={cx(c.chips, s.posterChips)}>
                  {chips.map((chip, i) => (
                    <span key={chip} className={cx(c.chip, i === 0 && c.chipStrong)}>
                      {chip}
                    </span>
                  ))}
                </p>
              )}
            </div>
          </div>
          <Photo image={image} shape="xl" focus={focus} className={s.posterArt} />
        </div>

        {/* After the reference poster: a short rule, four short items, a full rule. */}
        <div className={s.posterValues}>
          <p className={s.valuesLabel}>
            <Accent text={meaning} />
          </p>
          <ul className={s.values}>
            {values.map(([first, second]) => (
              <li key={first}>
                <b>{first}</b>
                <span>{second}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* The scan row: one line, the salons, the code. Nothing else. */}
        <div className={s.scanRow}>
          <div className={s.scanCopy}>
            <p className={cx(c.headline, s.scanTitle)}>{scanTitle}</p>
            <ul className={s.posterPlaces}>
              {places.map((l) => (
                <li key={l.slug}>
                  <strong>{l.name}</strong>
                  <span>{l.street}</span>
                  <span>{l.phone}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.posterCode}>
            <QrCode value={url} level={level} className={s.qr} />
          </div>
        </div>
      </div>
    </Artboard>
  );
}

/* ── Three versions ────────────────────────────────────── */

const print = (campaign: string, content: string) => ({ source: 'print', medium: 'qr', campaign, content });

/** Price and time for a service poster, from the menu. */
const priceChips = (slug: string) => {
  const sv = service(slug);
  return [`From ${formatPrice(leadPrice(sv).price)}`, ...(sv.minutes ? [formatMinutes(sv.minutes)] : [])];
};

const facial = service('signature-facial');
const manicure = service('signature-manicure');

/** The poster's props for each version. Headlines are draft copy. */
export const easelPosters = {
  facial: {
    eyebrow: facial.name,
    headline: ['Cleanse.', 'Mask.', 'Glow.'],
    description: facial.description ?? '',
    image: painted('posters/facial-duo'),
    chips: priceChips('signature-facial'),
    scanTitle: 'Scan to book your facial',
    url: utmBookUrl({ location: 'lynnfield', service: 'facials' }, print('in-salon', 'easel-poster-facial')),
    location: 'lynnfield',
    tone: 'white',
  },
  manicure: {
    eyebrow: manicure.name,
    headline: ['Shape.', 'Polish.', 'Unwind.'],
    description: manicure.description ?? '',
    image: painted('posters/manicure-duo'),
    chips: priceChips('signature-manicure'),
    scanTitle: 'Scan to book your manicure',
    url: utmBookUrl({ service: 'nails-and-pedicures' }, print('in-salon', 'easel-poster-manicure')),
    tone: 'blush',
  },
  giftCards: {
    eyebrow: 'Gift cards',
    headline: ['Choose.', 'Send.', 'Delight.'],
    description: campaigns.giftCards.keyMessage,
    image: painted('posters/gift-duo'),
    scanTitle: 'Scan to send a gift card',
    url: utmUrl('/gift-cards/', print(campaigns.giftCards.utmCampaign, 'easel-poster')),
    tone: 'deep',
  },
} satisfies Record<string, EaselPosterProps>;

export type EaselPosterKey = keyof typeof easelPosters;
