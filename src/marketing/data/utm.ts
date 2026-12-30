/**
 * Campaign URL helpers. Every creative in the kit points at a landing page or
 * a `/book/` deep link, tagged so the visit can be traced back to the channel
 * and the exact creative. The naming convention is documented in
 * Marketing/Overview; keep this file and that page in step.
 */
import { LINKS_LIVE } from '../../config/launch.mjs';
import { bookHref, type BookTarget } from '../../v2/data/site';

/** The live domain. Printed URLs and QR codes must be absolute. */
export const SITE_ORIGIN = 'https://www.merakispainc.com';

export interface Utm {
  /** Where the click came from: instagram, facebook, tiktok, google, newsletter, print. */
  source: string;
  /** The kind of traffic: paid-social, social, organic, email, qr, cpc (Google Ads), job-board (job posts). */
  medium: string;
  /** The campaign slug, shared by every creative in the campaign. */
  campaign: string;
  /** The creative: format and layout, e.g. feed-1080x1350-portrait-capsule. */
  content?: string;
}

/** Lowercase, hyphens only, so reports never split one campaign into two rows. */
export const utmSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Absolute, tagged URL for a site path. Keeps any query the path already has. */
export const utmUrl = (path: string, utm: Utm, origin = SITE_ORIGIN) => {
  const target = new URL(path, origin);
  target.searchParams.set('utm_source', utmSlug(utm.source));
  target.searchParams.set('utm_medium', utmSlug(utm.medium));
  target.searchParams.set('utm_campaign', utmSlug(utm.campaign));
  if (utm.content) target.searchParams.set('utm_content', utmSlug(utm.content));
  return target.toString();
};

/** Tagged deep link into the booking chooser with the salon and service pre-selected. */
export const utmBookUrl = (target: BookTarget, utm: Utm) => utmUrl(bookHref(target), utm);

/** What guests can read and type: no protocol, no query. */
export const displayUrl = (href: string) => {
  const parsed = new URL(href, SITE_ORIGIN);
  return `${parsed.host.replace(/^www\./, '')}${parsed.pathname.replace(/\/$/, '')}`;
};

export interface ChannelTag {
  channel: string;
  source: string;
  medium: string;
  /** Example utm_content for a typical creative on this channel. */
  content: string;
  note?: string;
}

/** One row per channel the kit covers. The Overview page renders this table. */
export const channelTags: ChannelTag[] = [
  { channel: 'Instagram feed ad', source: 'instagram', medium: 'paid-social', content: 'feed-1080x1350-portrait-capsule' },
  { channel: 'Facebook feed or link ad', source: 'facebook', medium: 'paid-social', content: 'link-1200x628-menu-price' },
  { channel: 'Instagram or Facebook story ad', source: 'instagram', medium: 'paid-social', content: 'story-1080x1920-review-card' },
  // The bio link goes without tags once /links/ is live; until then it is the tagged home page (see trackedLinks).
  LINKS_LIVE
    ? { channel: 'Instagram story link', source: 'instagram', medium: 'social', content: 'story-link', note: 'Organic posts cannot carry a link. The bio link takes no tags: Instagram adds its own.' }
    : { channel: 'Instagram organic (link in bio, story link)', source: 'instagram', medium: 'social', content: 'bio-link', note: 'Organic posts cannot carry a link; tag the bio link and story link stickers.' },
  { channel: 'Facebook organic post', source: 'facebook', medium: 'social', content: 'post-service-spotlight' },
  { channel: 'TikTok', source: 'tiktok', medium: 'social', content: 'cover-menu-price', note: 'Use paid-social when the video runs as an ad.' },
  { channel: 'Google Business Profile post', source: 'google', medium: 'organic', content: 'gbp-post-menu-price', note: 'Tagging the post button separates profile clicks from ordinary search visits.' },
  { channel: 'Email', source: 'newsletter', medium: 'email', content: 'hero-button', note: 'Use the name of the send as the campaign for one-off emails.' },
  { channel: 'Print with QR code', source: 'print', medium: 'qr', content: 'letter-flyer-front-desk' },
];

export interface TrackedLink {
  /** Where the link lives. */
  place: string;
  /** The URL to paste there, or null when it must not carry tags. */
  url: string | null;
  /** When to use it, or why there are no tags. */
  note?: string;
}

