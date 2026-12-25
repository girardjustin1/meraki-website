/**
 * GA4 events for the two actions that matter most: starting a booking in Meevo
 * and calling a salon. One delegated click listener covers every link on the
 * page, so a new button needs no tracking code of its own.
 *
 *   book_click   any link to Meevo online booking. Params: salon, service, link_url,
 *                source_button (which button, from data-book-button: e.g. location-hero,
 *                mobile-bar, book-chooser; "other" when the link has none; Dec 14, 2026),
 *                plus the landing campaign (below).
 *   gift_card_click  any link to Meevo's gift card shop (Dec 25, 2026). Params: link_url,
 *                source_button (which button, from data-gift-button; "other" when the
 *                link has none), plus the landing campaign. Kept apart from book_click,
 *                so gift cards never count as bookings, and never goes through the
 *                hand-off screen.
 *   phone_click  any tel: link. Params: salon, phone, plus the landing campaign.
 *   book_interstitial  the screen between a Book link and Meevo (src/v2/handoff.ts).
 *                Params: action (shown, continue, auto, stay), salon, service.
 *                With it on, book_click is sent when the guest leaves for Meevo.
 *   book_step    a step of the /book/ chooser was shown (sent by BookFlowV2 via
 *                trackStep, once per step view). Params: step, salon, service.
 *                step is one of: salon, handoff, family, service, option, review.
 *                Comparing the counts per step shows where guests drop off; the
 *                Meevo click that follows is still the book_click above.
 *
 * Campaign tags (Dec 9, 2026). GA4 reads the UTM tags and gclid from the page
 * address itself, by session. Every booking or phone click also carries the
 * tags the visit landed with, as landing_source, landing_medium and
 * landing_campaign, so a Meevo booking can later be matched to its campaign.
 * They are kept in sessionStorage (this tab only, gone when it closes) and are
 * never added to Meevo links. Not named campaign_*: gtag treats those as
 * overrides of its own campaign fields.
 *
 * GA4 joins a visit here to the same visit on Meevo by adding a code (_gl) to
 * Meevo links as they are clicked (Dec 25, 2026). It differs for every visitor,
 * so link_url is sent without it.
 *
 * Salon and service come from data attributes on the link or its nearest
 * ancestor (data-salon="lynnfield", data-service="gel-x-full-set"). A salon's
 * own Meevo link or phone number identifies the salon on its own.
 *
 * On staging builds gtag is a stub that writes each event to the console
 * ("[analytics] book_click {...}"), so the events can be checked without
 * sending test traffic to the live GA4 property. See src/config/launch.mjs.
 */
import { locations } from '../data/locations';
import { site } from '../data/site';

type Params = Record<string, string | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const digits = (s: string) => s.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
const salonByPhone = new Map(locations.map((l) => [digits(l.phone), l.slug]));
const salonByBookingUrl = new Map(
  Object.entries(site.salonBookingUrls)
    .filter((entry): entry is [string, string] => typeof entry[1] === 'string')
    .map(([salon, href]) => [href, salon]),
);

/** Meevo online booking, but not the Meevo gift card shop. */
export const isBookingUrl = (href: string) => /(^|\.)meevo\.com\//i.test(href.replace(/^https?:\/\//, '')) && !/egiftapp/i.test(href);

