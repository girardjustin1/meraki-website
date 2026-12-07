/**
 * Building blocks for Storybook's written pages: Start Here, the "About this
 * prototype" pages, Reviews, Research and the Archive.
 *
 * One vocabulary for all of them, so every page reads the same way: a header
 * that says what the page is, cards that lead somewhere, callouts, status
 * tags, do and don't pairs and tables. Styled from src/styles/tokens.css in
 * the Nov 15 language: flat fills, 25px corners, pills, no shadows.
 *
 * Every root carries `sb-unstyled`, which tells Storybook's docs stylesheet to
 * leave the contents alone.
 */
import type { MouseEvent, ReactNode } from 'react';
import { addons } from 'storybook/preview-api';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import type { SiteImage } from '../../data/images';
import './doc.global.css';
import s from './doc.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/* ------------------------------------------------------------------ Links --- */

const inStorybook = (href: string) => href.startsWith('./?path=') || href.startsWith('?path=');

/**
 * Storybook pages are swapped in place through the manager (no reload). The
 * plain `href` stays as the fallback for new-tab clicks and for no JavaScript.
 */
const navigate = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  try {
    addons.getChannel().emit('navigateUrl', href.replace(/^\.\//, ''));
    event.preventDefault();
  } catch {
    // No channel (page opened outside Storybook's frame): let the link work normally.
  }
};

const linkProps = (href: string) =>
  inStorybook(href)
    ? { href, target: '_top', onClick: navigate(href) }
    : href.startsWith('#')
      ? // Storybook's preview sets <base target="_parent">, which would send an in-page jump to the outer window.
        { href, target: '_self' }
      : { href, target: '_blank', rel: 'noreferrer' };

/** The arrow says where a link goes: → stays in Storybook, ↗ opens the site or another site in a new tab. */
const Arrow = ({ href }: { href: string }) => (
  <span aria-hidden="true" className={s.arrow}>
    {inStorybook(href) || href.startsWith('#') ? '→' : '↗'}
  </span>
);

const newTab = (href: string) => !inStorybook(href) && !href.startsWith('#') && <span className={s.srOnly}> (opens in a new tab)</span>;

type CtaKind = 'primary' | 'secondary' | 'link';

/**
 * The one call to action. Three weights:
 *   primary    the main thing to do in a section (at most one): filled deep-teal pill
 *   secondary  an alternative of equal standing: outlined pill
 *   link       everything else: bold deep-teal text
 * Never cobalt: on the site that color means "book", and nothing here books.
 */
export function Cta({ href, kind = 'link', children }: { href: string; kind?: CtaKind; children: ReactNode }) {
  return (
    <a {...linkProps(href)} className={cx('sb-unstyled', s.cta, s[kind])}>
      {children}
      {newTab(href)}
      <Arrow href={href} />
    </a>
  );
}

export const CtaRow = ({ children }: { children: ReactNode }) => <div className={cx('sb-unstyled', s.ctaRow)}>{children}</div>;

/* ----------------------------------------------------------------- Basics --- */

/** Wraps a whole docs page: sets the measure and the prose size. */
export const Page = ({ children }: { children: ReactNode }) => <div className={cx('meraki-doc', s.page)}>{children}</div>;

export const Eyebrow = ({ children }: { children: ReactNode }) => <div className={s.eyebrow}>{children}</div>;

/** A div, not a p: MDX wraps multi-line children in its own paragraph. */
export const Lead = ({ children }: { children: ReactNode }) => <div className={cx('sb-unstyled', s.lead)}>{children}</div>;

export const Chip = ({ children, tone = 'plain' }: { children: ReactNode; tone?: 'plain' | 'mint' | 'deep' }) => (
  <span className={cx('sb-unstyled', s.chip, s[`chip_${tone}`])}>{children}</span>
);

export type Status = 'done' | 'now' | 'next' | 'open' | 'client' | 'draft' | 'hold';

const STATUS_LABEL: Record<Status, string> = {
  done: 'Done',
  now: 'In progress',
  next: 'Next',
  open: 'Open',
  client: 'Needs Meraki',
  draft: 'Draft',
  hold: 'On hold',
};

/** Where something stands. Always a word, never color alone. */
export const StatusTag = ({ status, children }: { status: Status; children?: ReactNode }) => (
  <span className={cx('sb-unstyled', s.status, s[`status_${status}`])}>{children ?? STATUS_LABEL[status]}</span>
);

/* ---------------------------------------------------------------- Headers --- */

interface HeaderProps {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  chips?: ReactNode[];
  actions?: ReactNode;
}

/** The compact opening of every page: what the page is, a few facts, where to go. */
export function PageHeader({ eyebrow, title, lead, chips = [], actions }: HeaderProps) {
  return (
    <header className={cx('sb-unstyled', s.header)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className={s.headerTitle}>{title}</h1>
      <div className={s.headerLead}>{lead}</div>
      {chips.length > 0 && (
        <div className={s.chipRow}>
          {chips.map((c, i) => (
            <Chip key={i}>{c}</Chip>
          ))}
        </div>
      )}
      {actions && <div className={s.headerActions}>{actions}</div>}
    </header>
  );
}

/** The front door (Start Here › Overview only): the header, larger, beside two capsule portraits. */
export function Hero({ eyebrow, title, lead, chips = [], actions, images, caption }: HeaderProps & { images: [SiteImage, SiteImage]; caption?: string }) {
  return (
    <header className={cx('sb-unstyled', s.hero)}>
      <div className={s.heroBody}>
        <div className={s.heroText}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className={s.heroTitle}>{title}</h1>
          <div className={s.headerLead}>{lead}</div>
          {chips.length > 0 && (
            <div className={s.chipRow}>
              {chips.map((c, i) => (
                <Chip key={i}>{c}</Chip>
              ))}
            </div>
          )}
          {actions && <div className={s.headerActions}>{actions}</div>}
        </div>
        <div className={s.heroArt}>
          {images.map((image, i) => (
            <img key={image.src} className={cx(s.capsule, i === 1 && s.capsuleLow)} src={image.src} alt={image.alt} width={image.width} height={image.height} />
          ))}
        </div>
      </div>
      {caption && <p className={s.heroCaption}>{caption}</p>}
    </header>
  );
}

/* ------------------------------------------------------------------ Cards --- */

export const CardGrid = ({ children, min = 260 }: { children: ReactNode; min?: number }) => (
  <div className={cx('sb-unstyled', s.grid)} style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))` }}>
    {children}
  </div>
);

export interface CardProps {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  /** What a reviewer should pay attention to: shown as a "Look at:" line. */
  look?: ReactNode;
  /** Where the card leads, with the label for the link. */
  href?: string;
  cta?: string;
  /** Further links after the main one. */
  links?: [label: string, href: string][];
  tone?: 'soft' | 'mint' | 'deep' | 'outline';
  status?: Status;
  statusLabel?: string;
  /** A photo on top, in the 25px card mask. */
  image?: SiteImage;
  imageRatio?: string;
  imageFocus?: string;
}

/** A card: a small label, a title, a sentence or two, and where to go next. */
export function Card({ eyebrow, title, children, look, href, cta, links = [], tone = 'soft', status, statusLabel, image, imageRatio = '16 / 10', imageFocus }: CardProps) {
  return (
    <article className={cx(s.card, s[`card_${tone}`])}>
      {image && (
        <img className={s.cardImage} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" style={{ aspectRatio: imageRatio, objectPosition: imageFocus }} />
      )}
      {(eyebrow || status) && (
        <div className={s.cardTop}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {status && <StatusTag status={status}>{statusLabel}</StatusTag>}
        </div>
      )}
      <h3 className={s.cardTitle}>{title}</h3>
      {children && <div className={s.cardBody}>{children}</div>}
      {look && (
        <p className={s.cardLook}>
          <b>Look at:</b> {look}
        </p>
      )}
      {(href || links.length > 0) && (
        <div className={s.cardLinks}>
          {href && <Cta href={href}>{cta ?? 'Open'}</Cta>}
          {links.map(([label, to]) => (
            <Cta key={label} href={to}>
              {label}
            </Cta>
          ))}
        </div>
      )}
    </article>
  );
}

/* --------------------------------------------------------------- Callouts --- */

/**
 * A note set apart from the text.
 *   note    context worth knowing
 *   client  something Meraki has to decide or send
 *   caution a limit or a risk
 */
export function Callout({ tone = 'note', title, children }: { tone?: 'note' | 'client' | 'caution'; title?: string; children: ReactNode }) {
  const label = { note: 'Note', client: 'For Meraki', caution: 'Careful' }[tone];
  return (
    <aside className={cx('sb-unstyled', s.callout, s[`callout_${tone}`])}>
      <div className={s.calloutLabel}>{title ?? label}</div>
      <div className={s.calloutBody}>{children}</div>
    </aside>
  );
}

/** Detail that belongs on the record but not in the summary: closed until asked for. */
export const More = ({ title, children }: { title: string; children: ReactNode }) => (
  <details className={s.more}>
    <summary>{title}</summary>
    <div className={s.moreBody}>{children}</div>
  </details>
);

/* ------------------------------------------------------- Steps and rounds --- */

export interface StepItem {
  title: string;
  body: ReactNode;
  status?: Status;
  statusLabel?: string;
  who?: string;
}

/** A numbered strip: a process, or the steps of a review. */
export const Steps = ({ items }: { items: StepItem[] }) => (
  <ol className={cx('sb-unstyled', s.steps)}>
    {items.map((item, i) => (
      <li key={item.title} className={cx(s.step, item.status === 'now' && s.stepNow)}>
        <div className={s.stepTop}>
          <span className={s.stepNumber}>{i + 1}</span>
          {item.status && <StatusTag status={item.status}>{item.statusLabel}</StatusTag>}
        </div>
        <h3 className={s.stepTitle}>{item.title}</h3>
        <div className={s.stepBody}>{item.body}</div>
        {item.who && <div className={s.stepWho}>{item.who}</div>}
      </li>
    ))}
  </ol>
);

export interface Milestone {
  date: string;
  title: string;
  body: ReactNode;
  status: Status;
  statusLabel?: string;
  links?: [label: string, href: string][];
}

/** The rounds so far and what comes next, oldest first. */
export const Timeline = ({ items }: { items: Milestone[] }) => (
  <ol className={cx('sb-unstyled', s.timeline)}>
    {items.map((m) => (
      <li key={m.title} className={cx(s.milestone, s[`milestone_${m.status}`])}>
        <div className={s.milestoneDate}>{m.date}</div>
        <div className={s.milestoneMain}>
          <div className={s.milestoneHead}>
            <h3 className={s.milestoneTitle}>{m.title}</h3>
            <StatusTag status={m.status}>{m.statusLabel}</StatusTag>
          </div>
          <div className={s.milestoneBody}>{m.body}</div>
          {m.links && (
            <div className={s.cardLinks}>
              {m.links.map(([label, href]) => (
                <Cta key={label} href={href}>
                  {label}
                </Cta>
              ))}
            </div>
          )}
        </div>
      </li>
    ))}
  </ol>
);

/* ------------------------------------------------------------- Do / Don't --- */

/** One rule shown both ways. Each side gets a sample (text or anything live) and a reason. */
export function DoDont({ rule, doSample, doNote, dontSample, dontNote }: { rule?: string; doSample: ReactNode; doNote: ReactNode; dontSample: ReactNode; dontNote: ReactNode }) {
  return (
    <div className={cx('sb-unstyled', s.doDont)}>
      {rule && <h3 className={s.doDontRule}>{rule}</h3>}
      <div className={s.doDontPair}>
        <div className={cx(s.side, s.sideDo)}>
          <div className={s.sideLabel}>
            <span aria-hidden="true">✓</span> Do
          </div>
          <div className={s.sideSample}>{doSample}</div>
          <div className={s.sideNote}>{doNote}</div>
        </div>
        <div className={cx(s.side, s.sideDont)}>
          <div className={s.sideLabel}>
            <span aria-hidden="true">✕</span> Don’t
          </div>
          <div className={s.sideSample}>{dontSample}</div>
          <div className={s.sideNote}>{dontNote}</div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Tables --- */

/**
 * Wrap a Markdown table (leave a blank line inside the tags) to give it the
 * docs table style and let it scroll sideways on a narrow screen.
 * `compact` tightens it for long reference tables. `plain` turns off the bold
 * first column, for tables whose first column is a sentence, not a label.
 */
export const DocTable = ({ children, compact, caption, plain }: { children: ReactNode; compact?: boolean; caption?: string; plain?: boolean }) => (
  <figure className={cx(s.tableWrap, compact && s.tableCompact, plain && s.tablePlain)}>
    {/* tabIndex lets keyboard users scroll a table that is wider than the page. */}
    <div className={s.tableScroll} tabIndex={0} role="group" aria-label={caption ?? 'Table'}>
      {children}
    </div>
    {caption && <figcaption className={s.tableCaption}>{caption}</figcaption>}
  </figure>
);

/* ---------------------------------------------------------- Style samples --- */

/** A color role: the swatch, its token, and the one job it has. */
export const Swatch = ({ token, name, role, hex }: { token: string; name: string; role: string; hex: string }) => (
  <div className={s.swatch}>
    <span className={s.swatchChip} style={{ background: `var(${token}, ${hex})` }} />
    <div>
      <div className={s.swatchName}>
        {name} <span className={s.swatchHex}>{hex}</span>
      </div>
      <div className={s.swatchRole}>{role}</div>
      <code className={s.swatchToken}>{token}</code>
    </div>
  </div>
);

export const SwatchGrid = ({ children }: { children: ReactNode }) => <div className={cx('sb-unstyled', s.swatchGrid)}>{children}</div>;

/** A framed live sample with a caption underneath. */
export const Sample = ({ children, caption, tone = 'white', center }: { children: ReactNode; caption?: ReactNode; tone?: 'white' | 'soft' | 'band'; center?: boolean }) => (
  <figure className={cx('sb-unstyled', s.sample)}>
    <div className={cx(s.sampleStage, s[`stage_${tone}`], center && s.stageCenter)}>{children}</div>
    {caption && <figcaption className={s.sampleCaption}>{caption}</figcaption>}
  </figure>
);

/** A numbered rule with its sample beside it (Style guide). */
export function Rule({ n, label, title, children, sample }: { n: number; label: string; title: string; children: ReactNode; sample?: ReactNode }) {
  return (
    <section className={cx('sb-unstyled', s.rule)}>
      <div className={s.ruleText}>
        <div className={s.ruleTop}>
          <span className={s.stepNumber}>{n}</span>
          <Eyebrow>{label}</Eyebrow>
        </div>
        <h3 className={s.ruleTitle}>{title}</h3>
        <div className={s.ruleBody}>{children}</div>
      </div>
      {sample && <div className={s.ruleSample}>{sample}</div>}
    </section>
  );
}

/** Bullet points with a bold lead-in each. */
export const Points = ({ items }: { items: [lead: string, rest: ReactNode][] }) => (
  <ul className={cx('sb-unstyled', s.points)}>
    {items.map(([lead, rest]) => (
      <li key={lead}>
        <b>{lead}</b> {rest}
      </li>
    ))}
  </ul>
);

/* ---------------------------------------------------------------- Imagery --- */

export type Mask = 'capsule' | 'circle' | 'card' | 'xl';

/** One image in the mask it should be shown in, with its file name and whether it is real. */
export function ImageTile({ image, mask = 'card', ratio, name }: { image: SiteImage; mask?: Mask; ratio?: string; name?: string }) {
  const fallback = mask === 'capsule' ? '2 / 3' : mask === 'circle' ? '1 / 1' : '4 / 3';
  const file = image.src.split('/').slice(-1)[0];
  return (
    <figure className={s.tile}>
      <img className={cx(s.tileImage, s[`mask_${mask}`])} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" style={{ aspectRatio: ratio ?? fallback }} />
      <figcaption className={s.tileCaption}>
        <span className={s.tileName}>{name ?? file}</span>
        <StatusTag status={image.concept ? 'draft' : 'done'}>{image.concept ? 'Generated' : 'Real photo'}</StatusTag>
        <span className={s.tileAlt}>{image.description ?? image.alt}</span>
      </figcaption>
    </figure>
  );
}

export const ImageGrid = ({ children, min = 180 }: { children: ReactNode; min?: number }) => (
  <div className={cx('sb-unstyled', s.imageGrid)} style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))` }}>
    {children}
  </div>
);

/* ------------------------------------------------------------------ Facts --- */

/** A row of headline numbers. Only for figures the data supports. */
export const Facts = ({ items }: { items: [value: ReactNode, label: string][] }) => (
  <dl className={cx('sb-unstyled', s.facts)}>
    {items.map(([value, label]) => (
      <div key={label} className={s.fact}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);
