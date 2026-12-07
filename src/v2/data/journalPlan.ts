/**
 * The Journal content strategy as data: topics, the proposed article list,
 * cadence and internal-link rules. Source: reference/tend-audit/
 * audit-4-content-seo.md, sections 7b and 7c.
 *
 * Everything here is a proposal. Titles need checking against keyword data
 * before they are written, and every factual claim in an article needs to be
 * confirmed by Meraki's staff. Where the audit left a choice open (which seven
 * titles complete the launch seed), the pick is explained in `note`.
 *
 * TODO(client): a named author for the byline (role and licence), and whether a
 * specialist reviews each article ("Reviewed by"). Until then every article is
 * "By Meraki Spa" with no bio (link rule 13).
 * TODO(client): confirm which massage types return to Lynnfield in January
 * 2027. Massage titles 2 to 6 depend on that menu.
 */
import { topicSlug, type JournalCategory } from '../../journal/types';
import type { BookTarget } from './site';

export type TopicSlug = 'nails' | 'lashes-and-brows' | 'skin' | 'waxing' | 'visit-guides' | 'massage';

/** Copy with inline links: plain strings and `{ text, href }` pairs, in order. */
export type Inline = string | { text: string; href: string };

export interface CtaCopy {
  /** Wrap words in *asterisks* for the italic accent. */
  title: string;
  body: string;
}

export interface JournalTopic {
  name: string;
  slug: TopicSlug;
  /** The live Journal category behind `/journal/topic/{slug}/`. Massage has none until the service returns. */
  category?: JournalCategory;
  /** Hubs and pages this topic sends readers (and relevance) to. */
  feeds: { label: string; href: string }[];
  scope: 'both' | 'lynnfield';
  scopeLabel: string;
  /** Two or three sentences for the topic page, linking to the hub(s). */
  intro: Inline[];
  /** Meta description for the topic page. */
  description: string;
  /** What "Book now" pre-selects on the topic page and on its articles. */
  book: BookTarget;
  /** Closing card on articles in this topic. */
  cta: CtaCopy;
  /** Closing card on care articles: a rebook prompt, not a first-visit pitch (link rule 5). */
  careCta?: CtaCopy;
  /** Set while the topic is not being published. */
  hold?: string;
}

/**
 * Slugs follow the live categories in src/journal/types.ts, so the audit's
 * `visiting` topic is `visit-guides` here.
 */
