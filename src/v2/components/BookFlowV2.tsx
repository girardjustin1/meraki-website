/**
 * Booking chooser for /book/. Real bookings happen in Meevo and nothing can be
 * passed across yet, so every extra step here costs bookings. How long the flow
 * is depends on BOOK_FLOW (src/data/site.ts):
 *
 * - 'short' (the default): the salon step is the last step. Each salon card is
 *   a cobalt Book link to that salon's Meevo booking, and a deep link that
 *   names the salon (?location=lynnfield) opens a one-click hand-off.
 * - 'long', for a salon with its own Meevo link: type of service, service,
 *   option and review help the guest settle on a service, show the price and
 *   time, and hand off with a summary of what to select there.
 *
 * Each step view sends one GA4 `book_step` event (src/lib/analytics.ts), so
 * drop-off between steps is visible; the Meevo click itself is `book_click`.
 *
 * The query string is the whole state, so every step is linkable:
 *   location  lynnfield | newburyport
 *   service   a family slug (opens that family's list) or a service slug
 *   option    slug of one of the service's options (only when it has several)
 * Unknown values are ignored. The step shown is the first unanswered question.
 */
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { policies } from '../../data/policies';
import { getFamily, getService, isPublishedFamily, servicesInFamily, type Service, type ServiceFamily, type ServiceOption } from '../../data/services';
import { BOOK_FLOW, site } from '../../data/site';
import { Accent } from '../../lib/Accent';
import { trackStep, type BookStep } from '../../lib/analytics';
import { url } from '../../lib/asset';
import { formatMinutes, formatPrice } from '../../lib/format';
import { extraFamilies, getLocationV2, locationsV2, mainFamilies, onlyAtSalons, type LocationSlug, type LocationV2 } from '../data/site';
import { MOBILE_BOOK_SLOT } from './mobileBar';
import { Chevron, Label, PhoneIcon, Pill, Stars, responsive } from './ui';
import s from './bookFlow.module.css';
// Only for the Book link this flow puts into the shell's fixed bar on phones, so it looks like the bar's own.
import shell from './shell.module.css';

export interface BookFlowInitial {
  location?: string;
  service?: string;
  option?: string;
}

export interface BookFlowV2Props {
  /** Storybook: start from these selections and keep state in memory instead of the URL. */
  initial?: BookFlowInitial;
  /**
   * Storybook: each salon's own Meevo link, in place of `site.salonBookingUrls`.
   * A salon left out keeps its link from the site data; null means it has none.
   */
  salonBookingUrls?: Partial<Record<LocationSlug, string | null>>;
  /** Chooser length; defaults to BOOK_FLOW in src/data/site.ts. The long flow needs the salon's own link. */
  flow?: 'short' | 'long';
}

type StepId = 'location' | 'family' | 'service' | 'option' | 'review';

/** The four choices. Review is the hand-off, not a numbered step. */
const stepNumber: Record<StepId, number> = { location: 1, family: 2, service: 3, option: 4, review: 5 };
const STEPS = 4;

const MASSAGE = 'massage';
const allFamilies = [...mainFamilies, ...extraFamilies];

/**
 * Add-ons and packages that belong to a Lynnfield-only family, although their
 * own family is offered at both salons (a facial package needs facials).
 * TODO(client): confirm where each add-on and package is offered.
 */
const dependsOn: Record<string, string> = {
  'skin-care-add-ons': 'facials',
  'hydrafacial-add-ons': 'hydrafacials',
  'signature-facial-packages': 'facials',
  'signature-hydrafacial-packages': 'hydrafacials',
};

const familyOpen = (l: LocationV2, family: string) => family !== MASSAGE && !l.unavailableFamilies.includes(family);
const serviceOfferedAt = (l: LocationV2, sv: Service) =>
  familyOpen(l, sv.family) && (!dependsOn[sv.slug] || familyOpen(l, dependsOn[sv.slug])) && (!onlyAtSalons[sv.slug] || onlyAtSalons[sv.slug].includes(l.slug));
