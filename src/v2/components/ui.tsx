/**
 * Small shared pieces for the Nov 15 version: pill buttons, text links, stars,
 * masked images, section intros and check chips. Everything is flat (no
 * shadows) and separated by fill color, as in the Tend audit.
 */
import { Fragment, type AnchorHTMLAttributes, type ReactNode } from 'react';
import type { SiteImage } from '../../data/images';
import { Accent } from '../../lib/Accent';
import { responsive } from '../../lib/responsive';
import { url } from '../../lib/asset';
import { useLaunchView } from '../../lib/launchView';
import { bookLink, type BookButtonSource, type BookTarget } from '../data/site';
import s from './ui.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

export { responsive };

export const Chevron = () => (
  <svg className={s.chevron} viewBox="0 0 8 12" width="8" height="12" aria-hidden="true">
    <path d="M1.5 1.5 6 6l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PinIcon = () => (
  <svg viewBox="0 0 16 20" width="14" height="18" aria-hidden="true">
    <path d="M8 0a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" fill="currentColor" />
  </svg>
);

export const PhoneIcon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
    <path
      d="M6.6 2.5 4 3.200c-.9.300-1.500 1.200-1.300 2.200 1 6 5.800 10.800 11.800 11.800 1 .200 1.900-.400 2.200-1.300l.700-2.600-4.200-2-1.500 1.800a8.200 8.200 0 0 1-4.800-4.800l1.800-1.500-2.100-4.300Z"
      fill="currentColor"
    />
  </svg>
);

type PillVariant = 'book' | 'solid' | 'outline' | 'light' | 'outlineLight';

export interface PillProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  variant?: PillVariant;
  size?: 'md' | 'sm';
  chevron?: boolean;
}

/**
 * Full-pill link button. `book` (cobalt) is reserved for booking.
 *
 * Pill, TextLink and Stars each end with a space (Dec 25, 2026). They sit side
 * by side in flex rows, which ignore it, so nothing moves; without it the page
 * text reads "Book nowSee the menu" to search engines.
 */
export function Pill({ href, variant = 'solid', size = 'md', chevron, className, children, ...rest }: PillProps) {
  return (
    <>
      <a href={url(href)} className={cx(s.pill, s[variant], size === 'sm' && s.sm, className)} {...rest}>
        {children}
        {chevron && <Chevron />}
      </a>{' '}
    </>
  );
}

export interface BookButtonProps extends BookTarget {
  label?: string;
  /** Which button this is, sent with book_click when it goes straight to Meevo (src/v2/data/site.ts, bookLink). */
  button?: BookButtonSource;
  size?: 'md' | 'sm';
  className?: string;
}

/**
 * The one booking button. The label never changes, so it is always recognisable.
 * Tied to one salon (a location), it goes straight to that salon's Meevo booking; otherwise to /book/.
 */
export function BookButton({ label = 'Book now', size, className, button, ...target }: BookButtonProps) {
  const link = bookLink(target, button);
  return (
    <Pill href={link.href} variant="book" size={size} className={className} {...link.attrs}>
      {label}
    </Pill>
  );
}

/**
 * A visible note for something Meraki still has to supply or confirm. Shown on
 * staging and in Storybook so reviewers see the gap; the production build
 * (SITE_ENV=production) renders nothing, so a placeholder can never go live.
 */
export function ClientTodo({ children, className }: { children: ReactNode; className?: string }) {
  if (useLaunchView()) return null;
  return (
    <p className={cx(s.clientTodo, className)} role="note">
      <strong>To confirm with Meraki:</strong> {children}
    </p>
  );
}

/** Uppercase tracked text link with a chevron. */
export function TextLink({ href, children, onDark, ...rest }: { href: string; children: ReactNode; onDark?: boolean } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return (
    <>
      <a href={url(href)} className={cx(s.textLink, onDark && s.onDark)} {...rest}>
        {children}
        <Chevron />
      </a>{' '}
    </>
  );
}

/** Five stars, filled to the nearest half. Decorative unless given a label. */
export function Stars({ rating = 5, label, tone = 'brand' }: { rating?: number; label?: string; tone?: 'brand' | 'deep' }) {
  const pct = `${Math.round((Math.min(5, Math.max(0, rating)) / 5) * 100)}%`;
  return (
    <>
      <span className={cx(s.stars, tone === 'deep' && s.starsDeep)} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
        <span className={s.starsFill} style={{ width: pct }}>
          ★★★★★
        </span>
        <span className={s.starsBase}>★★★★★</span>
      </span>{' '}
    </>
  );
}