export const journalTopics: JournalTopic[] = [
  {
    name: 'Nails',
    slug: 'nails',
    category: 'Nails',
    feeds: [{ label: 'Nails & pedicures', href: '/services/nails-and-pedicures/' }],
    scope: 'both',
    scopeLabel: 'Lynnfield and Newburyport',
    intro: [
      'Gel, dip, structured gel or classic polish: these guides explain how each one works and how to keep it looking fresh between visits. When you know what you want, the full menu is on our ',
      { text: 'nails and pedicures', href: '/services/nails-and-pedicures/' },
      ' page. Nail services are offered at both salons.',
    ],
    description: 'Guides to gel, dip powder, structured gel, manicures and pedicures from Meraki Spa: how to choose and how to make your nails last.',
    book: { service: 'nails-and-pedicures' },
    cta: { title: 'Fresh nails, *on your schedule*', body: 'Choose your service and a time at either salon. Prices are listed before you book.' },
    careCta: { title: 'Ready for a *fresh set?*', body: 'Book your next manicure at either salon, and mention a removal so time is set aside for it.' },
  },
  {
    name: 'Lashes & brows',
    slug: 'lashes-and-brows',
    category: 'Lashes & brows',
    feeds: [
      { label: 'Lashes', href: '/services/lashes/' },
      { label: 'Brows', href: '/services/brows/' },
    ],
    scope: 'both',
    scopeLabel: 'Lynnfield and Newburyport',
    intro: [
      'How to choose between a lift and extensions, what a refill schedule looks like, and how to care for a new set. See the ',
      { text: 'lash menu', href: '/services/lashes/' },
      ' and our ',
      { text: 'brow services', href: '/services/brows/' },
      ' for options and prices. Both are offered in Lynnfield and Newburyport.',
    ],
    description: 'Guides to lash extensions, lash lifts, brow tinting and brow lamination from Meraki Spa: how to choose, prepare and care for them.',
    book: { service: 'lashes' },
    cta: { title: 'Lashes and brows, *made for you*', body: 'Book a set, a lift or a tint at either salon, and tell us the look you have in mind.' },
    careCta: { title: 'Time for *your refill?*', body: 'Refills are booked at two, three or four weeks. Choose the one that matches your last visit.' },
  },
  {
    name: 'Skin',
    slug: 'skin',
    category: 'Skin',
    feeds: [
      { label: 'Facials', href: '/services/facials/' },
      { label: 'HydraFacials', href: '/services/hydrafacials/' },
    ],
    scope: 'lynnfield',
    scopeLabel: 'Lynnfield only',
    intro: [
      'What to expect from a facial or a HydraFacial, how to prepare, and how to look after your skin afterwards. ',
      { text: 'Facials', href: '/services/facials/' },
      ' and ',
      { text: 'HydraFacials', href: '/services/hydrafacials/' },
      ' are offered at our ',
      { text: 'Lynnfield salon', href: '/locations/lynnfield/' },
      '.',
    ],
    description: 'Guides to facials and HydraFacials at Meraki Spa Lynnfield: what each treatment involves, how to prepare and how to care for your skin after.',
    book: { service: 'facials', location: 'lynnfield' },
    cta: { title: 'Your skin, *looked after*', body: 'Facials and HydraFacials are offered at our Lynnfield salon. Choose a treatment and a time.' },
    careCta: { title: 'Keep the *glow going*', body: 'Book your next facial in Lynnfield whenever it suits you.' },
  },
  {
    name: 'Waxing',
    slug: 'waxing',
    category: 'Waxing',
    feeds: [{ label: 'Waxing', href: '/services/waxing/' }],
    scope: 'both',
    scopeLabel: 'Lynnfield and Newburyport',
    intro: [
      'Plain answers on timing, preparation and aftercare, so your appointment is quick and comfortable. Our ',
      { text: 'waxing menu', href: '/services/waxing/' },
      ' covers face, body, bikini and Brazilian waxing at both salons.',
    ],
    description: 'Waxing guides from Meraki Spa: how long hair should be, how to prepare, what to expect and how to care for your skin afterwards.',
    book: { service: 'waxing' },
    cta: { title: 'Smooth skin, *simply booked*', body: 'Choose the area and a time at either salon. Prices are listed before you book.' },
    careCta: { title: 'Stay on *schedule*', body: 'Book your next wax now, so the timing is already taken care of.' },
  },
  {
    name: 'Visit guides',
    slug: 'visit-guides',
    category: 'Visit guides',
    feeds: [
      { label: 'Locations', href: '/locations/' },
      { label: 'Gift cards', href: '/gift-cards/' },
      { label: 'Before you book', href: '/before-you-book/' },
    ],
    scope: 'both',
    scopeLabel: 'Lynnfield and Newburyport',
    intro: [
      'Everything that makes a visit easier: what to expect the first time, how to plan around an event, and how gift cards work. Start with ',
      { text: 'before you book', href: '/before-you-book/' },
      ', or find ',
      { text: 'your nearest salon', href: '/locations/' },
      '.',
    ],
    description: 'Visit guides from Meraki Spa in Lynnfield and Newburyport: what to expect at your first appointment, planning for events, and gift cards.',
    book: {},
    cta: { title: 'Come and *see us*', body: 'Choose a salon, a service and a time. It takes a few minutes.' },
  },
  {
    name: 'Massage',
    slug: 'massage',
    feeds: [{ label: 'Massage', href: '/services/massage/' }],
    scope: 'lynnfield',
    scopeLabel: 'Lynnfield, from the relaunch',
    intro: ['Massage resumes at our Lynnfield salon in January 2027. Articles follow once the menu is confirmed.'],
    description: 'Massage guides from Meraki Spa Lynnfield.',
    // Never bookable in this build.
    book: {},
    cta: { title: 'Massage returns *in January*', body: 'Massage resumes at our Lynnfield salon in January 2027.' },
    hold: 'Hold until the Lynnfield massage menu is confirmed. No topic page and no articles before then.',
  },
];

/** Topics that have a page today. */
export const liveTopics = journalTopics.filter((t) => t.category);

export const getTopic = (slug: string) => journalTopics.find((t) => t.slug === slug);
export const topicForCategory = (category: string) => journalTopics.find((t) => t.slug === topicSlug(category));