const familyOfferedAt = (l: LocationV2, family: string) => familyOpen(l, family) && servicesInFamily(family).some((sv) => serviceOfferedAt(l, sv));
const salonsForService = (sv: Service) => locationsV2.filter((l) => serviceOfferedAt(l, sv));
const salonsForFamily = (family: string) => locationsV2.filter((l) => familyOfferedAt(l, family));

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Menu option names repeat the service name and carry audit markers ("— PDF only"); tidy them for guests. */
const optionLabel = (service: Service, o: ServiceOption) => {
  let name = o.name.replace(/\s+—\s+PDF only$/i, '');
  const prefix = `${service.name} — `;
  if (name.startsWith(prefix)) name = name.slice(prefix.length);
  name = name.replace(/\s+—\s+/g, ', ');
  return name.charAt(0).toUpperCase() + name.slice(1);
};
const optionSlug = (service: Service, o: ServiceOption) => slugify(optionLabel(service, o));

/**
 * The `note` field holds research notes from the menu audit, not guest copy,
 * so only two kinds are translated for guests.
 * TODO(client): confirm or remove the options the audit found on the printed menu only.
 */
const optionNote = (o: ServiceOption) => {
  if (/PDF.only/i.test(`${o.name} ${o.note ?? ''}`)) return 'Listed on our printed menu only. Call the salon to confirm it.';
  if (/^Package total/.test(o.note ?? '')) return 'Price for the whole package.';
  return undefined;
};

const be = (name: string) => (/s$/.test(name) ? 'are' : 'is');
const and = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
const address = (l: LocationV2) => `${l.street}, ${l.city}, ${l.region} ${l.postalCode}`;

/** One sentence from the published policies, so the wording stays in policies.ts. */
const policySentence = (question: string, match: RegExp) =>
  policies
    .find((p) => p.question === question)
    ?.answer.split(/(?<=\.)\s+/)
    .find((sentence) => match.test(sentence));
const holdPolicy = [policySentence('Reservations', /card/i), policySentence('Cancellations and no-shows', /notice/i)].filter(Boolean).join(' ');
const gratuityPolicy = policySentence('Gratuity', /not included/i);

/* ── State: the query string, resolved against the menu ───────────────── */

interface Selection {
  location?: string;
  service?: string;
  option?: string;
}

const KEYS = ['location', 'service', 'option'] as const;

/** Our three keys in a fixed order, followed by any other parameters in `base` (campaign tags). */
const toSearch = (sel: Selection, base = '') => {
  const params = new URLSearchParams();
  KEYS.forEach((key) => {
    const value = sel[key];
    if (value) params.set(key, value);
  });
  new URLSearchParams(base).forEach((value, key) => {
    if (!(KEYS as readonly string[]).includes(key)) params.append(key, value);
  });
  return params.toString();
};

type Notice = { kind: 'massage' } | { kind: 'elsewhere'; name: string; salon: LocationV2; service: string };

interface Flow {
  step: StepId;
  location?: LocationV2;
  family?: ServiceFamily;
  service?: Service;
  options: ServiceOption[];
  option?: ServiceOption;
  /** The one salon offering the chosen family or service, when there is only one. */
  onlySalon?: LocationV2;
  /** True when that salon was selected for the guest rather than by them. */
  inferredLocation: boolean;
  notice?: Notice;
}

function resolve(search: string): Flow {
  const params = new URLSearchParams(search);
  let location = getLocationV2(params.get('location') ?? '');
  const wanted = params.get('service') ?? '';
  let service = getService(wanted);
  let family = service ? getFamily(service.family) : getFamily(wanted);
  let notice: Notice | undefined;
  let onlySalon: LocationV2 | undefined;
  let inferredLocation = false;

  if (family?.slug === MASSAGE) {
    notice = { kind: 'massage' };
    family = service = undefined;
  } else if (family && !isPublishedFamily(family.slug)) {
    // Unpublished (e.g. packages): start from the beginning rather than offer something not on the menu.
    family = service = undefined;
  } else if (family) {
    const salons = service ? salonsForService(service) : salonsForFamily(family.slug);
    if (salons.length === 1) onlySalon = salons[0];
    if (!location && onlySalon) {
      location = onlySalon;
      inferredLocation = true;
    } else if (location && !salons.includes(location)) {
      // The guest's salon wins; the service is offered back as a switch.
      if (salons[0]) notice = { kind: 'elsewhere', name: (service ?? family).name, salon: salons[0], service: wanted };
      family = service = onlySalon = undefined;
    }
  }

  const options = service?.options ?? [];
  const option = !service ? undefined : options.length === 1 ? options[0] : options.find((o) => optionSlug(service, o) === params.get('option'));
  const step: StepId = !location ? 'location' : !family ? 'family' : !service ? 'service' : !option ? 'option' : 'review';
  return { step, location, family, service, options, option, onlySalon, inferredLocation, notice };
}