const salons = ['lynnfield', 'newburyport'] as const;
const gbp = (campaign: 'gbp-website' | 'gbp-appointment', salon: (typeof salons)[number]) =>
  utmUrl(campaign === 'gbp-website' ? `/locations/${salon}/` : `/book/?location=${salon}`, { source: 'google', medium: 'organic', campaign, content: salon });
const careers = (source: string, medium: string, content: string) =>
  utmUrl('/careers/front-desk-receptionist/', { source, medium, campaign: 'hiring-fdr', content });

/**
 * The exact links for every place Meraki controls (SEO's values, Dec 9, 2026).
 * The Overview page renders this table so each URL can be copied as is.
 * GA4's default channel groups have no slot for the media "qr" and
 * "job-board", so those visits show as Unassigned until a custom channel group
 * is set up in GA4.
 */
export const trackedLinks: TrackedLink[] = [
  ...salons.map((salon) => ({
    place: `Google profile, Website button (${salon === 'lynnfield' ? 'Lynnfield' : 'Newburyport'})`,
    url: gbp('gbp-website', salon),
    note: 'Still counts as Organic Search in GA4; the campaign separates profile clicks from ordinary search visits.',
  })),
  ...salons.map((salon) => ({
    place: `Google profile, Booking link (${salon === 'lynnfield' ? 'Lynnfield' : 'Newburyport'})`,
    url: gbp('gbp-appointment', salon),
    note: 'Live since Dec 14, 2026 at both salons. Opens /book/ with this salon already chosen, then hands off to Meevo.',
  })),
  {
    place: 'Review stand QR code to the Google review form',
    url: null,
    note: 'No tags. The QR opens Google’s review form (via /review/<salon>/), which GA4 never sees.',
  },
  ...salons.map((salon) => ({
    place: `Review stand QR code to the site, if a stand has one (${salon === 'lynnfield' ? 'Lynnfield' : 'Newburyport'})`,
    url: utmUrl(`/locations/${salon}/`, { source: 'print', medium: 'qr', campaign: 'review-stand', content: salon }),
  })),
  LINKS_LIVE
    ? {
        place: 'Instagram bio link',
        url: `${SITE_ORIGIN}/links/`,
        note: 'Paste it as it is, with no tags. Instagram adds its own (ig / social, link_in_bio), and a second set would split Instagram into two sources.',
      }
    : {
        place: 'Instagram bio link',
        url: utmUrl('/', { source: 'instagram', medium: 'social', campaign: 'profile', content: 'bio-link' }),
        note: 'Source “instagram”, not “ig”: Instagram’s in-app browser already sends “ig / social”, so the tag keeps bio clicks apart.',
      },
  { place: 'Facebook page, Website button', url: utmUrl('/', { source: 'facebook', medium: 'social', campaign: 'profile', content: 'page-button' }) },
  {
    place: 'Careers: Indeed post',
    url: careers('indeed', 'job-board', 'company-link'),
    note: 'Only if Indeed shows a link at all; with Indeed Apply or email apply it may not. For when the careers page is live.',
  },
  { place: 'Careers: Google profile post (Newburyport)', url: careers('google', 'organic', 'gbp-post-newburyport'), note: 'For when the careers page is live.' },
  {
    place: 'Careers: school and MassHire emails',
    url: careers('masshire-merrimack-valley', 'email', 'outreach-4b'),
    note: 'The source is the school’s or office’s own slug; MassHire Merrimack Valley is the example.',
  },
  { place: 'Careers: note to a passive candidate', url: careers('outreach', 'email', 'outreach-4a') },
  ...salons.map((salon) => ({
    place: `Google Ads, pedicure campaign from Jan 5 (${salon === 'lynnfield' ? 'Lynnfield' : 'Newburyport'})`,
    url: `${SITE_ORIGIN}/locations/${salon}/`,
    note: `Final URL is the clean page. Turn on auto-tagging (gclid), and set the campaign’s Final URL suffix to utm_source=google&utm_medium=cpc&utm_campaign=pedi-q1-${salon}&utm_term={keyword}.`,
  })),
];