/* ── Proposed articles ─────────────────────────────────── */

export type ArticleFormat = 'explainer' | 'comparison' | 'decision' | 'problem' | 'care' | 'local';
export type ArticleStatus = 'drafted' | 'seed' | 'planned';

export const formatLabels: Record<ArticleFormat, string> = {
  explainer: 'Explainer',
  comparison: 'Comparison',
  decision: 'Decision',
  problem: 'Problem',
  care: 'Care or prep guide',
  local: 'Local or seasonal',
};

export const statusLabels: Record<ArticleStatus, string> = {
  drafted: 'Drafted',
  seed: 'Launch seed',
  planned: 'Backlog',
};

export interface PlannedArticle {
  /** Working title from the audit, in its title case. The published headline may differ. */
  title: string;
  topic: TopicSlug;
  format: ArticleFormat;
  /** drafted: an MDX draft exists. seed: in the 14-article launch set, not yet written. planned: backlog. */
  status: ArticleStatus;
  /** Slug of the draft in src/content/journal/. */
  slug?: string;
  note?: string;
}

export const plannedArticles: PlannedArticle[] = [
  // Nails
  { title: 'Gel vs. Dip Powder: Which Manicure Is Right for You?', topic: 'nails', format: 'comparison', status: 'drafted', slug: 'gel-dip-or-structured-gel', note: 'The draft also covers structured gel.' },
  { title: 'How Long Does a Gel Manicure Last? What to Expect Week by Week', topic: 'nails', format: 'explainer', status: 'planned' },
  { title: 'What Is Structured Gel? Benefits, Wear Time and Who It Suits', topic: 'nails', format: 'explainer', status: 'planned' },
  { title: 'Gel X vs. Acrylic Extensions: How to Choose', topic: 'nails', format: 'comparison', status: 'planned' },
  { title: 'Why Are My Nails Peeling After Gel? Causes and How to Fix It', topic: 'nails', format: 'problem', status: 'planned' },
  { title: 'Gel Manicure Aftercare: How to Make It Last at Home', topic: 'nails', format: 'care', status: 'drafted', slug: 'gel-manicure-aftercare' },
  { title: "How Often Should You Get a Pedicure? A Nail Technician’s Guide", topic: 'nails', format: 'decision', status: 'planned' },
  { title: "Kids' Manicures: What Parents Should Know Before a First Salon Visit", topic: 'nails', format: 'care', status: 'planned' },

  // Lashes and brows
  { title: 'Classic vs. Light Volume vs. Russian Volume Lashes: How to Choose', topic: 'lashes-and-brows', format: 'comparison', status: 'planned' },
  { title: 'How Long Do Lash Extensions Last? Refill Timing Explained', topic: 'lashes-and-brows', format: 'explainer', status: 'planned' },
  { title: 'Lash Lift vs. Lash Extensions: Which Is Right for You?', topic: 'lashes-and-brows', format: 'comparison', status: 'drafted', slug: 'lash-lift-or-extensions' },
  { title: 'What Is Brow Lamination? Results, Timeline and Aftercare', topic: 'lashes-and-brows', format: 'explainer', status: 'seed', note: 'Seed pick: the only piece that gives the brows hub aftercare to link to.' },
  { title: "Brow Tinting vs. Brow Lamination: What’s the Difference?", topic: 'lashes-and-brows', format: 'comparison', status: 'planned' },
  { title: 'How to Prepare for Your First Lash Extension Appointment', topic: 'lashes-and-brows', format: 'care', status: 'seed', note: 'Seed pick: the prep guide the lash service pages and Before you book link to.' },
  { title: "Lash Extension Aftercare: Do’s and Don'ts for the First 48 Hours", topic: 'lashes-and-brows', format: 'care', status: 'drafted', slug: 'lash-extension-aftercare' },
  { title: 'Can You Wear Mascara With Lash Extensions?', topic: 'lashes-and-brows', format: 'problem', status: 'planned' },

  // Skin (facials and HydraFacials, Lynnfield)
  { title: 'What Is a HydraFacial? How It Works and What to Expect', topic: 'skin', format: 'explainer', status: 'drafted', slug: 'your-first-hydrafacial' },
  { title: 'Signature vs. Clarifying vs. Platinum HydraFacial: Which Fits Your Skin?', topic: 'skin', format: 'comparison', status: 'planned' },
  { title: 'HydraFacial vs. a Classic Facial: Which Is Better for You?', topic: 'skin', format: 'comparison', status: 'planned' },
  { title: "How Often Should You Get a Facial? An Esthetician’s Guide", topic: 'skin', format: 'decision', status: 'planned' },
  { title: 'How Long Do HydraFacial Results Last?', topic: 'skin', format: 'explainer', status: 'seed', note: 'Seed pick: covers keeping results going, so the HydraFacials hub has its own care link.' },
  { title: 'After Your Facial: What to Do (and Avoid) for the Next 48 Hours', topic: 'skin', format: 'care', status: 'seed' },
  { title: 'Why Is My Skin So Dry in a New England Winter? Causes and What Helps', topic: 'skin', format: 'problem', status: 'planned' },
  { title: 'How Far Ahead of a Big Event Should You Book a Facial?', topic: 'skin', format: 'decision', status: 'planned' },

  // Waxing
  { title: 'How Long Should Hair Be Before Waxing?', topic: 'waxing', format: 'care', status: 'drafted', slug: 'how-long-should-hair-be-before-waxing' },
  { title: 'Waxing vs. Shaving: Which Is Better for Your Skin?', topic: 'waxing', format: 'comparison', status: 'seed' },
  { title: 'What to Expect During Your First Brazilian Wax', topic: 'waxing', format: 'explainer', status: 'planned' },
  { title: 'How Long Does Waxing Last? A Realistic Timeline', topic: 'waxing', format: 'explainer', status: 'planned' },
  { title: 'Waxing Aftercare: How to Prevent Bumps and Ingrown Hairs', topic: 'waxing', format: 'care', status: 'seed', note: 'Seed pick: the aftercare guide for the waxing hub.' },
  { title: 'Why Do I Get Bumps After Waxing? Causes and Fixes', topic: 'waxing', format: 'problem', status: 'planned' },
  { title: 'Can You Wax While Using Retinol? What to Know Before You Book', topic: 'waxing', format: 'decision', status: 'planned' },
  { title: 'Getting Ready for Beach Season on the North Shore: A Waxing Timeline', topic: 'waxing', format: 'local', status: 'planned' },

  // Visiting and gifting (the local and brand cluster)
  { title: 'Your First Visit to Meraki Spa: What to Expect', topic: 'visit-guides', format: 'care', status: 'drafted', slug: 'your-first-visit-to-meraki-spa' },
  { title: "A North Shore Bride’s Beauty Timeline: Nails, Lashes, Brows and Skin", topic: 'visit-guides', format: 'local', status: 'planned' },
  { title: 'Planning a Spa Morning in Newburyport: Nails, Lashes, Brows and Waxing', topic: 'visit-guides', format: 'local', status: 'planned' },
  { title: 'Nail Salon in Lynnfield: What to Know Before You Book at Meraki Spa', topic: 'visit-guides', format: 'local', status: 'planned' },
  { title: 'How to Choose a Spa Gift Card Amount (and What It Covers)', topic: 'visit-guides', format: 'decision', status: 'seed', note: 'Seed pick: feeds the gift cards page ahead of the holidays.' },
  { title: 'Mother-Daughter Spa Day Ideas on the North Shore', topic: 'visit-guides', format: 'local', status: 'planned' },
  { title: 'Prom Nails and Lashes: A Timeline for North Shore Teens and Parents', topic: 'visit-guides', format: 'local', status: 'planned' },
  { title: 'How Far Ahead Should You Book Holiday Nail Appointments?', topic: 'visit-guides', format: 'decision', status: 'planned' },

  // Massage: held until the Lynnfield menu is confirmed
  { title: 'Massage Returns to Meraki Spa Lynnfield: What to Know', topic: 'massage', format: 'local', status: 'planned' },
  { title: 'Swedish vs. Deep Tissue Massage: Which Is Right for You?', topic: 'massage', format: 'comparison', status: 'planned', note: 'Depends on which massage types return.' },
  { title: 'How Often Should You Get a Massage?', topic: 'massage', format: 'decision', status: 'planned', note: 'Depends on which massage types return.' },
  { title: 'What to Expect at Your First Massage Appointment', topic: 'massage', format: 'explainer', status: 'planned', note: 'Depends on which massage types return.' },
  { title: "Why Am I Sore After a Massage? What’s Normal and What Isn’t", topic: 'massage', format: 'problem', status: 'planned', note: 'Depends on which massage types return.' },
  { title: 'After Your Massage: How to Make the Benefits Last', topic: 'massage', format: 'care', status: 'planned', note: 'Depends on which massage types return.' },
];