/* ── Navigation: browser history on the site, a plain stack in Storybook ── */

const NAV_EVENT = 'meraki:bookflow';
const subscribe = (onChange: () => void) => {
  window.addEventListener('popstate', onChange);
  window.addEventListener(NAV_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(NAV_EVENT, onChange);
  };
};
/** "depth|search": depth counts the entries this flow has pushed, so Back knows whether it can pop. */
const readUrl = () => `${(window.history.state as { bookDepth?: number } | null)?.bookDepth ?? 0}|${window.location.search.slice(1)}`;
const noUrl = () => '0|';

function useFlowNav(initial?: BookFlowInitial) {
  const memory = initial !== undefined;
  const [stack, setStack] = useState(() => [toSearch(initial ?? {})]);
  // The page is static, so the server snapshot is always "nothing chosen"; React re-renders from the real URL straight after hydration.
  const snapshot = useSyncExternalStore(subscribe, memory ? noUrl : readUrl, noUrl);

  if (memory) {
    return {
      search: stack[stack.length - 1],
      canPop: stack.length > 1,
      push: (next: string) => setStack((entries) => [...entries, next]),
      pop: () => setStack((entries) => entries.slice(0, -1)),
    };
  }
  const cut = snapshot.indexOf('|');
  const depth = Number(snapshot.slice(0, cut));
  return {
    search: snapshot.slice(cut + 1),
    canPop: depth > 0,
    push: (next: string) => {
      window.history.pushState({ bookDepth: depth + 1 }, '', `${window.location.pathname}${next ? `?${next}` : ''}`);
      window.dispatchEvent(new Event(NAV_EVENT));
    },
    pop: () => window.history.back(),
  };
}

/* ── Small pieces ─────────────────────────────────────────────────────── */

function Rating({ location }: { location: LocationV2 }) {
  return (
    <p className={s.rating}>
      <Stars rating={location.rating} tone="deep" label={`${location.rating} out of 5 on Google`} />
      <span>
        {location.rating.toFixed(1)} ({location.reviewCount} Google reviews)
      </span>
    </p>
  );
}

/** A family or service the chosen salon does not offer, with the way to get it. */
function Away({ name, detail, action }: { name: string; detail: string; action?: ReactNode }) {
  return (
    <li className={s.away}>
      <span className={s.awayText}>
        <span className={s.awayName}>{name}</span>
        <span>{detail}</span>
      </span>
      {action}
    </li>
  );
}

const priceOf = (service: Service, option?: ServiceOption) =>
  option ? formatPrice(option.price) : service.options.length > 1 ? `From ${formatPrice(service.fromPrice)}` : formatPrice(service.fromPrice);

/** Shown when JavaScript is off: the chooser cannot run, but booking still can. */
function NoScript() {
  return (
    <noscript>
      <style>{`.${s.interactive}{display:none}`}</style>
      <div className={s.fallback}>
        <h2>Book online or call us</h2>
        <p>The step-by-step chooser needs JavaScript. You can still book on our secure booking page, or call either salon.</p>
        <Pill href={site.bookingUrl} variant="book" rel="noopener">
          Book now
        </Pill>
        <ul>
          {locationsV2.map((l) => (
            <li key={l.slug} data-salon={l.slug}>
              <strong>Meraki Spa {l.name}</strong>{' '}
              <span>{address(l)}</span>{' '}
              <a href={l.tel}>{l.phone}</a>
            </li>
          ))}
        </ul>
      </div>
    </noscript>
  );
}

/* ── The flow ─────────────────────────────────────────────────────────── */

