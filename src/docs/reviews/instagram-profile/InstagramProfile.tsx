import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import '../../../v2/v2.css';
import type { SiteImage } from '../../../data/images';
import { familyCardImage } from '../../../data/lookImages';
import { serviceScene } from '../../../data/serviceScenes';
import { asset } from '../../../lib/asset';
import { responsive } from '../../../lib/responsive';
import { linkSalons } from '../../../v2/data/linksPage';
import s from './instagramProfile.module.css';

/**
 * A picture of the Instagram profile that goes with the link page, headline 1 (Dec 30, 2026). For review
 * only: it is not a page of the website, and the owner has not approved the wording. Every page it opens is a
 * story in this library, shown as it stands. Nothing here leaves the library, so no tap is counted or booked.
 */
const profile = {
  username: 'merakispainc',
  name: 'Meraki Spa | Nail Salon',
  bio: ['Nail & beauty salon in Newburyport & Lynnfield', 'Nails, lashes, brows & waxing', 'Facials in Lynnfield only', 'Open seven days. Book here 👇'],
  link: 'merakispainc.com/links and 4 more',
};

/** The five profile links, in this order, with no tags. The first is the link page, on the site since Dec 31, 2026. */
const links = [
  { title: 'Book, prices & directions', path: '/links/' },
  { title: '💅 Book Newburyport', path: '/book/?location=newburyport' },
  { title: '💅 Book Lynnfield', path: '/book/?location=lynnfield' },
  { title: 'Nail & pedicure prices', path: '/services/nails-and-pedicures/' },
  { title: 'Buy a gift card', path: '/gift-cards/' },
];

const salonPhoto = (slug: string) => linkSalons.find((l) => l.slug === slug)?.image;
const highlights: { name: string; image?: SiteImage }[] = [
  { name: 'Services', image: familyCardImage('nails-and-pedicures') },
  { name: 'Nail Art', image: serviceScene('nail-design-or-repair') },
  { name: 'Newburyport', image: salonPhoto('newburyport') },
  { name: 'Lynnfield', image: salonPhoto('lynnfield') },
  { name: 'Reviews' },
];

const NOTE = 'Draft wording, not approved yet. Real nail photos to come.';

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const BACK = 'M15 5l-7 7 7 7';
const LINK = 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1';
const CLOSE = 'M6 6l12 12M18 6 6 18';

/* ── The profile ───────────────────────────────────────── */

/** `link` is the line under the bio: plain text, or what a tap on it does. */
const Profile = ({ link }: { link: ReactNode }) => (
  <div className={s.profile}>
    <div className={s.top}>
      <Icon d={BACK} />
      <strong>{profile.username}</strong>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="5" cy="12" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="19" cy="12" r="2" />
      </svg>
    </div>
    <div className={s.who}>
      <span className={s.avatar}>
        <img src={asset('/brand/meraki-swan-teal.min.svg')} alt="" width={406} height={533} />
      </span>
      <div>
        <strong>{profile.name}</strong>
        {/* The numbers are left blank on purpose. */}
        <ul className={s.counts}>
          {['posts', 'followers', 'following'].map((what) => (
            <li key={what}>
              <span aria-hidden="true" />
              {what}
            </li>
          ))}
        </ul>
      </div>
    </div>
    <p className={s.bio}>
      {profile.bio.map((line) => (
        <span key={line}>{line} </span>
      ))}
    </p>
    {link}
    <div className={s.buttons}>
      <span>Follow</span> <span>Message</span> <span>Contact</span>
    </div>
    <ul className={s.highlights}>
      {highlights.map(({ name, image }) => (
        <li key={name}>
          <span className={s.ring}>
            {image ? (
              <img src={image.src} {...responsive(image, { sizes: '4rem', cover: 1.5 })} alt="" width={image.width} height={image.height} decoding="async" />
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="m12 5.5 2 4.3 4.7.6-3.5 3.2.9 4.7L12 16l-4.1 2.3.9-4.7-3.5-3.2 4.7-.6Z" />
              </svg>
            )}
          </span>
          {name}
        </li>
      ))}
    </ul>
    {/* Plain tiles until there are photos of Meraki's own nails. */}
    <ul className={s.grid}>
      {Array.from({ length: 9 }, (_, i) => (
        <li key={i}>
          {i < 3 && (
            <>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M9 3h6l-1 6 4 4v2h-5v6l-1 1-1-1v-6H6v-2l4-4Z" />
              </svg>
              <span className="visually-hidden">Pinned: </span>
              Best nail photo
            </>
          )}
        </li>
      ))}
    </ul>
  </div>
);

