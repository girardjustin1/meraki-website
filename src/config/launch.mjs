// @ts-check
/**
 * LAUNCH SETTINGS: the few values that change what search engines, analytics
 * and crawlers see. Read by astro.config.mjs at build time and by the pages.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ THE LAUNCH SWITCH is the environment variable SITE_ENV.                  │
 * │                                                                          │
 * │   SITE_ENV=production  The real site on https://www.merakispainc.com.    │
 * │                        Canonical, sitemap and Open Graph URLs use that   │
 * │                        domain, pages can be indexed, GA4 and Clarity     │
 * │                        load.                                             │
 * │   anything else        Staging (the default). Every page carries         │
 * │                        <meta name="robots" content="noindex">, and       │
 * │                        analytics events are only written to the browser  │
 * │                        console.                                          │
 * │                                                                          │
 * │ Set SITE_ENV=production in ONE place only: the Vercel project's          │
 * │ Production environment variables, on launch day. Preview deployments,   │
 * │ GitHub Pages and local builds never set it, so they stay noindex.        │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * Check it with `npm run check:launch`, which builds both ways and fails if
 * staging is indexable or production is not.
 */

/** The real domain. Production canonicals, sitemap and share links use it. */
export const PRODUCTION_ORIGIN = 'https://www.merakispainc.com';

/** GA4 measurement ID. The same property the Wix site reports to, so history continues. */
export const GA4_ID = 'G-DZWX8424F7';

/**
 * Microsoft Clarity project ID. Paused Dec 11, 2026 (legal risk of session
 * replay); keep it empty. Do not add Clarity, another session-replay tool or an
 * ad pixel without a consent setup, an updated Privacy Policy and approval.
 * If set, Clarity loads on production builds only.
 */
export const CLARITY_ID = '';

/**
 * AI crawler policy for robots.txt. Decided Dec 11, 2026: allow.
 *   'allow'  AI search and training crawlers may read the site.
 *   'block'  The crawlers listed in AI_CRAWLERS are disallowed.
 * Ordinary search engines (Googlebot, Bingbot) are allowed either way.
 */
export const AI_CRAWLER_POLICY = /** @type {'allow' | 'block'} */ ('allow');

/** User agents the AI_CRAWLER_POLICY applies to. */
export const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Bytespider',
  'Meta-ExternalAgent',
];

/**
 * THE JOURNAL AT LAUNCH. NEEDS MERAKI'S DECISION: all seven articles are drafts,
 * and nobody has yet confirmed who wrote or checked them.
 *   'hidden'          Option (b), the default. No journal links or article rows
 *                     anywhere on the site. /journal/ and the articles still
 *                     build (for review) but are noindex and out of the sitemap.
 *   'homepage-three'  Option (a). Publish the three articles the home page
 *                     shows (JOURNAL_HOMEPAGE_THREE): they become indexable and
 *                     the journal rows show only those three. /journal/ itself
 *                     stays noindex while it is this thin.
 *   'live'            After launch: an article is published when its
 *                     frontmatter says draft: false, and /journal/ is indexed.
 */
// Nov 30, 2026: the owner thinks articles are valuable at launch ("teach more about each service").
// Dec 6, 2026: she has seen the articles, and Justin decided to publish them, so the Journal is live.
// Dec 8, 2026: the HydraFacial article, held over the trademark question, is published too: she confirmed
// on Dec 2 that the salon uses a genuine HydraFacial machine.
export const JOURNAL_LAUNCH = /** @type {'hidden' | 'homepage-three' | 'live'} */ ('live');

/** The three newest articles, the ones the home page shows. Used by 'homepage-three'. */
export const JOURNAL_HOMEPAGE_THREE = ['your-first-hydrafacial', 'your-first-visit-to-meraki-spa', 'how-long-should-hair-be-before-waxing'];

/**
 * CAREERS PAGES. NEEDS THE OWNER'S APPROVAL of each job post (Dec 9, 2026).
 *   false  The default. Staging and Storybook build /careers/… for review, noindex
 *          and out of the sitemap, and nothing links to it. The production build
 *          leaves the pages out entirely, so a draft can never reach the live site.
 *   true   The owner has approved the post and every [placeholder] is filled in:
 *          production builds the pages, they are indexed and listed in the sitemap.
 */
export const CAREERS_LIVE = false;

/**
 * THE INSTAGRAM LINK PAGE, /links/. NEEDS THE OWNER'S APPROVAL of its wording (Dec 30, 2026).
 *   false  The default. Staging and Storybook show it for review, marked as a draft.
 *          The production build leaves it out, so the address is a 404 on the live site.
 *   true   The owner has approved it: production builds /links/, noindex and out of the
 *          sitemap (it is for people coming from Instagram), and the marketing kit gives
 *          its address for the Instagram bio.
 */
export const LINKS_LIVE = false;

/** Whether the site links to the Journal at all (menu, footer, help links, article rows). */
export const journalVisible = JOURNAL_LAUNCH !== 'hidden';

/** Whether /journal/ itself may be indexed. */
export const journalIndexIndexable = JOURNAL_LAUNCH === 'live';

/**
 * Whether one article is published under the current JOURNAL_LAUNCH setting.
 * @param {string} slug
 * @param {boolean} draft the article's own frontmatter flag
 */
export function isArticleLive(slug, draft) {
  if (JOURNAL_LAUNCH === 'hidden') return false;
  if (JOURNAL_LAUNCH === 'homepage-three') return JOURNAL_HOMEPAGE_THREE.includes(slug);
  return !draft;
}

/**
 * Resolve the build target from the environment. Only the exact value
 * "production" turns the real site on; a typo or a missing value stays staging.
 * @param {Record<string, string | undefined>} env
 */
export function resolveLaunch(env) {
  const production = env.SITE_ENV === 'production';
  const base = env.BASE_PATH ?? '/';
  if (production && base !== '/') {
    throw new Error(`SITE_ENV=production needs the site at the domain root, but BASE_PATH is "${base}".`);
  }
  // Staging canonicals point at wherever the staging copy is served, so they never claim the real domain.
  const stagingOrigin = env.SITE_URL ?? (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : PRODUCTION_ORIGIN);
  return {
    siteEnv: production ? 'production' : 'staging',
    site: production ? PRODUCTION_ORIGIN : stagingOrigin,
    base,
  };
}