/** Meevo's gift card shop. */
export const isGiftCardUrl = (href: string) => /(^|\.)meevo\.com\/egiftapp/i.test(href.replace(/^https?:\/\//, ''));

/** The link as we wrote it, without the visitor code GA4 adds for cross-domain measurement. */
export const withoutLinker = (href: string) => href.replace(/([?&])_gl=[^&#]*(&|(?=#)|$)/, (_, before: string, after: string) => (after ? before : ''));

const fromContext = (el: Element, attr: 'salon' | 'service' | 'book-button' | 'gift-button') =>
  (el.closest(`[data-${attr}]`) as HTMLElement | null)?.dataset[attr.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())] || undefined;

/* ── Campaign the visit landed with ─────────────────────────────────────── */

const LANDING_KEY = 'meraki:landing';
/** Events that carry the landing campaign: the two actions that lead to a booking, and gift cards. */
const WITH_LANDING = new Set(['book_click', 'phone_click', 'gift_card_click']);

export interface LandingCampaign {
  landing_source?: string;
  landing_medium?: string;
  landing_campaign?: string;
}

/** The campaign in a query string, or null when it has no tags. A Google Ads click with only a gclid counts as google / cpc. Exported for tests and stories. */
export function campaignFrom(search: string): LandingCampaign | null {
  const q = new URLSearchParams(search);
  // GA4 keeps parameter values to 100 characters.
  const get = (key: string) => q.get(key)?.trim().slice(0, 100) || undefined;
  const tagged = { landing_source: get('utm_source'), landing_medium: get('utm_medium'), landing_campaign: get('utm_campaign') };
  if (tagged.landing_source || tagged.landing_medium || tagged.landing_campaign) return tagged;
  if (get('gclid')) return { landing_source: 'google', landing_medium: 'cpc' };
  return null;
}

/** Remember the landing campaign for this visit. A later tagged landing replaces it; an untagged page keeps it. */
export function rememberCampaign(search = typeof window === 'undefined' ? '' : window.location.search) {
  const campaign = campaignFrom(search);
  if (!campaign) return;
  try {
    window.sessionStorage.setItem(LANDING_KEY, JSON.stringify(campaign));
  } catch {
    /* Storage blocked: GA4 still has the session's source; only these extra params are lost. */
  }
}

/** The campaign remembered for this visit, or an empty object. */
export function landingCampaign(): LandingCampaign {
  try {
    return JSON.parse(window.sessionStorage.getItem(LANDING_KEY) ?? '{}') as LandingCampaign;
  } catch {
    return {};
  }
}

export function track(event: string, params: Params) {
  if (typeof window === 'undefined') return;
  const withLanding = WITH_LANDING.has(event) ? { ...params, ...landingCampaign() } : params;
  const clean = Object.fromEntries(Object.entries(withLanding).filter(([, v]) => v));
  window.gtag?.('event', event, clean);
}

/** The event a click on this link should send, if any. Exported for tests and stories. */
export function eventFor(link: HTMLAnchorElement): { name: string; params: Params } | null {
  const href = withoutLinker(link.getAttribute('href') ?? '');
  if (href.startsWith('tel:')) {
    return { name: 'phone_click', params: { salon: fromContext(link, 'salon') ?? salonByPhone.get(digits(href)), phone: href.slice(4) } };
  }
  if (isBookingUrl(href)) {
    return {
      name: 'book_click',
      params: {
        salon: fromContext(link, 'salon') ?? salonByBookingUrl.get(href) ?? 'any',
        service: fromContext(link, 'service') ?? 'any',
        source_button: fromContext(link, 'book-button') ?? 'other',
        link_url: href,
      },
    };
  }
  if (isGiftCardUrl(href)) {
    return { name: 'gift_card_click', params: { source_button: fromContext(link, 'gift-button') ?? 'other', link_url: href } };
  }
  return null;
}

/**
 * The steps of the /book/ chooser (src/v2/components/BookFlowV2.tsx).
 *   salon    choose a salon (each salon without its own Meevo link books straight from here)
 *   handoff  one salon chosen and it has no own Meevo link yet: a single Book button to Meevo
 *   family   type of service (only once the salon has its own Meevo link)
 *   service  a service within that type
 *   option   one of the service's options, when it has several
 *   review   summary and hand-off to the salon's Meevo link
 */
export type BookStep = 'salon' | 'handoff' | 'family' | 'service' | 'option' | 'review';

/** The book_step event for a step view. Exported for stories. */
export function bookStepEvent(step: BookStep, params: { salon?: string; service?: string } = {}) {
  return { name: 'book_step', params: { step, salon: params.salon, service: params.service } as Params };
}

/**
 * Record that a step of the booking chooser was shown. Call it once per step
 * view (from an effect), not on every render. Does nothing on the server.
 * On staging the console stub is defined by enhance(), which may run just after
 * the chooser mounts, so an event that arrives first waits for the page load.
 */
export function trackStep(step: BookStep, params: { salon?: string; service?: string } = {}) {
  if (typeof window === 'undefined') return;
  const event = bookStepEvent(step, params);
  const send = () => track(event.name, event.params);
  if (window.gtag) send();
  else if (document.readyState !== 'complete') window.addEventListener('load', send, { once: true });
  else window.setTimeout(send, 0);
}

let listening = false;

/**
 * Start listening. Safe to call more than once (Astro pages and Storybook both call it).
 * `beforeBooking` may take over a plain click on a Meevo link (the screen
 * between Book and Meevo, src/v2/handoff.ts): when it returns true the
 * navigation is stopped and book_click waits until the guest really leaves.
 * Links inside that screen ([data-handoff]) and new-tab clicks are never taken over.
 */
let beforeBookingHook: ((link: HTMLAnchorElement, params: Params) => boolean) | undefined;

export function trackClicks(root: Document = document, beforeBooking?: (link: HTMLAnchorElement, params: Params) => boolean) {
  // Kept outside the listener, so a later caller (Storybook moving between stories) can add it.
  if (beforeBooking) beforeBookingHook = beforeBooking;
  // Every page calls this on load, so a tagged landing on any page is remembered.
  rememberCampaign();
  if (listening) return;
  listening = true;
  root.addEventListener(
    'click',
    (e) => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const event = eventFor(link);
      if (!event) return;
      const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;
      if (event.name === 'book_click' && plain && beforeBookingHook && !link.closest('[data-handoff]') && beforeBookingHook(link, event.params)) {
        e.preventDefault();
        return;
      }
      track(event.name, event.params);
    },
    { capture: true },
  );
}