const LinkLine = () => (
  <>
    <Icon d={LINK} />
    <span>{profile.link}</span>
  </>
);

/* ── The Links sheet ───────────────────────────────────── */

/** `onOpen` makes each row a button; without it the rows are a picture. */
const LinkRows = ({ onOpen }: { onOpen?: (path: string) => void }) => (
  <ul className={s.links}>
    {links.map(({ title, path }) => {
      const content = (
        <>
          <span className={s.linkIcon}>
            <Icon d={LINK} />
          </span>
          <span className={s.linkText}>
            <strong>{title}</strong> <span>www.merakispainc.com{path}</span>
          </span>
        </>
      );
      return (
        <li key={path}>
          {onOpen ? (
            <button type="button" onClick={() => onOpen(path)}>
              {content}
            </button>
          ) : (
            <div>{content}</div>
          )}
        </li>
      );
    })}
  </ul>
);

/* ── The pages that open ───────────────────────────────── */

interface Screen {
  /** The story shown. */
  story: string;
  address: string;
  title: string;
}

const HANDOFF = 'design-system-site-components-·-nov-15-booking-hand-off-screen';
const BOOKING = 'prototypes-nov-15-2026-·-new-site-booking';

/** The pages the profile and the link page lead to, and the story that shows each one. */
const stories: Record<string, string> = {
  '/links/': 'site-pages-instagram-links-link-page--headline-1',
  '/book/': `${BOOKING}--mobile`,
  '/book/?location=newburyport': `${BOOKING}--mobile-handoff-newburyport-nov-24`,
  '/book/?location=lynnfield': `${BOOKING}--location-pre-selected`,
  '/gift-cards/': 'site-pages-about-visit-gift-cards--mobile',
  '/services/': 'site-pages-services-index--mobile',
  '/services/nails-and-pedicures/': 'site-pages-services-nails-hub--mobile',
  '/services/lashes/': 'site-pages-services-lashes--mobile',
  '/services/brows/': 'site-pages-services-brows--mobile',
  '/services/facials/': 'site-pages-services-facials--mobile',
  '/services/hydrafacials/': 'site-pages-services-hydrafacials--mobile',
  '/services/waxing/': 'site-pages-services-waxing--mobile',
  '/locations/newburyport/': 'site-pages-locations-newburyport--mobile',
  '/locations/lynnfield/': 'site-pages-locations-lynnfield--mobile',
  '/locations/': 'site-pages-locations-index--mobile',
  '/plan-your-visit/': 'site-pages-about-visit-plan-your-visit--mobile',
  '/before-you-book/': 'site-pages-about-visit-before-you-book--mobile',
  '/policies/': 'site-pages-about-visit-policies--mobile',
  '/faqs/': 'site-pages-about-visit-faqs--mobile',
  '/about/': 'site-pages-about-visit-about--mobile',
  '/journal/': 'site-pages-journal-index--mobile',
  '/privacy/': 'site-pages-about-visit-privacy--mobile',
  '/': 'site-pages-home--mobile',
};

const screenFor = (path: string): Screen | undefined => {
  const story = stories[path];
  const address = `merakispainc.com${path.split('?')[0].replace(/\/$/, '')}`;
  return story ? { story, address, title: `The page at ${address}` } : undefined;
};
const linkPage = screenFor('/links/')!;

/** The site's own screen before Meevo ("You're heading to our booking page"). It sits over the page, so the address stays. */
const bookingScreen = (salon: string | undefined, address: string): Screen => ({
  story: `${HANDOFF}--${salon ?? 'no-salon-yet'}`,
  address,
  title: 'The screen before booking',
});

/**
 * Follows a tap inside a page. Listens on the frame's window, before the page's own script sees the tap, so
 * the booking countdown never starts and no tap is counted.
 */
