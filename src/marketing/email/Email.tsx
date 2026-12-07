/**
 * Email building blocks, written the way email has to be: one 600 px column
 * of nested tables, inline styles only, web-safe fonts, real text over flat
 * color and nothing that needs CSS support a mail client may lack.
 *
 * These render in Storybook for preview, and the same markup can be copied
 * out as HTML (see the "Copy HTML" button in the stories). Before sending:
 *   - pass `imageBase` so image URLs are absolute,
 *   - replace {{merge_fields}} with your email platform's own syntax.
 *
 * Colors repeat src/styles/tokens.css as hex, because email cannot read
 * CSS variables. Keep the two in step.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { SiteImage } from '../../data/images';
import { asset } from '../../lib/asset';
import type { Review } from '../../v2/data/reviews';
import { locationsV2 } from '../../v2/data/site';
import { addressLine, firstName, type PriceRow } from '../data/picks';
import { SITE_ORIGIN } from '../data/utm';

export const emailColors = {
  aqua: '#65c5c3',
  mint: '#e7f7f7',
  soft: '#f4f8f8',
  deep: '#245b59',
  band: '#173f3d',
  ink: '#17262e',
  body: '#3d5158',
  quiet: '#536970',
  line: '#d0e0e4',
  cobalt: '#345cff',
  white: '#ffffff',
  onBand: '#e3efee',
} as const;

const k = emailColors;

/** Brand fonts do not travel by email, so these are the nearest safe stacks. */
export const emailFonts = {
  serif: "Georgia, 'Times New Roman', Times, serif",
  sans: "'Helvetica Neue', Helvetica, Arial, sans-serif",
} as const;

export const EMAIL_WIDTH = 600;
const PAD = 32;

