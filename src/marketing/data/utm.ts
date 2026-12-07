/**
 * Campaign URL helpers. Every creative in the kit points at a landing page or
 * a `/book/` deep link, tagged so the visit can be traced back to the channel
 * and the exact creative. The naming convention is documented in
 * Marketing/Overview; keep this file and that page in step.
 */
import { bookHref, type BookTarget } from '../../v2/data/site';

/** The live domain. Printed URLs and QR codes must be absolute. */
export const SITE_ORIGIN = 'https://www.merakispainc.com';

export interface Utm {
  /** Where the click came from: instagram, facebook, tiktok, google, newsletter, print. */
  source: string;
  /** The kind of traffic: paid-social, social, organic, email, qr. */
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
  { channel: 'Instagram organic (link in bio, story link)', source: 'instagram', medium: 'social', content: 'bio-link', note: 'Organic posts cannot carry a link; tag the bio link and story link stickers.' },
  { channel: 'Facebook organic post', source: 'facebook', medium: 'social', content: 'post-service-spotlight' },
  { channel: 'TikTok', source: 'tiktok', medium: 'social', content: 'cover-menu-price', note: 'Use paid-social when the video runs as an ad.' },
  { channel: 'Google Business Profile post', source: 'google', medium: 'organic', content: 'gbp-post-menu-price', note: 'Tagging the post button separates profile clicks from ordinary search visits.' },
  { channel: 'Email', source: 'newsletter', medium: 'email', content: 'hero-button', note: 'Use the name of the send as the campaign for one-off emails.' },
  { channel: 'Print with QR code', source: 'print', medium: 'qr', content: 'letter-flyer-front-desk' },
];