/** The 14-article launch set: drafts first, then the pieces still to write. */
export const launchSeed = plannedArticles.filter((a) => a.status !== 'planned').sort((a, b) => Number(b.status === 'drafted') - Number(a.status === 'drafted'));

export const articlesInTopic = (slug: TopicSlug) => plannedArticles.filter((a) => a.topic === slug);
export const planForSlug = (slug: string) => plannedArticles.find((a) => a.slug === slug);

/** Closing-card copy for an article: care pieces get the rebook prompt. */
export const ctaFor = (topic: JournalTopic, format?: ArticleFormat): CtaCopy => (format === 'care' && topic.careCta ? topic.careCta : topic.cta);

/* ── Format mix and cadence ────────────────────────────── */

/** Per topic, mirroring what Tend gives its high-value services. */
export const formatMix: { format: ArticleFormat; perTopic: string; job: string }[] = [
  { format: 'explainer', perTopic: '2', job: '"What is" and "how long does it last" questions.' },
  { format: 'comparison', perTopic: '2', job: '"X vs. Y" with a verdict and a comparison table.' },
  { format: 'decision', perTopic: '1', job: 'Is it right for me, how often, how far ahead.' },
  { format: 'problem', perTopic: '1', job: 'A symptom or worry the reader is searching for.' },
  { format: 'care', perTopic: '1 to 2', job: 'Aftercare and preparation. These are the articles service pages link to.' },
  { format: 'local', perTopic: 'Visit guides only', job: 'Town, season and occasion pieces.' },
];