const follow = (frame: HTMLIFrameElement, address: string, { open, back, stop }: { open: (next: Screen) => void; back: () => void; stop: () => void }) =>
  frame.contentWindow?.addEventListener(
    'click',
    (event) => {
      const target = event.target as Element;
      const link = target.closest?.<HTMLAnchorElement>('a[href]');
      const href = link?.getAttribute('href') ?? '#';
      const stay = target.closest?.('[data-handoff-stay]');
      if (!stay && href.startsWith('#')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (stay) return back();
      if (/meevo\.com\/CustomerPortal/.test(href) && !link?.closest('[data-handoff]')) {
        return open(bookingScreen(linkSalons.find((l) => l.bookingUrl === href)?.slug, address));
      }
      const next = /^[a-z]+:/i.test(href) ? undefined : (screenFor(`/${href.replace(/^[./]+/, '')}`) ?? screenFor(`/${href.replace(/^[./]+/, '').split(/[?#]/)[0]}`));
      if (next) open(next);
      else stop();
    },
    true,
  );

const STOP = 'The mock-up stops here. Nothing was booked or sent.';

/** Instagram's own browser: the address, a way back, and the page. `onLeave` is what Back does on the first page. */
const Browser = ({ start, onLeave }: { start: Screen; onLeave?: () => void }) => {
  const [pages, setPages] = useState([start]);
  const [stopped, setStopped] = useState(false);
  const back = useRef<HTMLButtonElement>(null);
  const shown = pages.length - 1;

  useEffect(() => {
    if (onLeave || shown > 0) back.current?.focus({ preventScroll: true });
    // Only when another page comes up.
  }, [shown]);
  useEffect(() => {
    if (!stopped) return;
    const timer = window.setTimeout(() => setStopped(false), 4000);
    return () => window.clearTimeout(timer);
  }, [stopped]);

  const goBack = () => {
    setStopped(false);
    if (shown > 0) setPages((now) => now.slice(0, -1));
    else onLeave?.();
  };
  return (
    <div className={s.browser}>
      <div className={s.address}>
        {(onLeave || shown > 0) && (
          <button type="button" ref={back} onClick={goBack} aria-label={shown > 0 ? 'Back to the page before' : 'Back to the links'}>
            <Icon d={BACK} />
          </button>
        )}
        <span>{pages[shown].address}</span>
      </div>
      <div className={s.pages}>
        {/* The pages before stay where they were, for the way back. */}
        {pages.map((page, i) => (
          <iframe
            key={i}
            className={i === shown ? undefined : s.behind}
            title={page.title}
            src={`./iframe.html?id=${encodeURIComponent(page.story)}&viewMode=story`}
            onLoad={(e) =>
              follow(e.currentTarget, page.address, {
                open: (next) => setPages((now) => [...now, next]),
                back: () => (i > 0 ? setPages((now) => now.slice(0, i)) : setStopped(true)),
                stop: () => setStopped(true),
              })
            }
          />
        ))}
        <p role="status" className={s.stop}>
          {stopped && <span>{STOP}</span>}
        </p>
      </div>
    </div>
  );
};

/* ── The phone ─────────────────────────────────────────── */

const Phone = ({ children, tall = false, label }: { children: ReactNode; tall?: boolean; label: string }) => (
  <section className={tall ? `${s.phone} ${s.tall}` : s.phone} aria-label={label}>
    {children}
  </section>
);
const Note = () => <p className={s.note}>{NOTE}</p>;

/** The profile as a picture: its link line does nothing. */
const StillProfile = () => (
  <Profile
    link={
      <p className={s.linkLine}>
        <LinkLine />
      </p>
    }
  />
);

/** The profile on its own, whole. */
export const ProfileOnly = () => (
  <div className={`v2 ${s.stage}`}>
    <div className={s.one}>
      <Phone tall label="Instagram profile">
        <StillProfile />
      </Phone>
      <Note />
    </div>
  </div>
);

/** Tap the link line, then a link. Back returns one step at a time: page, links, profile. */
export function TryIt() {
  const [view, setView] = useState<'profile' | 'links' | 'page'>('profile');
  const [path, setPath] = useState('/links/');
  const line = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const title = useId();

  // The keyboard follows what is on the screen; the link last opened is the one to come back to.
  useEffect(() => {
    if (!started.current) return;
    if (view === 'profile') line.current?.focus({ preventScroll: true });
    if (view === 'links') sheet.current?.querySelectorAll<HTMLButtonElement>('li button')[links.findIndex((l) => l.path === path)]?.focus({ preventScroll: true });
  }, [view, path]);
  const go = (next: typeof view) => {
    started.current = true;
    setView(next);
  };

  // While the links are up, Escape closes them and Tab goes round them (Safari's own Tab skips buttons).
  useEffect(() => {
    if (view !== 'links') return;
    const keys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') go('profile');
      if (event.key !== 'Tab') return;
      event.preventDefault();
      const stops = [...(sheet.current?.querySelectorAll('button') ?? [])];
      const at = stops.indexOf(document.activeElement as HTMLButtonElement);
      stops[(at + (event.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
    };
    document.addEventListener('keydown', keys);
    return () => document.removeEventListener('keydown', keys);
  }, [view]);

  return (
    <div className={`v2 ${s.stage}`}>
      <div className={s.one}>
        <Phone label="Try the Instagram profile">
          {view === 'page' ? (
            <Browser start={screenFor(path) ?? linkPage} onLeave={() => go('links')} />
          ) : (
            <>
              <div className={s.scroll} inert={view === 'links'}>
                <Profile
                  link={
                    <button
                      type="button"
                      ref={line}
                      className={s.linkLine}
                      aria-haspopup="dialog"
                      onClick={() => {
                        setPath('/links/');
                        go('links');
                      }}
                    >
                      <LinkLine />
                    </button>
                  }
                />
              </div>
              {view === 'links' && (
                <>
                  <div className={s.shade} onClick={() => go('profile')} />
                  <div ref={sheet} className={`${s.sheet} ${s.rise}`} role="dialog" aria-modal="true" aria-labelledby={title}>
                    <div className={s.sheetHead}>
                      <h2 id={title}>Links</h2>
                      <button type="button" onClick={() => go('profile')} aria-label="Close links">
                        <Icon d={CLOSE} />
                      </button>
                    </div>
                    <LinkRows
                      onOpen={(next) => {
                        setPath(next);
                        go('page');
                      }}
                    />
                  </div>
                </>
              )}
            </>
          )}
        </Phone>
        <Note />
      </div>
    </div>
  );
}

const steps: { title: string; label: string; screen: ReactNode }[] = [
  { title: 'The profile', label: 'Instagram profile', screen: <StillProfile /> },
  {
    title: 'The links they tap',
    label: 'Links on the profile',
    screen: (
      <>
        <div aria-hidden="true">
          <StillProfile />
        </div>
        <div className={s.shade} />
        <div className={s.sheet}>
          <div className={s.sheetHead}>
            <h3>Links</h3>
          </div>
          <LinkRows />
        </div>
      </>
    ),
  },
  { title: 'The page that opens', label: 'The link page, headline 1', screen: <Browser start={linkPage} /> },
  { title: 'Booking', label: 'The screen before booking', screen: <Browser start={bookingScreen('newburyport', linkPage.address)} /> },
];

/** One column on a phone, two by two on a tablet, all four in a row on a wide screen, drawn smaller to fit. */
const layout = (width: number) => {
  const columns = width < 700 ? 1 : width < 1000 ? 2 : 4;
  const full = columns * 390 + (columns - 1) * 28;
  return { columns, full, scale: Math.min(1, width / full) };
};

/** The steps in order. */
export function Steps() {
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLOListElement>(null);
  const [fit, setFit] = useState<{ columns: number; full: number; scale: number; height: number } | null>(null);
  useEffect(() => {
    const measure = () => {
      const now = layout(box.current?.clientWidth ?? 0);
      setFit(now.columns === 1 ? null : { ...now, height: Math.ceil((row.current?.offsetHeight ?? 0) * now.scale) });
    };
    const observer = new ResizeObserver(measure);
    if (box.current) observer.observe(box.current);
    if (row.current) observer.observe(row.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`v2 ${s.stage} ${s.wide}`}>
      <div ref={box} className={s.fit} style={fit ? { height: fit.height } : undefined}>
        <ol
          ref={row}
          className={fit ? `${s.steps} ${s.row}` : s.steps}
          style={fit ? { width: fit.full, gridTemplateColumns: `repeat(${fit.columns}, minmax(0, 1fr))`, transform: `translateX(-50%) scale(${fit.scale})` } : undefined}
        >
          {steps.map(({ title, label, screen }, i) => (
            <li key={title}>
              <h2>
                {i + 1}. {title}
              </h2>
              <Phone label={label}>{screen}</Phone>
              <Note />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
