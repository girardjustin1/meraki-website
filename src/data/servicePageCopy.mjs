// @ts-check
/**
 * SINGLE-SERVICE PAGE COPY (audit, Nov 24, 2026).
 *
 * The 40-odd pages under /services/<service>/ share 80 to 87% of their wording:
 * only the name, price, time and salon change, so even Signature and Platinum
 * HydraFacial read alike. Each page needs a few sentences of its own about the
 * treatment. Those are facts about what Meraki does, so they come from Meraki
 * (or are checked by Meraki), never written here from guesses.
 *
 * servicePageCopy  Meraki-approved paragraphs, by service slug. A page shows
 *                  them, under "About this treatment", as soon as they are here.
 * SERVICE_COPY_FIRST  The pages that need copy first: the most-searched
 *                  treatments and the ones that read most alike.
 * SERVICE_PAGES_WITHOUT_COPY  What search engines see of a page with no copy yet.
 *   'index'  (the default) indexed and in the sitemap, as today.
 *   'hold'   noindex, out of the sitemap, and its canonical points at its family
 *            page (/services/<family>/), until its copy arrives. Google reads
 *            noindex and a canonical to another page as mixed signals and may
 *            follow either; both say "not this page", which is the point.
 *
 * Read by the service pages and by astro.config.mjs (sitemap), so it is plain JS.
 */

/** @type {Record<string, string[]>} */
export const servicePageCopy = {};

/**
 * DRAFTS WAITING FOR MERAKI'S APPROVAL. Shown on staging and in Storybook, with a note, so the layout can
 * be checked; never on the live site (PUBLIC_SITE_ENV=production). Once the owner approves a draft, move it
 * into servicePageCopy above. Wording: the copywriter, reference/copy/SERVICE_PAGE_COPY.md.
 * @type {Record<string, string[]>}
 */
export const servicePageCopyDraft = {
  // Nov 30, 2026. Confirmed: both salons, full set and refill, regular or gel polish, and chips or lifting
  // fixed free within 5 days for enhancements (the owner, Nov 30). Beyond her confirmed facts: how acrylics
  // are applied, and "your technician can help you decide".
  'acrylic-nails': [
    'Acrylic nails are made by mixing a liquid and a powder into a bead that your technician shapes over your natural nail, or over a tip for extra length. It sets hard, then it is filed, shaped and finished with regular polish or gel polish. Both our Lynnfield and Newburyport salons offer full sets and refills.',
    "Acrylics suit you if you want length, or a strong nail that holds its shape between visits. As your natural nail grows, a refill fills in the gap at the base, so you don’t need a new full set each time. If a nail chips or lifts within 5 days of your visit, tell us and send a photo, and we’ll fix it at no charge.",
    'Not sure which to choose? Gel X uses soft-gel tips for length and shape without acrylic. Builder gel is a gel overlay that adds strength and structure to your natural nails. Acrylic is built up by hand, so it can be shaped to the length you want and refilled as it grows. Your technician can help you decide at your visit.',
  ],
  // Nov 30, 2026: eight copy-first pages, SEO-checked. The three HydraFacial pages are held (trademark question).
  'bikini-brazilian-waxing': [
    "Bikini and Brazilian waxing at Meraki comes in three options: a basic bikini, a deep bikini or a Brazilian wax. Warm wax removes hair from the root, unlike shaving, and your service is done privately.",
    "Not sure which to book? A basic bikini tidies the line that shows outside a swimsuit, a deep bikini goes further in, and a Brazilian removes the hair from the whole area. If you’re unsure, tell us when you arrive and we’ll talk it through before we start.",
    "For your first wax, let the hair grow to about a quarter of an inch, roughly the length of a grain of rice, so the wax has something to hold. After shaving, that usually takes two to three weeks.",
  ],
  'gel-x-full-set': [
    "Gel X nails are soft-gel tips, shaped to the length you want, bonded to your natural nails with gel and cured under a lamp. They give you length and shape without acrylic. Both our Lynnfield and Newburyport salons offer Gel X full sets and refills.",
    "Gel X suits you if you want extensions that feel light on your nails. Because each tip comes pre-shaped, every nail in your set has the same even shape. When your natural nails grow out, book a refill rather than a new full set.",
    "If a Gel X nail chips or lifts within 5 days of your visit, tell us and send a photo, and we’ll fix it at no charge. Not sure whether Gel X, acrylic or builder gel is right for you? Your technician can help you decide at your visit.",
  ],
  'dip-powder': [
    "Dip powder nails give you strong, glossy color. Your technician brushes on a base, dips each nail into colored powder, and repeats until the color is even, then seals it with a top coat. Dip doesn’t need a lamp to set.",
    "Choose dip on your natural nails, a full set with tips for extra length, or a fill when your set grows out. A French finish can be added to any dip service. Both our Lynnfield and Newburyport salons offer dip powder.",
    "Dip suits you if you want a sturdy finish that stands up to everyday wear, at work and at home. When you’re ready for a change, ask for removal when you book, so we can allow the time before your next service.",
  ],
  'classic-lash-extensions': [
    "Classic lash extensions place one extension on each of your natural lashes, for added length and a clean, natural-looking result. They look like your own lashes, only longer, which makes a classic set a good first choice if you’re new to extensions.",
    "Your lash artist applies each extension by hand while you rest with your eyes closed, so plan to lie back and relax for the whole appointment. Come with clean lashes and no mascara, so the extensions can bond well.",
    "To keep your eyelash extensions full, book a refill at 2, 3 or 4 weeks, depending on how quickly your natural lashes shed. Both our Lynnfield and Newburyport salons offer classic lash extensions.",
  ],
  'light-volume-lash-extensions': [
    "Light volume lash extensions use small fans of two to three fine extensions on each natural lash. The result is softer and fuller than a classic set while still looking natural. You may also see this set called 2D to 3D.",
    "It suits you if you’d like more fullness than a classic set, or if your natural lashes are sparse in places. Each fan is made by hand during your appointment, so it takes a little longer than a classic set.",
    "To keep your set full, book a refill at 2, 3 or 4 weeks. Both our Lynnfield and Newburyport salons offer light volume lashes. For a fuller look, see our Russian volume set. For a lighter one, see our classic lash extensions.",
  ],
  'russian-volume-lash-extensions': [
    "Russian volume lash extensions use fans of four or more ultra-fine extensions on each natural lash, for a full, dark lash line. You may also see this set called 4D+. It’s the fullest of our three lash sets.",
    "Because each extension is ultra-fine, a full look doesn’t have to feel heavy. It suits you if you want lashes that stand out, for an event or every day. The appointment is longer than a classic or light volume set, so plan time to relax.",
    "Fans keep their fullness longest with regular refills, booked at 2, 3 or 4 weeks. Your lash artist can suggest the timing that suits your lashes. Both our Lynnfield and Newburyport salons offer Russian volume lashes. New to extensions? Start with our classic lash extensions.",
  ],
  'elleebana-lash-lift': [
    "An ElleeBana lash lift curls your natural lashes from the root and sets them in place, so they look longer and more open without extensions. There’s nothing to refill: the curl grows out with your natural lashes over time.",
    "It suits you if you like your own lashes but want them to show more, without reaching for a lash curler every morning. You can add a lash tint in the same visit, to darken your lashes as well as lift them.",
    "For the first 24 hours after your lift, keep your lashes dry, stay away from steam and don’t use a lash curler. Your lash artist will go over aftercare with you before you leave and answer any questions.",
  ],
  'brow-lamination': [
    "Brow lamination sets your brow hairs in a brushed-up shape, so your brows look fuller and more even. It works with your own hairs, with no extensions or pencil, and the shape stays in place for weeks.",
    "It suits you if your brows grow in different directions, look sparse in places, or won’t stay put. You can book facial waxing in the same visit to tidy the shape, and brow tinting adds color and depth. For the first day, keep your brows dry and free of makeup, then brush them into place each morning.",
  ],
};