export interface CadenceStep {
  name: string;
  when: string;
  volume: string;
  detail: string;
}

export const cadence: CadenceStep[] = [
  {
    name: 'Launch seed',
    when: 'At launch',
    volume: '14 articles',
    detail:
      'Two per topic for nails, lashes and brows, skin, waxing and visit guides (one comparison or explainer plus one care or prep guide), plus four more care pieces so every family hub has one to link to.',
  },
  {
    name: 'Steady state',
    when: 'Around the 1st and 15th of each month',
    volume: '2 a month',
    detail: 'Rotate topics so each gets one article every two to three months.',
  },
  {
    name: 'Seasonal bursts',
    when: 'March (prom and weddings), May (summer), November (holidays)',
    volume: '3 to 4 extra each',
    detail: 'All in the visit guides topic.',
  },
  {
    name: 'Massage burst',
    when: 'The month massage returns to Lynnfield',
    volume: '3 to 4 articles',
    detail: 'Published alongside the rebuilt massage hub, once the menu is confirmed.',
  },
  {
    name: 'Refresh',
    when: 'When an article is revised',
    volume: 'No new URL',
    detail: 'Update the "last updated" date. The slug never changes and articles are never re-dated.',
  },
];

/** Where the cadence lands after twelve months. */
export const yearOne = { fromSeedAndSteady: 38, withBursts: 50 };

/* ── Internal-link rules (audit 7c) ────────────────────── */

export type LinkRuleGroup = 'Articles' | 'Service pages and hubs' | 'Locations, home and Journal' | 'Sitewide';

export interface LinkRule {
  id: number;
  group: LinkRuleGroup;
  name: string;
  /** What Meraki does. */
  rule: string;
  /** What the audit observed on Tend, where it measured something. */
  observed?: string;
}