export function BookFlowV2({ initial, salonBookingUrls, flow: flowLength = BOOK_FLOW }: BookFlowV2Props) {
  const nav = useFlowNav(initial);
  const flow = useMemo(() => resolve(nav.search), [nav.search]);
  const { step, location, family, service, options, option, onlySalon } = flow;

  /** The salon's own Meevo link, or null while it only has the central one. */
  const ownLink = (l: LocationV2) =>
    salonBookingUrls && l.slug in salonBookingUrls ? (salonBookingUrls[l.slug] ?? null) : l.bookingUrlIsPlaceholder ? null : l.bookingUrl;
  const bookingUrl = (l: LocationV2) => ownLink(l) ?? site.bookingUrl;
  /** Whether this salon runs the long flow: only when BOOK_FLOW is 'long' and the salon has its own link. */
  const long = (l: LocationV2) => flowLength === 'long' && Boolean(ownLink(l));

  /*
   * A salon without its own link hands off to Meevo straight from the salon
   * step: the guest picks the service there. The longer flow only runs for a
   * salon that has its own link.
   */
  const view: BookStep = step === 'location' ? 'salon' : location && !long(location) ? 'handoff' : step;
  const longFlow = location ? long(location) : locationsV2.some(long);
  const showProgress = longFlow && view !== 'handoff';
  /** The family or service asked for, once it is known to be on the menu. */
  const wanted = service ?? family;

  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  /** Set by anything the guest does, so the first render does not steal focus. */
  const moved = useRef(false);

  useEffect(() => {
    const onPop = () => {
      moved.current = true;
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const stepKey = [view, location?.slug, family?.slug, service?.slug].join('|');
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus({ preventScroll: true });
    const top = root.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight * 0.6) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.current?.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
    }
  }, [stepKey]);

  /* One book_step per step view. On the site, skip the server snapshot that hydration renders before reading the URL. */
  const tracked = useRef('');
  const trackKey = [view, location?.slug, wanted?.slug].join('|');
  useEffect(() => {
    if (initial === undefined && nav.search !== window.location.search.slice(1)) return;
    if (tracked.current === trackKey) return;
    tracked.current = trackKey;
    trackStep(view, { salon: location?.slug, service: wanted?.slug });
  }, [trackKey, nav.search, initial, view, location?.slug, wanted?.slug]);

  const current: Selection = {
    location: location?.slug,
    service: service?.slug ?? family?.slug,
    option: service && option && options.length > 1 ? optionSlug(service, option) : undefined,
  };
  const go = (patch: Selection) => {
    moved.current = true;
    nav.push(toSearch({ ...current, ...patch }, nav.search));
  };

  const change = {
    // When only one salon offers the service, choosing another salon means choosing again.
    location: () => go(onlySalon ? { location: undefined, service: undefined, option: undefined } : { location: undefined }),
    family: () => go({ service: undefined, option: undefined }),
    service: () => go({ service: family?.slug, option: undefined }),
    option: () => go({ option: undefined }),
  };

  /** Where Back leads when the guest arrived by deep link and there is no history of ours to pop. */
  const stepBack: (() => void) | undefined =
    view === 'handoff'
      ? change.location
      : step === 'review'
      ? options.length > 1
        ? change.option
        : change.service
      : step === 'option'
        ? change.service
        : step === 'service'
          ? change.family
          : step === 'family'
            ? () => go({ location: undefined, service: undefined, option: undefined })
            : undefined;
  const back = nav.canPop
    ? () => {
        moved.current = true;
        nav.pop();
      }
    : stepBack;

  const switchSalon = (salon: LocationV2, target: string) => go({ location: salon.slug, service: target, option: undefined });

  const progress = step === 'review' ? 'Review' : `Step ${stepNumber[step]} of ${STEPS}`;
  const chosen = [location?.name, service?.name ?? family?.name, service && option && options.length > 1 ? optionLabel(service, option) : undefined].filter(Boolean).join(', ');
  const announce =
    view === 'handoff' && location
      ? `Meraki Spa ${location.name}. Continue to our booking page to pick your service and time.`
      : !showProgress
        ? 'Choose a salon to book.'
        : step === 'review'
          ? `${chosen}. Review your visit.`
          : `${progress}.${chosen ? ` So far: ${chosen}.` : ''}`;

  const title = (text: string, kicker?: string) => (
    <header className={s.head}>
      {kicker && <Label>{kicker}</Label>}
      <h2 ref={heading} tabIndex={-1} className={s.title}>
        <Accent text={text} />
      </h2>
    </header>
  );

  const notice = flow.notice && (
    <div className={s.notice}>
      {flow.notice.kind === 'massage' ? (
        <p>
          <strong>Massage returns to our Lynnfield salon in January 2027.</strong> It cannot be booked yet. Choose another service, or call us with any questions.
        </p>
      ) : (
        <>
          <p>
            <strong>
              {flow.notice.name} {be(flow.notice.name)} offered in {flow.notice.salon.name}
            </strong>
            {location ? `, not in ${location.name}` : ''}. Switch salons to book {be(flow.notice.name) === 'are' ? 'them' : 'it'}, or{' '}
            {view === 'handoff' && location ? `book something else in ${location.name}.` : 'choose something else below.'}
          </p>
          <button type="button" className={s.smallButton} onClick={() => flow.notice?.kind === 'elsewhere' && switchSalon(flow.notice.salon, flow.notice.service)}>
            Switch to {flow.notice.salon.name}
          </button>
        </>
      )}
    </div>
  );

  const inferred = flow.inferredLocation && location && (family || service) && (
    <div className={s.notice}>
      <p>
        <strong>We have selected {location.name} for you.</strong> {(service ?? family)!.name} {be((service ?? family)!.name)} offered at our {location.name} salon only.
      </p>
    </div>
  );

  /** A salon's facts, so the guest can pick the right one, and its action: Book in Meevo, or Choose to go on. */
  // `lead` marks the first photo on the screen, the page's largest picture: the browser fetches it ahead of the rest (Dec 8, 2026).
  const salonCard = (l: LocationV2, single = false, lead = single) => {
    const direct = !long(l);
    const offered = mainFamilies.filter((f) => familyOfferedAt(l, f.slug));
    const elsewhere = new Map<string, string[]>();
    mainFamilies
      .filter((f) => f.slug !== MASSAGE && !familyOfferedAt(l, f.slug))
      .forEach((f) => {
        const other = salonsForFamily(f.slug)[0];
        if (other) elsewhere.set(other.name, [...(elsewhere.get(other.name) ?? []), f.name]);
      });
    // Only pass along a service this salon offers.
    const carried = carriedTo(l);
    return (
      <li key={l.slug} className={`${s.salon} ${single ? s.salonSingle : ''}`} data-salon={l.slug} data-service={carried}>
        <img className={s.salonPhoto} src={l.image.src} {...responsive(l.image, { sizes: '(max-width: 40rem) 92vw, 48vw', lazy: false })} alt={l.image.alt} width={l.image.width} height={l.image.height} decoding="async" fetchPriority={lead ? 'high' : 'auto'} />
        <div className={s.salonBody}>
          <h3 className={s.salonName}>{single ? `Meraki Spa ${l.name}` : l.name}</h3>
          <Rating location={l} />
          <address>{address(l)}</address>{' '}
          <a className={s.salonPhone} href={l.tel}>
            <PhoneIcon />
            {l.phone}
          </a>{' '}
          {l.hours && (
            <ul className={s.hours} aria-label={`${l.name} hours`}>
              {l.hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
          <ul className={s.offers} aria-label={`Services in ${l.name}`}>
            {offered.map((f) => (
              <li key={f.slug}>{f.name}</li>
            ))}
          </ul>
          {[...elsewhere].map(([other, names]) => (
            <p key={other} className={s.offersAway}>
              {and(names)} {be(names[names.length - 1])} offered in {other}.
            </p>
          ))}
          {direct ? (
            <Pill href={bookingUrl(l)} variant="book" rel="noopener" data-book-button="book-chooser" className={`${s.book} ${single ? s.bookCard : ''}`}>
              {/* Label standard (Justin, Nov 29, 2026): "Book {Salon}" only beside the other salon. */}
              {single ? 'Book now' : `Book ${l.name}`}
            </Pill>
          ) : (
            <button type="button" className={s.choose} onClick={() => go({ location: l.slug })}>
              Choose {l.name}
            </button>
          )}
        </div>
      </li>
    );
  };

  /** The family or service to pass along to this salon's booking link, if the salon offers it. */
  const carriedTo = (l: LocationV2) => (wanted && (service ? serviceOfferedAt(l, service) : familyOfferedAt(l, wanted.slug)) ? wanted.slug : undefined);

  const meevoLine = (name?: string) =>
    name ? `You’ll choose ${name} and pick your time on our booking page (Meevo).` : "You’ll pick your service and time on our booking page (Meevo).";

  /* Step 1. Without a salon link of its own, this is the last step. */
  const locationStep = () => (
    <>
      {title('Choose your *salon*')}
      <p className={s.lead}>
        {wanted ? `${wanted.name} ${be(wanted.name)} offered at both salons.` : 'Both salons are open seven days a week, with evening hours on weekdays.'}
        {!longFlow && ` ${meevoLine()}`}
      </p>
      <ul className={s.salons}>{locationsV2.map((l, i) => salonCard(l, false, i === 0))}</ul>
    </>
  );

  /* The hand-off for one salon that has no link of its own yet: one click to Meevo. */
  const handoffStep = (here: LocationV2) => {
    const others = locationsV2.filter((l) => l !== here);
    return (
      <>
        {title(`Book in *${here.name}*`)}
        <p className={s.lead}>{meevoLine(carriedTo(here) ? wanted?.name : undefined)}</p>
        {/*
          Phones: the Book link comes straight after the heading, above the salon
          card (audit, Nov 24, 2026), and the card’s own link is hidden. Wide
          screens keep the link at the foot of the card, beside the photo.
        */}
        <div className={s.handoffTop} data-salon={here.slug} data-service={carriedTo(here)}>
          <Pill href={bookingUrl(here)} variant="book" rel="noopener" data-book-button="book-chooser" className={s.handoffBook}>
            Book now
          </Pill>
        </div>
        <ul className={`${s.salons} ${s.salonsSingle}`}>{salonCard(here, true)}</ul>
        {holdPolicy && <p className={s.fine}>{holdPolicy}</p>}
        <h3 className={s.subhead}>Booking at our other salon?</h3>
        <ul className={s.rows}>
          {others.map((l) => (
            <Away
              key={l.slug}
              name={`Meraki Spa ${l.name}`}
              detail={address(l)}
              action={
                <button type="button" className={s.smallButton} onClick={() => go({ location: l.slug, option: undefined })}>
                  Switch to {l.name}
                </button>
              }
            />
          ))}
        </ul>
      </>
    );
  };

  /* Step 2 */
  const familyStep = (here: LocationV2) => {
    const open = allFamilies.filter((f) => familyOfferedAt(here, f.slug));
    const away = allFamilies.filter((f) => f.slug !== MASSAGE && !familyOfferedAt(here, f.slug));
    const count = (f: ServiceFamily) => servicesInFamily(f.slug).filter((sv) => serviceOfferedAt(here, sv)).length;
    return (
      <>
        {title('What are you *booking?*', `Meraki Spa ${here.name}`)}
        <p className={s.lead}>Choose a type of service. Prices and times are on the next step.</p>
        <ul className={s.tiles}>
          {open.map((f) => (
            <li key={f.slug}>
              <button type="button" className={s.tile} onClick={() => go({ service: f.slug, option: undefined })}>
                <span className={s.tileName}>{f.name}</span>
                <span className={s.tileText}>{f.summary}</span>
                <span className={s.tileCount}>{count(f) === 1 ? '1 service' : `${count(f)} services`}</span>
                <span className={s.arrow}>
                  <Chevron />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <h3 className={s.subhead}>Not offered in {here.name}</h3>
        <ul className={s.rows}>
          {away.map((f) => {
            const salon = salonsForFamily(f.slug)[0];
            return (
              <Away
                key={f.slug}
                name={f.name}
                detail={salon ? `Offered in ${salon.name}` : 'Not offered right now'}
                action={
                  salon && (
                    <button type="button" className={s.smallButton} onClick={() => switchSalon(salon, f.slug)}>
                      Switch to {salon.name}
                      <span className="visually-hidden"> for {f.name}</span>
                    </button>
                  )
                }
              />
            );
          })}
          <Away name="Massage" detail="Returns to Lynnfield in January 2027" />
        </ul>
      </>
    );
  };

  /* Step 3 */
  const serviceStep = (here: LocationV2, fam: ServiceFamily) => {
    const all = servicesInFamily(fam.slug);
    const open = all.filter((sv) => serviceOfferedAt(here, sv));
    const away = all.filter((sv) => !serviceOfferedAt(here, sv));
    return (
      <>
        {title('Choose a *service*', `${fam.name} in ${here.name}`)}
        <p className={s.lead}>{fam.summary}</p>
        <ul className={s.rows}>
          {open.map((sv) => (
            <li key={sv.slug}>
              <button type="button" className={s.row} onClick={() => go({ service: sv.slug, option: undefined })}>
                <span className={s.rowMain}>
                  <span className={s.rowName}>
                    {sv.name}
                    {sv.type === 'add-on' && fam.slug !== 'add-ons' && <span className={s.tag}>Add-on</span>}
                  </span>
                  {sv.description && <span className={s.rowText}>{sv.description}</span>}
                </span>
                <span className={s.rowMeta}>
                  <span className={s.rowPrice}>{priceOf(sv)}</span>
                  <span className={s.rowTime}>{sv.options.length > 1 ? `${sv.options.length} options` : formatMinutes(sv.minutes)}</span>
                </span>
                <span className={s.arrow}>
                  <Chevron />
                </span>
              </button>
            </li>
          ))}
          {away.map((sv) => {
            const salon = salonsForService(sv)[0];
            return (
              <Away
                key={sv.slug}
                name={sv.name}
                detail={salon ? `Offered in ${salon.name}` : 'Not offered right now'}
                action={
                  salon && (
                    <button type="button" className={s.smallButton} onClick={() => switchSalon(salon, sv.slug)}>
                      Switch to {salon.name}
                      <span className="visually-hidden"> for {sv.name}</span>
                    </button>
                  )
                }
              />
            );
          })}
        </ul>
      </>
    );
  };

  /* Step 4 */
  const optionStep = (sv: Service) => (
    <>
      {title('Choose an *option*', sv.name)}
      <p className={s.lead}>{sv.description ?? 'Pick the one that fits. The price and time are for that option.'}</p>
      <ul className={s.rows}>
        {sv.options.map((o) => {
          const note = optionNote(o);
          return (
            <li key={o.name}>
              <button type="button" className={`${s.row} ${note ? '' : s.rowPill}`} onClick={() => go({ option: optionSlug(sv, o) })}>
                <span className={s.rowMain}>
                  <span className={s.rowName}>{optionLabel(sv, o)}</span>
                  {note && <span className={s.rowText}>{note}</span>}
                </span>
                <span className={s.rowMeta}>
                  <span className={s.rowPrice}>{formatPrice(o.price)}</span>
                  {sv.type !== 'package' && <span className={s.rowTime}>{formatMinutes(o.minutes)}</span>}
                </span>
                <span className={s.arrow}>
                  <Chevron />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );

  /* Step 5 */
  const reviewStep = (here: LocationV2, fam: ServiceFamily, sv: Service, o: ServiceOption) => {
    const picked = sv.options.length > 1 ? optionLabel(sv, o) : undefined;
    const note = optionNote(o);
    const item = (label: string, value: ReactNode, detail?: ReactNode, onChange?: () => void) => (
      <div className={s.line}>
        <dt>{label}</dt>
        <dd>
          <span className={s.lineValue}>{value}</span>
          {detail && <span className={s.lineDetail}>{detail}</span>}
        </dd>
        {onChange && (
          <dd className={s.lineAction}>
            <button type="button" className={s.change} onClick={onChange}>
              Change<span className="visually-hidden"> {label.toLowerCase()}</span>
            </button>
          </dd>
        )}
      </div>
    );
    return (
      <div className={s.review}>
        <div className={s.reviewMain}>
          {title('Review your *visit*')}
          <p className={s.lead}>Check the details, then pick your day and time on our secure booking page.</p>
          <dl className={s.ticket}>
            {item('Salon', `Meraki Spa ${here.name}`, onlySalon && !flow.inferredLocation ? `${address(here)}. ${sv.name} ${be(sv.name)} offered here only.` : address(here), change.location)}
            {item('Service', sv.name, fam.name, change.service)}
            {picked && item('Option', picked, note, change.option)}
            {item('Price', formatPrice(o.price), gratuityPolicy)}
            {/* A package is a price for several visits, so it has no single length. */}
            {sv.type !== 'package' && item('Time', formatMinutes(o.minutes), o.minutes ? undefined : 'You will see the length when you pick a time.')}
          </dl>
          {sv.type === 'add-on' && (
            <p className={s.fine}>This is an add-on, so book it together with a main service. If you cannot find it on the booking page, call us and we will add it.</p>
          )}
          {/* data-salon and data-service ride along to GA4's book_click (src/lib/analytics.ts). */}
          <div className={s.actions} data-salon={here.slug} data-service={sv.slug}>
            <Pill href={bookingUrl(here)} variant="book" rel="noopener" target="_blank" data-book-button="book-chooser-review" className={s.primary}>
              Continue to pick a time
              <span className="visually-hidden"> (opens in a new tab)</span>
            </Pill>
            <Pill href={here.tel} variant="outline" className={s.call}>
              <PhoneIcon />
              <span>
                Call <span className={s.callName}>{here.name} </span>
                <span className={s.nowrap}>{here.phone}</span>
              </span>
            </Pill>
          </div>
          <p className={s.fine}>
            The booking page opens in a new tab, so this summary stays here. {holdPolicy}
          </p>
          <a className={s.policyLink} href={url('/policies/')}>
            Read our policies
            <Chevron />
          </a>
        </div>
        <aside className={s.next} aria-labelledby="book-next">
          <h3 id="book-next">What happens next</h3>
          <ol>
            <li>
              <span>Our secure booking page opens in a new tab. Your choices do not carry over yet, so keep this page open.</span>
            </li>
            <li>
              <span>
                Choose <strong>{here.name}</strong>, then <strong>{picked ? `${sv.name}, ${picked}` : sv.name}</strong>.
              </span>
            </li>
            <li>
              <span>Pick the day and time that suit you.</span>
            </li>
            <li>
              <span>Add your details and a card to hold the booking. Your time is then reserved just for you.</span>
            </li>
          </ol>
        </aside>
      </div>
    );
  };

  /* Selections so far: side panel on wide screens, a row of chips on small ones. */
  const pick = (label: string, value: string, onChange: () => void, impliedOnSmall?: boolean) => (
    <div className={`${s.pick} ${impliedOnSmall ? s.pickImplied : ''}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
      <dd className={s.pickAction}>
        <button type="button" className={s.change} onClick={onChange}>
          Change<span className="visually-hidden"> {label.toLowerCase()}</span>
        </button>
      </dd>
    </div>
  );
  const summary = showProgress && step !== 'review' && (
    <aside className={`${s.summary} ${location ? '' : s.summaryEmpty}`} aria-labelledby="book-summary">
      <h2 id="book-summary" className={s.summaryTitle}>
        Your visit
      </h2>
      {location ? (
        <dl className={s.picks}>
          {pick('Salon', location.name, change.location)}
          {family && pick('Type', family.name, change.family, Boolean(service))}
          {service && pick('Service', service.name, change.service)}
          {service && (
            <div className={`${s.pick} ${s.pickTotal}`}>
              <dt>Price</dt>
              <dd>{priceOf(service, option)}</dd>
            </div>
          )}
        </dl>
      ) : (
        <p className={s.summaryNote}>{service ? `${service.name}, ${priceOf(service).toLowerCase()}. Choose a salon to continue.` : 'Your choices will appear here as you go.'}</p>
      )}
      <p className={s.summaryNote}>You will pick your day and time on our secure booking page.</p>
    </aside>
  );

  /*
   * Phones: on the hand-off, the shell's fixed bottom bar gets "Book now" for the chosen salon
   * next to Call, so a Book button is on screen as soon as the page opens. The
   * shell leaves an empty slot for it on /book/ (src/v2/components/mobileBar.ts).
   */
  const [barSlot, setBarSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setBarSlot(document.getElementById(MOBILE_BOOK_SLOT)), []);
  const barBook =
    barSlot &&
    view === 'handoff' &&
    location &&
    createPortal(
      <a className={shell.mobileBook} href={bookingUrl(location)} rel="noopener" data-salon={location.slug} data-service={carriedTo(location)} data-book-button="book-chooser-mobile-bar">
        Book now
      </a>,
      barSlot,
    );

  return (
    <section ref={root} className={`container ${s.flow}`} aria-label="Book a visit">
      {barBook}
      <NoScript />
      <div className={s.interactive} data-ready={ready || undefined}>
        {(back || showProgress) && (
          <div className={s.bar}>
            {back && (
              <button type="button" className={s.back} onClick={back}>
                <Chevron />
                Back
              </button>
            )}
            {showProgress && (
              <p className={s.progress}>
                <span>{progress}</span>
                <span className={s.track} aria-hidden="true">
                  {Array.from({ length: STEPS }, (_, i) => (
                    <span key={i} data-state={i + 1 < stepNumber[step] ? 'done' : i + 1 === stepNumber[step] ? 'now' : undefined} />
                  ))}
                </span>
              </p>
            )}
          </div>
        )}
        <div className={`${s.layout} ${step === 'review' || !showProgress ? s.layoutReview : ''}`}>
          {summary}
          <div className={`${s.stage} ${showProgress ? '' : s.stageShort}`}>
            {notice}
            {inferred}
            {view === 'salon' && locationStep()}
            {view === 'handoff' && location && handoffStep(location)}
            {view === 'family' && location && familyStep(location)}
            {view === 'service' && location && family && serviceStep(location, family)}
            {view === 'option' && service && optionStep(service)}
            {view === 'review' && location && family && service && option && reviewStep(location, family, service, option)}
          </div>
        </div>
        <p role="status" className="visually-hidden">
          {announce}
        </p>
      </div>
    </section>
  );
}
