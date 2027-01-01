import { journalVisible } from '../../config/launch.mjs';
import { LOOK } from '../../data/look';
import { variantPath } from '../../data/imageVariants.mjs';
import { painted } from '../../data/painted';
import { useEffect, type CSSProperties, type ReactNode } from 'react';
import '../v2.css';
import { Logo } from '../../components/Logo/Logo';
import { servicesInFamily } from '../../data/services';
import { site } from '../../data/site';
import { Accent } from '../../lib/Accent';
import { asset, url } from '../../lib/asset';
import { bookLink, locationsV2, mainFamilies, navV2, valueProps, type LocationSlug } from '../data/site';
import { enhance } from '../enhance';
import { HandoffDialog } from './HandoffDialog';
import { MOBILE_BOOK_SLOT } from './mobileBar';
import { BookButton, Chevron, PhoneIcon, PinIcon } from './ui';
import s from './shell.module.css';

export interface ShellV2Props {
  currentPath?: string;
  /** On a location page the booking controls pre-select that salon. */
  location?: LocationSlug;
  /** Headline of the closing booking band. Pass `null` to leave the band out. */
  closing?: string | null;
  /** Replaces the Book now button in the closing band, e.g. "Buy a gift card". */
  closingAction?: ReactNode;
  /**
   * Replaces Book now and Call in the phone bar with the page's own action, e.g.
   * "Email your application" on a job post, where the post asks for no phone calls.
   */
  mobileAction?: { href: string; label: string };
  children: ReactNode;
}

/**
 * Value-prop ticker. The second copy is decorative and hidden from assistive tech.
 * Google may not quote the repeats (data-nosnippet, Dec 25, 2026): the static line
 * keeps the first "Two North Shore salons", the ticker's copy of it and the whole
 * second copy are left out of search snippets. Google reads the attribute only on
 * div, span and section, so the wrappers are those, with display: contents.
 * Phones show one static message and the Gift cards link instead, because a
 * scrolling line on a narrow screen cuts words in half (audit, Nov 24, 2026).
 * Reduced motion stops the scrolling at every width.
 */
function UtilityBar() {
  const items = (hidden?: boolean) => (
    <ul className={s.ticker} aria-hidden={hidden || undefined}>
      {valueProps.map((v, i) => (
        <li key={v}>{!hidden && i === 0 ? <span data-nosnippet="">{v}</span> : v}</li>
      ))}
    </ul>
  );
  return (
    <div className={s.utility}>
      <a className={s.utilityLink} href={url('/about/')}>
        Why Meraki?
      </a>
      <p className={s.utilityStatic}>{valueProps[0]}</p>
      <div className={s.marquee}>
        <div className={s.track}>
          {items()}
          <div data-nosnippet="" className={s.contents}>
            {items(true)}
          </div>
        </div>
      </div>
      <a className={`${s.utilityLink} ${s.utilityEnd}`} href={url('/gift-cards/')}>
        Gift cards
      </a>
    </div>
  );
}

/** Location chooser fused to the booking button. A plain GET form: no JavaScript. */
function BookForm({ location, id }: { location?: LocationSlug; id: string }) {
  return (
    <form className={s.bookForm} action={url('/book/')} method="get">
      <label className="visually-hidden" htmlFor={id}>
        Choose a location
      </label>
      <span className={s.pin}>
        <PinIcon />
      </span>
      <select id={id} name="location" defaultValue={location ?? ''} className={s.select}>
        <option value="">Choose a location</option>
        {locationsV2.map((l) => (
          <option key={l.slug} value={l.slug}>
            {l.name}
          </option>
        ))}
      </select>
      <button type="submit" className={s.bookSubmit}>
        Book now
      </button>
    </form>
  );
}