export const linkRules: LinkRule[] = [
  {
    id: 1,
    group: 'Articles',
    name: 'One primary hub per article',
    rule: 'The first mention of the family or service, in the intro or first H2, links to exactly one family hub (or one service page when the article is about a single service).',
    observed: 'Tend links the first mention of the main service in 14 of 14 modern posts.',
  },
  {
    id: 2,
    group: 'Articles',
    name: 'One or two supporting service links',
    rule: 'One or two further links to specific service pages at the "book this" moment. No more than five service links in an article.',
    observed: 'Tend: a median of 2 service links per post, 6 at most.',
  },
  {
    id: 3,
    group: 'Articles',
    name: 'One location link, stated honestly',
    rule: 'Every article names where the service is offered and links that location page, or both. Skin articles link Lynnfield only.',
    observed: 'Tend links studios in 2 of 24 posts.',
  },
  {
    id: 4,
    group: 'Articles',
    name: 'One to three sibling articles',
    rule: 'At least one link to an article in the same topic (comparison to aftercare, explainer to comparison) and, where natural, one to another topic.',
    observed: 'Tend does this in 10 of 24 posts.',
  },
  {
    id: 5,
    group: 'Articles',
    name: 'One closing card with a deep link',
    rule: 'Every article ends with a headline, one sentence and a single Book now button that pre-selects the service, plus Lynnfield for single-location topics. Care articles end with a rebook prompt instead of a first-visit pitch.',
    observed: 'Tend ends 22 of 24 posts this way.',
  },
  {
    id: 6,
    group: 'Articles',
    name: 'Natural anchor text',
    rule: 'One to three natural words for the first hub link ("gel manicure", "lash lift"), varied phrases afterwards. Never "click here", and never the same exact-match anchor twice in one article.',
    observed: 'On Tend, 47 of 74 link anchors are one or two words.',
  },
  {
    id: 7,
    group: 'Articles',
    name: 'FAQ answers carry links too',
    rule: 'Each FAQ block includes one service link and one sibling-article link.',
  },
  {
    id: 8,
    group: 'Service pages and hubs',
    name: 'Service pages link to their care articles',
    rule: 'Each service page has "Before your appointment" and "Aftercare" blocks linking to the matching prep and aftercare articles. Before you book links to every prep article.',
    observed: 'Tend’s strongest pattern: service copy links to short instruction posts.',
  },
  {
    id: 9,
    group: 'Service pages and hubs',
    name: 'Three related articles, filtered by topic',
    rule: 'Every family hub and service page shows three articles from its own topic, with "View all" going to the topic page. Never fall back to the latest three. If a topic has fewer than three, show fewer.',
    observed: 'Tend’s sleep apnea page shows unrelated posts because of this fallback.',
  },
  {
    id: 10,
    group: 'Service pages and hubs',
    name: 'Hubs link down and up',
    rule: 'Hubs link to every service in the family and up to the services index. Service pages link to their hub, two or three sibling services, and the locations that offer them.',
  },
  {
    id: 11,
    group: 'Locations, home and Journal',
    name: 'Location pages',
    rule: 'Link to every family offered there (and omit those that are not), to the team, and to three articles: the latest visit guide plus the two most recent overall.',
  },
  {
    id: 12,
    group: 'Locations, home and Journal',
    name: 'Home',
    rule: 'Shows the latest three articles and links to the Journal index.',
  },
  {
    id: 13,
    group: 'Locations, home and Journal',
    name: 'Article pages',
    rule: 'A breadcrumb (Home, Journal, Topic, Article) with BreadcrumbList schema, a "Related articles" block of three from the same topic, and a byline linking to a team profile with credentials, plus "Reviewed by" where a specialist checked the content.',
    observed: 'Tend has none of these.',
  },
  {
    id: 14,
    group: 'Locations, home and Journal',
    name: 'Journal index and topic pages',
    rule: 'The index lists topic chips. Topic pages open with a two to three sentence intro linking to the family hub, so they pass relevance up to it.',
  },
  {
    id: 15,
    group: 'Sitewide',
    name: 'Nav and footer',
    rule: 'All seven hubs in the nav, both locations in nav and footer, no individual articles in either, and a footer of about 60 links at most.',
  },
  {
    id: 16,
    group: 'Sitewide',
    name: 'Breadcrumbs everywhere',
    rule: 'Every page below the home page has a breadcrumb.',
    observed: 'Tend has none.',
  },
  {
    id: 17,
    group: 'Sitewide',
    name: 'Booking links carry what the page knows',
    rule: 'Location pages pre-select the location, service pages the service, and pages for Lynnfield-only services pre-select both.',
  },
  {
    id: 18,
    group: 'Sitewide',
    name: 'No orphans',
    rule: 'Within a week of publishing, every article is linked from its topic page, at least one hub or service page, and at least one other article. Check in a quarterly crawl.',
  },
];