/**
 * What the owner is asked to check on each draft, shown in the staging note. From the copywriter's
 * reference/copy/SERVICE_PAGE_COPY.md ("For the owner to check").
 * @type {Record<string, string[]>}
 */
export const servicePageCopyChecks = {
  'acrylic-nails': ['how acrylics are applied: tips, forms or both?', '"holds its shape between visits" and how refills work', '"your technician can help you decide"'],
  'bikini-brazilian-waxing': ['what basic bikini, deep bikini and Brazilian each cover ("the whole area" for a Brazilian?)', '"done privately": a closed room at both salons?', 'a quarter of an inch, two to three weeks after shaving', 'offered at both salons? (not stated yet)'],
  'gel-x-full-set': ['how Gel X is applied', '"feel light" and "the same even shape"', 'does Gel X get the 5-day touch-up window?', 'is gel color included, or the separate Gel X polish application?'],
  'dip-powder': ['how dip is applied, and that it needs no lamp', 'is the dip full set done with tips?', 'can removal be added when booking?', 'does dip get the 3-day or the 5-day touch-up window? (not in the copy yet)'],
  'classic-lash-extensions': ['"a good first choice if you\'re new to extensions"', 'eyes closed throughout, clean lashes and no mascara: Meraki\'s prep advice?', 'refill timing depends on how quickly lashes shed'],
  'light-volume-lash-extensions': ['are fans made by hand during the appointment, or pre-made?', '"sparse in places" as a reason to choose light volume'],
  'russian-volume-lash-extensions': ['"a full look doesn\'t have to feel heavy"', '"fans keep their fullness longest with regular refills"'],
  'elleebana-lash-lift': ['can a lash tint be added in the same visit?', 'the 24-hour aftercare: dry, no steam, no lash curler; gone over with every guest?', 'offered at both salons? (not stated yet)'],
  'brow-lamination': ['how many weeks the shape lasts', 'can brow tinting be added in the same visit?', 'first-day aftercare: dry, no makeup, then brush into place', 'offered at both salons? (not stated yet)'],
};

export const SERVICE_COPY_FIRST = [
  'bikini-brazilian-waxing',
  'gel-x-full-set',
  // Acrylic nails: its own page since Nov 30, 2026; about 2,400 searches a month in Massachusetts.
  'acrylic-nails',
  'dip-powder',
  'classic-lash-extensions',
  'light-volume-lash-extensions',
  'russian-volume-lash-extensions',
  'elleebana-lash-lift',
  'brow-lamination',
  'signature-hydrafacial',
  'clarifying-hydrafacial',
  'platinum-hydrafacial',
];

export const SERVICE_PAGES_WITHOUT_COPY = /** @type {'index' | 'hold'} */ ('index');

/** @param {string} slug a service slug */
export const hasPageCopy = (slug) => (servicePageCopy[slug]?.length ?? 0) > 0;

/** Whether this service's page is held back from search engines under the current setting. @param {string} slug */
export const serviceHeldBack = (slug) => SERVICE_PAGES_WITHOUT_COPY === 'hold' && !hasPageCopy(slug);
