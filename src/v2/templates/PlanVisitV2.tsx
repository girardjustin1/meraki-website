import { journalVisible } from '../../config/launch.mjs';
import type { ReactNode } from 'react';
import type { SiteImage } from '../../data/images';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { HeroV2, ReviewCarousel } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, Chevron, Crumbs, MaskedImage, Pill, SectionIntro, type Crumb } from '../components/ui';
import { portraits } from '../data/images';
import { mixedReviews } from '../data/reviews';
import { locationsV2 } from '../data/site';
import c from './company.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/*
 * Pieces shared by the About, team and practical pages. They live here because
 * "Plan your visit" is the hub those pages hang from.
 */

const iconPaths = {
  shield: 'M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4',
  price: 'M12 3v18M16 7.5c-.8-1-2.2-1.5-4-1.5-2.2 0-4 1.1-4 3s1.8 2.6 4 3 4 1.1 4 3-1.8 3-4 3c-1.8 0-3.2-.5-4-1.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2',
  pin: 'M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  calendar: 'M7 3v4M17 3v4M4 10h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 10 2 2 4-4',
  gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6.5-3-5 0M12 7c2-4 6.5-3 5 0',
  question: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.5-11.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01',
  policy: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
  journal: 'M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Zm0 13a3 3 0 0 1 3-3h10M9 8h5',
  checklist: 'M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2',
  menu: 'M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20Z',
  home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c.6-3.5 3.4-5.5 7-5.5s6.4 2 7 5.5',
} as const;

export type IconName = keyof typeof iconPaths;

export const LineIcon = ({ name }: { name: IconName }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={iconPaths[name]} />
  </svg>
);

/** Aqua circle with a line icon, as on the home page feature cards. */
export const IconCircle = ({ name }: { name: IconName }) => (
  <span className={c.icon}>
    <LineIcon name={name} />
  </span>
);

/** The plan-your-visit hero's pictures. The page preloads the right one (`heroPreload`). */
export const planVisitHero = { left: portraits.lashes, right: portraits.brows, strip: [portraits.glow, portraits.silver] };

export interface PageHeadProps {
  crumbs?: Crumb[];
  /** Wrap words in *asterisks* for the italic accent. */
  title: string;
  lead: ReactNode;
  actions?: ReactNode;
  /** Puts the copy on the left and a photo on the right. */
  image?: SiteImage;
  ratio?: string;
  /** Jump links or a note under the buttons. */
  children?: ReactNode;
}

/** Breadcrumbs over a mint panel holding the page's <h1>. For pages without portraits. */
export function PageHead({ crumbs, title, lead, actions, image, ratio = '3 / 2', children }: PageHeadProps) {
  return (
    <div className={`container ${c.top}`}>
      {crumbs && <Crumbs items={crumbs} />}
      <header className={cx(c.panel, image && c.panelSplit)}>
        <div className={c.panelCopy}>
          <h1>
            <Accent text={title} />
          </h1>
          <p className={c.panelLead}>{lead}</p>
          {actions && <div className={c.panelActions}>{actions}</div>}
          {children}
        </div>
        {image && <MaskedImage image={image} shape="card" ratio={ratio} priority className={c.panelMedia} />}
      </header>
    </div>
  );
}

/** Row of anchor chips that jump to sections of the same page. No JavaScript. */
export function ChipNav({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  return (
    <nav aria-label={label}>
      <ul className={c.chipNav}>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export interface HubCard {
  title: string;
  /** One sentence. */
  body: string;
  href: string;
  icon: IconName;
}

/** Icon, heading, one sentence, "More": Tend's patient-information cards. */
export function HubCards({ cards, headingLevel = 'h3', columns = 3 }: { cards: HubCard[]; headingLevel?: 'h2' | 'h3'; columns?: 2 | 3 | 4 }) {
  const H = headingLevel;
  return (
    <ul className={cx(c.hubCards, columns === 2 && c.hubCardsTwo, columns === 4 && c.hubCardsFour)}>
      {cards.map((card) => (
        <li key={card.href} className={c.hubCard}>
          <IconCircle name={card.icon} />
          <H>
            <a href={url(card.href)}>{card.title}</a>
          </H>
          <p>{card.body}</p>
          <span className={c.hubMore} aria-hidden="true">
            More <Chevron />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** One outlined "Call {salon}" pill per location. */
export function CallPills({ onDark }: { onDark?: boolean }) {
  return (
    <>
      {locationsV2.map((l) => (
        <Pill key={l.slug} href={l.tel} variant={onDark ? 'outlineLight' : 'outline'}>
          Call {l.name}
        </Pill>
      ))}
    </>
  );
}

/* ── Plan your visit ──────────────────────────────────── */

export const planVisitCrumbs: Crumb[] = [
  { label: 'Home', href: '/' },
  { label: 'Plan your visit', href: '/plan-your-visit/' },
];

const cards: HubCard[] = [
  {
    title: 'Before you book',
    body: 'How to choose a service, what the base price covers and what happens when you arrive.',
    href: '/before-you-book/',
    icon: 'checklist',
  },
  {
    title: 'Spa policies',
    body: 'Arrivals, lateness, cancellations, payment and gratuity, all on one page.',
    href: '/policies/',
    icon: 'policy',
  },
  {
    title: 'FAQs',
    body: 'Short answers about booking, your visit, payment and our two salons.',
    href: '/faqs/',
    icon: 'question',
  },
  {
    title: 'Gift cards',
    body: 'Good for any service at either salon, and you can send one online in minutes.',
    href: '/gift-cards/',
    icon: 'gift',
  },
  {
    title: 'Locations & hours',
    body: 'Addresses, phone numbers, hours and directions for Lynnfield and Newburyport.',
    href: '/locations/',
    icon: 'pin',
  },
  // The Journal is linked only once it is published (JOURNAL_LAUNCH in src/config/launch.mjs); until then, the menu.
  journalVisible
    ? {
        title: 'Journal',
        body: 'Guides to help you choose a service and look after the results at home.',
        href: '/journal/',
        icon: 'journal',
      }
    : {
        title: 'Services & prices',
        body: 'Every service with its base price and time, so you know before you book.',
        href: '/services/',
        icon: 'price',
      },
];

/** Card hub for everything a guest might want to know before a visit. */
export function PlanVisitV2() {
  return (
    <ShellV2 currentPath="/plan-your-visit/">
      <HeroV2
        above={<Crumbs items={planVisitCrumbs} />}
        title="Plan *your visit*"
        lead={
          <>
            A first visit is easier when you know what to expect. Here is everything in one place, so you can book with confidence and <strong>arrive ready to relax.</strong>
          </>
        }
        {...planVisitHero}
        actions={
          <>
            <BookButton />
            <CallPills />
          </>
        }
      />

      <section className={`container ${c.section}`} aria-labelledby="plan-cards">
        <SectionIntro id="plan-cards" title="Good to know *before you come*" lead="Six short reads. Start with the one that answers your question." />
        <HubCards cards={cards} />
      </section>

      <ReviewCarousel reviews={mixedReviews(8)} title="What guests *say*" />
    </ShellV2>
  );
}