const text: CSSProperties = { margin: 0, fontFamily: emailFonts.sans, fontSize: 16, lineHeight: '24px', color: k.body };
const heading: CSSProperties = { margin: 0, fontFamily: emailFonts.serif, fontWeight: 700, color: k.deep, letterSpacing: '-0.01em' };
const small: CSSProperties = { ...text, fontSize: 13, lineHeight: '20px', color: k.quiet };
const label: CSSProperties = { ...text, fontSize: 12, lineHeight: '18px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: k.quiet };

/** A layout table: no borders, no spacing, ignored by screen readers. */
function Table({ children, style, width = '100%' }: { children: ReactNode; style?: CSSProperties; width?: number | string }) {
  return (
    <table role="presentation" cellPadding={0} cellSpacing={0} border={0} width={width} style={{ borderCollapse: 'collapse', ...style }}>
      <tbody>{children}</tbody>
    </table>
  );
}

/** One full-width band of the email. */
function Row({ children, background = k.white, padding = `0 ${PAD}px`, align }: { children: ReactNode; background?: string; padding?: string; align?: 'left' | 'center' }) {
  return (
    <tr>
      <td align={align} style={{ padding, backgroundColor: background }}>
        {children}
      </td>
    </tr>
  );
}

export const Spacer = ({ height = 24, background = k.white }: { height?: number; background?: string }) => (
  <tr>
    <td height={height} style={{ height, fontSize: 0, lineHeight: 0, backgroundColor: background }}>
      &nbsp;
    </td>
  </tr>
);

/** Headline copy: words in *asterisks* become italic, as on the site. */
function Emphasis({ text: value }: { text: string }) {
  return (
    <>
      {value.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith('*') ? (
          <em key={i} style={{ fontFamily: emailFonts.serif, fontStyle: 'italic', fontWeight: 400, letterSpacing: 0 }}>
            {part.slice(1, -1)}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}

export interface EmailShellProps {
  /** The line mail clients show after the subject. Hidden in the body. */
  preheader?: string;
  children: ReactNode;
}

/** The outer wrapper: a soft page color with one white 600 px column. */
export function EmailShell({ preheader, children }: EmailShellProps) {
  return (
    <Table style={{ backgroundColor: k.soft }}>
      <tr>
        <td align="center" style={{ padding: '24px 12px' }}>
          {preheader && <div style={{ display: 'none', maxHeight: 0, overflow: 'hidden', opacity: 0, fontSize: 1, lineHeight: '1px', color: k.soft }}>{preheader}</div>}
          <Table width={EMAIL_WIDTH} style={{ width: '100%', maxWidth: EMAIL_WIDTH, backgroundColor: k.white }}>
            {children}
          </Table>
        </td>
      </tr>
    </Table>
  );
}

export interface EmailAssetProps {
  /** Prefix for image URLs. Leave empty in Storybook; use the live origin when sending. */
  imageBase?: string;
}

const src = (path: string, imageBase = '') => `${imageBase}${path}`;

export function EmailHeader({ imageBase, href = SITE_ORIGIN }: EmailAssetProps & { href?: string }) {
  return (
    <Row padding={`28px ${PAD}px 24px`} align="center">
      <a href={href} style={{ textDecoration: 'none' }}>
        {/* PNG, because most mail clients do not draw SVG. The 300 × 77 file shown at half size is sharp on 2x screens. */}
        <img src={src(asset('/brand/meraki-wordmark-teal.png'), imageBase)} alt="Meraki Spa" width={150} height={39} style={{ display: 'block', border: 0, width: 150, height: 'auto' }} />
      </a>
    </Row>
  );
}

export interface EmailButtonProps {
  href: string;
  children: ReactNode;
  /** `book` is cobalt and reserved for booking. `solid` is teal. `light` sits on the dark band. */
  kind?: 'book' | 'solid' | 'light';
}

/** A padded table cell, so the whole button is the link in every client. */
export function EmailButton({ href, children, kind = 'book' }: EmailButtonProps) {
  const fill = kind === 'book' ? k.cobalt : kind === 'solid' ? k.deep : k.white;
  const ink = kind === 'light' ? k.band : k.white;
  return (
    <Table width="auto" style={{ width: 'auto' }}>
      <tr>
        <td style={{ borderRadius: 999, backgroundColor: fill }}>
          <a
            href={href}
            style={{ display: 'inline-block', padding: '14px 30px', fontFamily: emailFonts.sans, fontSize: 14, lineHeight: '18px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', color: ink }}
          >
            {children}
          </a>
        </td>
      </tr>
    </Table>
  );
}

export interface EmailHeroProps extends EmailAssetProps {
  image?: SiteImage;
  kicker?: string;
  /** Wrap the closing words in *asterisks* for the italic accent. */
  headline: string;
  children?: ReactNode;
  action?: ReactNode;
}

export function EmailHero({ image, kicker, headline, children, action, imageBase }: EmailHeroProps) {
  const height = image ? Math.round((EMAIL_WIDTH * image.height) / image.width) : 0;
  return (
    <>
      {image && (
        <tr>
          <td style={{ padding: 0, backgroundColor: k.mint }}>
            <img src={src(image.src, imageBase)} alt={image.alt} width={EMAIL_WIDTH} height={height} style={{ display: 'block', width: '100%', maxWidth: EMAIL_WIDTH, height: 'auto', border: 0 }} />
          </td>
        </tr>
      )}
      <Row padding={`32px ${PAD}px 8px`}>
        {kicker && <p style={{ ...label, marginBottom: 10 }}>{kicker}</p>}
        <h1 style={{ ...heading, fontSize: 34, lineHeight: '40px' }}>
          <Emphasis text={headline} />
        </h1>
      </Row>
      {children && <Row padding={`8px ${PAD}px 0`}>{children}</Row>}
      {action && <Row padding={`24px ${PAD}px 0`}>{action}</Row>}
      <Spacer height={32} />
    </>
  );
}

/** A run of paragraphs. Pass strings or <EmailP> elements. */
export const EmailP = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => <p style={{ ...text, margin: '0 0 14px', ...style }}>{children}</p>;

export function EmailText({ title, children, action }: { title?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <>
      <Row padding={`0 ${PAD}px`}>
        {title && (
          <h2 style={{ ...heading, fontSize: 24, lineHeight: '30px', marginBottom: 12 }}>
            <Emphasis text={title} />
          </h2>
        )}
        {children}
      </Row>
      {action && <Row padding={`10px ${PAD}px 0`}>{action}</Row>}
      <Spacer height={32} />
    </>
  );
}

export const EmailDivider = () => (
  <>
    <Row>
      <div style={{ height: 1, fontSize: 0, lineHeight: 0, backgroundColor: k.line }}>&nbsp;</div>
    </Row>
    <Spacer height={32} />
  </>
);

export interface EmailPriceRowsProps {
  title: string;
  /** Real menu rows from data/picks.ts. */
  rows: PriceRow[];
  note?: string;
  action?: ReactNode;
}

/** Service names with their real prices and times, on a mint panel. */
export function EmailPriceRows({ title, rows, note, action }: EmailPriceRowsProps) {
  return (
    <>
      <Row>
        <Table style={{ backgroundColor: k.mint, borderRadius: 25 }}>
          <tr>
            <td style={{ padding: '26px 24px 10px' }}>
              <h2 style={{ ...heading, fontSize: 24, lineHeight: '30px' }}>
                <Emphasis text={title} />
              </h2>
            </td>
          </tr>
          {rows.map((row, i) => (
            <tr key={row.name}>
              <td style={{ padding: '0 24px' }}>
                <Table style={{ borderTop: i ? `1px solid ${k.line}` : undefined }}>
                  <tr>
                    <td style={{ padding: '14px 12px 14px 0', verticalAlign: 'top' }}>
                      <p style={{ ...text, fontWeight: 700, color: k.deep }}>{row.name}</p>
                      {row.detail && <p style={small}>{row.detail}</p>}
                    </td>
                    <td align="right" style={{ padding: '14px 0', verticalAlign: 'top', whiteSpace: 'nowrap' }}>
                      <p style={{ ...text, fontWeight: 700, color: k.deep }}>{row.price}</p>
                      {row.time && <p style={small}>{row.time}</p>}
                    </td>
                  </tr>
                </Table>
              </td>
            </tr>
          ))}
          <tr>
            <td style={{ padding: `${note ? 6 : 0}px 24px 24px` }}>
              {note && <p style={{ ...small, marginBottom: action ? 16 : 0 }}>{note}</p>}
              {action}
            </td>
          </tr>
        </Table>
      </Row>
      <Spacer height={32} />
    </>
  );
}

/** A real Google review in the deep-teal card, shown exactly as written. */
export function EmailReview({ review }: { review: Review }) {
  const place = locationsV2.find((l) => l.slug === review.location);
  return (
    <>
      <Row>
        <Table style={{ backgroundColor: k.deep, borderRadius: 25 }}>
          <tr>
            <td style={{ padding: '28px 26px' }}>
              <p role="img" aria-label={`${review.rating} out of 5 stars`} style={{ ...text, fontSize: 20, lineHeight: '24px', letterSpacing: '0.12em', color: k.aqua, marginBottom: 12 }}>
                {'★'.repeat(Math.round(review.rating))}
              </p>
              <p style={{ ...text, fontSize: 19, lineHeight: '28px', color: k.white, marginBottom: 16 }}>{review.text}</p>
              <p style={{ ...text, fontSize: 14, lineHeight: '20px', color: k.white }}>
                <strong>{firstName(review.author)}</strong>, Meraki Spa {place?.name} · Google review
              </p>
            </td>
          </tr>
        </Table>
      </Row>
      <Spacer height={32} />
    </>
  );
}

export interface EmailFooterProps {
  /** Tagged link for the footer's booking line. */
  bookHref: string;
  giftHref: string;
  /** Why the reader is on the list. Required by good practice and most platforms. */
  reason?: string;
}

/** Both salons with address, phone and hours, then the legal lines every send needs. */
export function EmailFooter({ bookHref, giftHref, reason = 'You are receiving this email because you are a Meraki Spa guest or signed up for our news.' }: EmailFooterProps) {
  const onBand: CSSProperties = { ...text, fontSize: 14, lineHeight: '22px', color: k.onBand };
  const link: CSSProperties = { color: k.white, textDecoration: 'underline' };
  return (
    <>
      <Spacer height={8} background={k.band} />
      {locationsV2.map((l) => (
        <Row key={l.slug} background={k.band} padding={`24px ${PAD}px 0`}>
          <p style={{ ...heading, fontSize: 20, lineHeight: '26px', color: k.white, marginBottom: 6 }}>Meraki Spa {l.name}</p>
          <p style={onBand}>
            {addressLine(l)}
            <br />
            <a href={l.tel} style={link}>
              {l.phone}
            </a>
          </p>
          <p style={{ ...onBand, marginTop: 6 }}>
            {(l.hours ?? []).map((h) => (
              <span key={h}>
                {h}
                <br />
              </span>
            ))}
          </p>
        </Row>
      ))}
      <Row background={k.band} padding={`24px ${PAD}px 0`}>
        <p style={onBand}>
          <a href={bookHref} style={link}>
            Book now
          </a>
          &nbsp;&nbsp;·&nbsp;&nbsp;
          <a href={giftHref} style={link}>
            Gift cards
          </a>
        </p>
      </Row>
      <Row background={k.band} padding={`20px ${PAD}px 32px`}>
        <p style={{ ...onBand, fontSize: 12, lineHeight: '18px' }}>
          {reason}{' '}
          <a href="{{unsubscribe_url}}" style={link}>
            Unsubscribe
          </a>{' '}
          or{' '}
          <a href="{{preferences_url}}" style={link}>
            update your preferences
          </a>
          .
          <br />
          Meraki Spa, {addressLine(locationsV2[0])}
        </p>
      </Row>
    </>
  );
}

/** A label and value table, e.g. the details of an appointment. */
export function EmailDetails({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <>
      <Row>
        <Table style={{ backgroundColor: k.mint, borderRadius: 25 }}>
          <tr>
            <td style={{ padding: '12px 24px' }}>
              <Table>
                {rows.map((row, i) => (
                  <tr key={row.label}>
                    <td width={110} style={{ padding: '12px 12px 12px 0', borderTop: i ? `1px solid ${k.line}` : undefined, verticalAlign: 'top' }}>
                      <p style={{ ...label, lineHeight: '24px' }}>{row.label}</p>
                    </td>
                    <td style={{ padding: '12px 0', borderTop: i ? `1px solid ${k.line}` : undefined, verticalAlign: 'top' }}>
                      <p style={{ ...text, fontWeight: 700, color: k.deep }}>{row.value}</p>
                    </td>
                  </tr>
                ))}
              </Table>
            </td>
          </tr>
        </Table>
      </Row>
      <Spacer height={32} />
    </>
  );
}

/** Buttons side by side. Keep labels short: two must fit a 320 px phone without stacking. */
export function EmailActions({ children }: { children: ReactNode[] }) {
  return (
    <Table width="auto" style={{ width: 'auto' }}>
      <tr>
        {children.map((child, i) => (
          <td key={i} style={{ paddingRight: i < children.length - 1 ? 10 : 0, paddingBottom: 8 }}>
            {child}
          </td>
        ))}
      </tr>
    </Table>
  );
}
