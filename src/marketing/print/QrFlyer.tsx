/**
 * Print pieces with a QR code: a US Letter flyer and a 4 × 6 in table card.
 * The code carries a UTM-tagged URL, so scans show up in analytics as
 * print / qr. The short URL is printed beside it for anyone who would rather type.
 *
 * Boards are drawn at 96 dpi. Print to PDF from the browser at 100% and the
 * type and the code stay vector. The flyer can carry one photograph; the table
 * card is too small to give one room beside the code.
 */
import type { SiteImage } from '../../data/images';
import { Accent } from '../../lib/Accent';
import { locationsV2, type LocationSlug } from '../../v2/data/site';
import { Artboard, type ArtboardProps } from '../components/Artboard';
import { BrandLogo, cx, Eyebrow, Photo, toneClass, type Tone } from '../components/brand';
import c from '../components/creative.module.css';
import { formats } from '../data/formats';
import { addressLine, hoursRows, salon, whereLine } from '../data/picks';
import { displayUrl, utmUrl } from '../data/utm';
import { QrCode } from './QrCode';
import type { QrLevel } from './qr';
import s from './print.module.css';

/** The default destination: the booking page, tagged as an in-salon print scan. */
export const defaultQrUrl = utmUrl('/book/', { source: 'print', medium: 'qr', campaign: 'in-salon' });

export interface QrFlyerProps {
  format?: 'letter' | 'tableCard';
  /** Wrap the closing words in *asterisks* for the italic accent. */
  headline?: string;
  subline?: string;
  /** Full URL for the QR code, with its UTM tags. */
  url?: string;
  /** Words beside the code. */
  caption?: string;
  /** Three short steps, shown on the flyer when it has no photo. */
  steps?: string[];
  /** Flyer only: a photo beside the code. Spaces and still lifes, not portraits. */
  image?: SiteImage;
  focus?: string;
  /** Print one salon's details; leave empty for both. */
  location?: LocationSlug;
  level?: QrLevel;
  tone?: Tone;
  scale?: ArtboardProps['scale'];
  fitHeight?: boolean;
  guides?: boolean;
}

export function QrFlyer({
  format = 'letter',
  headline = 'Book your next visit *from your phone*',
  subline = 'Choose a salon, a service and a time. Every service lists its price and time before you book.',
  url = defaultQrUrl,
  caption = 'Scan to book',
  steps = ['Open your phone’s camera', 'Point it at the code', 'Tap the link and choose a time'],
  image,
  focus,
  location,
  level = 'M',
  tone = 'white',
  ...frame
}: QrFlyerProps) {
  const places = location ? [salon(location)] : locationsV2;
  const code = (
    <div className={s.code}>
      <QrCode value={url} level={level} className={s.qr} />
    </div>
  );

  if (format === 'tableCard') {
    return (
      <Artboard format={formats.printTableCard} {...frame}>
        <div className={cx(c.creative, toneClass(tone), s.card)}>
          <BrandLogo />
          <p className={c.headline}>
            <Accent text={headline} />
          </p>
          {code}
          <div className={s.caption}>
            <p className={s.scan}>{caption}</p>
            <p className={s.url}>{displayUrl(url)}</p>
          </div>
          <p className={cx(c.where, s.cardFoot)}>
            {places.map((l) => (
              <span key={l.slug}>
                {l.name} {l.phone}
              </span>
            ))}
          </p>
        </div>
      </Artboard>
    );
  }

  return (
    <Artboard format={formats.printLetter} {...frame}>
      <div className={cx(c.creative, toneClass(tone), s.flyer)}>
        <div className={s.top}>
          <BrandLogo />
          <Eyebrow>{whereLine(location)}</Eyebrow>
        </div>
        <div className={s.intro}>
          <p className={c.headline}>
            <Accent text={headline} />
          </p>
          <p className={c.sub}>{subline}</p>
        </div>
        {image ? (
          <div className={s.duo}>
            <Photo image={image} shape="xl" focus={focus} />
            <div className={s.scanPanel}>
              {code}
              <p className={s.scan}>{caption}</p>
              <p className={s.url}>Or visit {displayUrl(url)}</p>
            </div>
          </div>
        ) : (
          <div className={s.panel}>
            {code}
            <div className={s.how}>
              <p className={s.scan}>{caption}</p>
              <ol className={s.steps}>
                {steps.map((step, i) => (
                  <li key={step}>
                    <span className={s.stepNumber}>{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className={s.url}>Or visit {displayUrl(url)}</p>
            </div>
          </div>
        )}
        <ul className={s.places}>
          {places.map((l) => (
            <li key={l.slug}>
              <strong>Meraki Spa {l.name}</strong>
              <span>{addressLine(l)}</span>
              <span>{l.phone}</span>
              <span className={s.hours}>
                {hoursRows(l).map((h) => (
                  <span key={h.days}>
                    {h.days}: {h.hours}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Artboard>
  );
}