export interface MaskedImageProps {
  image: SiteImage;
  /** capsule: both ends semicircular. circle. card: 25px. xl: 50px. */
  shape?: 'capsule' | 'circle' | 'card' | 'xl';
  ratio?: string;
  /** Loads at once and first: for the one picture a page opens with. Give it `sizes` too. */
  priority?: boolean;
  /** Loads at once, at the usual priority: for a picture on the first screen that is not the main one. Give it `sizes` too. */
  eager?: boolean;
  /** How wide the picture is drawn, as a `sizes` value (see `responsive`). */
  sizes?: string;
  focus?: string;
  className?: string;
}

/** Photo in one of the four masks. No image on this site has a square corner. */
export function MaskedImage({ image, shape = 'card', ratio, priority, eager, sizes, focus, className }: MaskedImageProps) {
  const now = priority || eager;
  const fallback = shape === 'capsule' ? '2 / 3' : shape === 'circle' ? '1 / 1' : `${image.width} / ${image.height}`;
  // A wide picture in a tall mask is scaled up to fill it, so it is drawn wider than the mask.
  const [boxW, boxH] = (ratio ?? fallback).split('/').map(Number);
  const cover = boxW > 0 && boxH > 0 ? Math.max(1, image.width / image.height / (boxW / boxH)) : 1;
  return (
    <figure className={cx(s.masked, s[shape], className)} style={{ aspectRatio: ratio ?? fallback }}>
      <img
        src={image.src}
        {...responsive(image, { sizes, lazy: !now, cover })}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={now ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={focus ? { objectPosition: focus } : undefined}
      />
    </figure>
  );
}

export interface SectionIntroProps {
  /** Wrap words in *asterisks* for the italic accent. */
  title: string;
  lead?: ReactNode;
  align?: 'center' | 'left';
  level?: 'h1' | 'h2';
  id?: string;
  onDark?: boolean;
  /** Controls or a button shown level with the heading (left-aligned intros only). */
  action?: ReactNode;
}

export function SectionIntro({ title, lead, align = 'center', level = 'h2', id, onDark, action }: SectionIntroProps) {
  const H = level;
  return (
    <header className={cx(s.intro, s[align], onDark && s.introDark, action ? s.introRow : undefined)}>
      <div className={s.introText}>
        <H id={id}>
          <Accent text={title} />
        </H>
        {/* A string lead is a paragraph; richer leads (a rating line) bring their own. */}
        {lead && (typeof lead === 'string' ? <p className={s.lead}>{lead}</p> : <div className={s.lead}>{lead}</div>)}
      </div>
      {action && <div className={s.introAction}>{action}</div>}
    </header>
  );
}

/** Soft pill with a filled check circle. Renders a link when given `href`. */
export function CheckChip({ children, href, onDark }: { children: ReactNode; href?: string; onDark?: boolean }) {
  const inner = (
    <>
      <span className={s.checkDot}>
        <CheckIcon />
      </span>
      <span>{children}</span>
    </>
  );
  return href ? (
    <a href={url(href)} className={cx(s.chip, s.chipLink, onDark && s.chipDark)}>
      {inner}
    </a>
  ) : (
    <span className={cx(s.chip, onDark && s.chipDark)}>{inner}</span>
  );
}

/** Plain check list, used on dark bands and in heroes. */
export function CheckList({ items, onDark }: { items: ReactNode[]; onDark?: boolean }) {
  return (
    <ul className={cx(s.checkList, onDark && s.checkListDark)}>
      {items.map((item, i) => (
        <li key={i}>
          <CheckIcon />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export interface Crumb {
  label: string;
  href: string;
}

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className={s.crumbs}>
      <ol>
        {items.map((c, i) => (
          <li key={c.href}>
            {i < items.length - 1 ? <a href={url(c.href)}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Small uppercase label. */
export const Label = ({ children }: { children: ReactNode }) => <span className={s.label}>{children}</span>;

/** Copy with [label](/path/) links, as written in the data files: family pages, and FAQ answers since Dec 8, 2026. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return link ? (
          <a key={i} href={url(link[2])}>
            {link[1]}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}