function CallPopover() {
  return (
    // Kept out of Google's snippets (Dec 25, 2026): the header is not what a result should quote.
    <div id="v2-call" popover="auto" className={s.callSheet} data-nosnippet="">
      <p className={s.callTitle}>Call a salon</p>
      <ul>
        {locationsV2.map((l) => (
          <li key={l.slug}>
            <a href={l.tel}>
              {/* The space keeps "Lynnfield (781)…" from reading as one word to crawlers; flex ignores it. */}
              <span>{l.name}</span> <strong>{l.phone}</strong>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Header({ currentPath = '/', location }: Pick<ShellV2Props, 'currentPath' | 'location'>) {
  // A group is current on its own page and on any page listed in its menu.
  const isCurrent = (group: (typeof navV2)[number]) => [group.href, ...group.items.map((i) => i.href)].some((href) => currentPath.startsWith(href));
  return (
    <header className={s.header}>
      <UtilityBar />
      {/* Tablets only: on phones the fixed bar at the bottom carries Book now and Call instead. */}
      <div className={s.mobileBand}>
        <BookForm location={location} id="v2-location-mobile" />
      </div>
      <div className={s.navRow}>
        <div className={s.navPill}>
          <Logo href="/" size={26} />
          <nav aria-label="Main" className={s.nav}>
            {/* Out of Google's snippets (Dec 25, 2026). data-nosnippet is ignored on nav, so a div carries it. */}
            <div data-nosnippet="" className={s.contents}>
              <ul className={s.groups}>
                {navV2.map((group) => (
                  <li key={group.label} className={s.group}>
                    <a href={url(group.href)} className={s.top} aria-current={isCurrent(group) ? (currentPath === group.href ? 'page' : 'true') : undefined}>
                      {group.label}
                    </a>
                    <ul className={s.menu}>
                      {group.items.map((item) => (
                        <li key={item.label}>
                          <a href={url(item.href)}>{item.label}</a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          {/*
            The only menu control on small screens. The Popover API gives it its
            expanded state, Escape and click-outside to close, and returns focus
            here on close, all without JavaScript.
          */}
          <button type="button" className={s.menuButton} popoverTarget="v2-menu" aria-controls="v2-menu">
            <span className={s.bars} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
        <div className={s.pod}>
          <BookForm location={location} id="v2-location" />
          <button type="button" className={s.phoneButton} popoverTarget="v2-call" aria-label="Call a salon">
            <PhoneIcon />
          </button>
        </div>
      </div>

      <nav id="v2-menu" popover="auto" aria-label="Menu" className={s.drawer}>
        {/* Out of Google's snippets (Dec 25, 2026); the nav stays the popover, a div carries data-nosnippet. */}
        <div data-nosnippet="" className={s.drawerBody}>
          {/* On a phone the drawer fills the screen, so there is no backdrop to tap: Close is needed. */}
          <div className={s.drawerTop}>
            <Logo href="/" size={26} />{' '}
            <button type="button" className={s.drawerClose} popoverTarget="v2-menu" popoverTargetAction="hide" aria-controls="v2-menu">
              Close
            </button>
          </div>
          {navV2.map((group) => (
            <details key={group.label} className={s.drawerGroup}>
              <summary>{group.label}</summary>
              <ul>
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a href={url(item.href)}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <BookButton location={location} button="menu-drawer" />
          <ul className={s.drawerSocial}>
            <li>
              <a href={site.social.instagram} rel="noopener">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.social.facebook} rel="noopener">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <CallPopover />
    </header>
  );
}

/**
 * Fixed on phones as a floating pill (Dec 31, 2026), so booking and calling are one
 * tap away. It replaces the header's location-and-booking band there; the menu
 * stays in the header, so there is one menu control. Where a page opens with its
 * own buttons, it waits until they have scrolled away (HERO_ACTIONS in mobileBar.ts).
 */
function MobileBar({ location, booking, action }: { location?: LocationSlug; booking?: boolean; action?: ShellV2Props['mobileAction'] }) {
  if (action)
    return (
      <div className={s.mobileBar} data-mobile-bar="">
        {/* White on the dark bar, not cobalt: cobalt is kept for booking. */}
        <a className={`${s.mobileBook} ${s.mobileOwn}`} href={url(action.href)}>
          {action.label}
        </a>
      </div>
    );
  return (
    <div className={s.mobileBar} data-mobile-bar="">
      {/*
        On the booking page itself Book now would only reload the page. There the
        chooser fills this slot with "Book now" for the salon once one is chosen
        (BookFlowV2, hand-off step); until then the bar is Call only.
      */}
      {booking ? (
        <div id={MOBILE_BOOK_SLOT} className={s.mobileSlot} />
      ) : (
        <a className={s.mobileBook} {...bookLink({ location }, 'mobile-bar').attrs} href={url(bookLink({ location }).href)}>
          Book now
        </a>
      )}{' '}
      <button type="button" className={s.mobileAction} popoverTarget="v2-call" aria-controls="v2-call">
        <PhoneIcon />
        <span>Call</span>
      </button>
    </div>
  );
}

/**
 * A picture for a CSS variable. The browser reads a relative address in a variable from the stylesheet's folder, not
 * the page's. The website's addresses start with "/", so they are left as they are; the published Storybook's start
 * with "./" and are made complete here (Dec 31, 2026).
 */
const cssUrl = (src: string) => `url(${src.startsWith('.') ? new URL(src, document.baseURI).href : src})`;

function ClosingCta({ title, location, action }: { title: string; location?: LocationSlug; action?: ReactNode }) {
  // Painted look: a still lake at dusk behind the card. Photo look: the earlier marble texture.
  const scenic = LOOK === 'painted';
  const scene = painted('scenery/lake-band');
  // A phone gets the 1200 px copy of the scene (Dec 8, 2026): it is on every page, and the full strip is 2400 px wide.
  const style = scenic
    ? ({ '--closing-image': cssUrl(scene.src), '--closing-image-small': cssUrl(variantPath(scene.src, 1200)) } as CSSProperties)
    : ({ '--closing-image': cssUrl(asset('/images/nov15/marble.svg')) } as CSSProperties);
  return (
    <section
      className={scenic ? `${s.closing} ${s.closingScene}` : s.closing}
      style={style}
      aria-labelledby="v2-closing"
    >
      <div className={`container ${s.closingInner}`}>
        <div className={s.closingCard}>
          <h2 id="v2-closing">
            <Accent text={title} />
          </h2>
          {action ?? <BookButton location={location} button="closing-band" />}
        </div>
      </div>
    </section>
  );
}

function Footer({ joined }: { joined: boolean }) {
  const half = Math.ceil(mainFamilies.length / 2);
  const serviceColumn = (list: typeof mainFamilies) =>
    list.map((f) => (
      <details key={f.slug} className={s.footGroup}>
        <summary>{f.name}</summary>
        <ul>
          <li>
            <a href={url(`/services/${f.slug}/`)}>All {f.name.toLowerCase()}</a>
          </li>
          {/* Massage has one placeholder record, not a real service list. */}
          {(f.slug === 'massage' ? [] : servicesInFamily(f.slug)).map((sv) => (
            <li key={sv.slug}>
              <a href={url(`/services/${sv.slug}/`)}>{sv.name}</a>
            </li>
          ))}
        </ul>
      </details>
    ));
  return (
    <footer className={s.footer}>
      <div className="container">
        <div className={`${s.footCard} ${joined ? s.footCardJoined : ''}`}>
          <Logo size={34} />
          <p>
            Give the gift of time off. <a href={url('/gift-cards/')}>Send a Meraki gift card</a>
          </p>
        </div>
        <div className={s.footGrid}>
          <nav aria-label="About Meraki">
            <h2 className={s.footHeading}>All about Meraki</h2>
            <ul className={s.footLinks}>
              {[
                ['About Meraki', '/about/'],
                ['FAQs', '/faqs/'],
                ['Plan your visit', '/plan-your-visit/'],
                ['Before you book', '/before-you-book/'],
                ['Spa policies', '/policies/'],
                ['Gift cards', '/gift-cards/'],
                // Linked only once the Journal is published (JOURNAL_LAUNCH in src/config/launch.mjs).
                ...(journalVisible ? [['Journal', '/journal/']] : []),
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={url(href)}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={s.footHeading}>Locations</h2>
            {locationsV2.map((l) => (
              <details key={l.slug} className={s.footGroup}>
                <summary>{l.name}</summary>
                <ul>
                  <li>
                    <a href={url(`/locations/${l.slug}/`)}>Meraki Spa {l.name}</a>
                  </li>
                  <li>
                    {l.street}, {l.city}, {l.region} {l.postalCode}{' '}
                  </li>
                  <li>
                    <a href={l.tel}>{l.phone}</a>{' '}
                  </li>
                  <li>
                    <a href={l.directionsUrl} rel="noopener">
                      Directions
                    </a>
                  </li>
                </ul>
              </details>
            ))}
            <h2 className={`${s.footHeading} ${s.footHeadingGap}`}>Questions?</h2>
            <dl className={s.contact}>
              {locationsV2.map((l) => (
                <div key={l.slug}>
                  <dt>Call {l.name} </dt>
                  <dd>
                    <a href={l.tel}>{l.phone}</a>{' '}
                  </dd>
                </div>
              ))}
              <div>
                <dt>Social </dt>
                <dd>
                  <a href={site.social.instagram} rel="noopener">
                    Instagram
                  </a>
                  {' · '}
                  <a href={site.social.facebook} rel="noopener">
                    Facebook
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <nav aria-label="Services">
            <h2 className={s.footHeading}>Services</h2>
            <p className={s.footAll}>
              <a href={url('/services/')}>All services</a>
            </p>
            {serviceColumn(mainFamilies.slice(0, half))}
          </nav>
          <nav aria-label="More services" className={s.footContinued}>
            {serviceColumn(mainFamilies.slice(half))}
          </nav>
        </div>
        <div className={s.legal}>
          <ul>
            <li>
              <a href={url('/privacy/')}>Privacy</a>
            </li>
            <li>
              <a href={url('/terms/')}>Terms</a>
            </li>
            <li>
              <a href={url('/policies/')}>Spa policies</a>
            </li>
            <li>
              <a href={url('/sitemap/')}>Sitemap</a>
            </li>
            <li>
              <a href="#top">
                Back to top <Chevron />
              </a>
            </li>
          </ul>
          <p>
            © {new Date().getFullYear()} {site.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Wrapper for every page of the Nov 15 version: scoped tokens, header, main, closing band and footer. */
export function ShellV2({ currentPath, location, closing = 'A little time for you *is never wasted.*', closingAction, mobileAction, children }: ShellV2Props) {
  // Storybook only: Astro pages are static HTML and run enhance() from BaseLayout.
  useEffect(() => enhance(), []);
  return (
    <div className={`v2 ${s.shell}`} id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header currentPath={currentPath} location={location} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      {closing && <ClosingCta title={closing} location={location} action={closingAction} />}
      <Footer joined={Boolean(closing)} />
      <MobileBar location={location} booking={currentPath === '/book/'} action={mobileAction} />
      {/* Explains Meevo before a guest leaves for it (BOOK_INTERSTITIAL in src/data/site.ts). */}
      <HandoffDialog />
    </div>
  );
}
