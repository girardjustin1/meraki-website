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
 * into servicePageCopy above. Wording: the copywriter's Dec 4, 2026 text, written after the owner's Dec 2
 * answers. The three HydraFacial pages joined on Dec 8: she confirmed a genuine HydraFacial machine.
 * @type {Record<string, string[]>}
 */
export const servicePageCopyDraft = {
  // Nov 30, 2026, unchanged on Dec 4. The owner confirmed tips are used, that acrylics hold their shape between
  // visits, and that the technician helps you decide (Dec 2).
  'acrylic-nails': [
    'Acrylic nails are made by mixing a liquid and a powder into a bead that your technician shapes over your natural nail, or over a tip for extra length. It sets hard, then it is filed, shaped and finished with regular polish or gel polish. Both our Lynnfield and Newburyport salons offer full sets and refills.',
    'Acrylics suit you if you want length, or a strong nail that holds its shape between visits. As your natural nail grows, a refill fills in the gap at the base, so you don’t need a new full set each time. If a nail chips or lifts within 5 days of your visit, tell us and send a photo, and we’ll fix it at no charge.',
    'Not sure which to choose? Gel X uses soft-gel tips for length and shape without acrylic. Builder gel is a gel overlay that adds strength and structure to your natural nails. Acrylic is built up by hand, so it can be shaped to the length you want and refilled as it grows. Your technician can help you decide at your visit.',
  ],
  // Dec 4. Both salons and the private room: the owner, Dec 2. What a deep bikini covers is still open.
  'bikini-brazilian-waxing': [
    'Bikini and Brazilian waxing at Meraki comes in three options: a basic bikini, a deep bikini or a Brazilian wax. Warm wax removes hair from the root, unlike shaving, and your service is done in a private room. Both our Lynnfield and Newburyport salons offer bikini and Brazilian waxing.',
    'Not sure which to book? A basic bikini tidies the line that shows outside a swimsuit, a deep bikini goes further in, and a Brazilian removes the hair from the whole area. If you’re unsure, tell us when you arrive and we’ll talk it through before we start.',
    'For your first wax, let the hair grow to about a quarter of an inch, roughly the length of a grain of rice, so the wax has something to hold. After shaving, that usually takes two to three weeks.',
  ],
  // Dec 4. Clients choose their shape (the owner, Dec 2: not "the same even shape"). Gel X has the 5-day window.
  'gel-x-full-set': [
    'Gel X nails are soft-gel tips, shaped to the length you want, bonded to your natural nails with gel and cured under an LED lamp. They give you length and shape without acrylic. Both our Lynnfield and Newburyport salons offer Gel X full sets and refills.',
    'Gel X suits you if you want extensions that feel light on your nails. You choose the length and shape at your visit, and gel color is included in your set. When your natural nails grow out, book a refill rather than a new full set.',
    'If a Gel X nail chips or lifts within 5 days of your visit, tell us and send a photo, and we’ll fix it at no charge. To change your color between refills, book a Gel X polish application.',
  ],
  // Dec 4. The top coat is cured under an LED lamp, and dip has the 5-day enhancement window (the owner, Dec 2).
  'dip-powder': [
    'Dip powder nails give you strong, glossy color. Your technician brushes on a base, dips each nail into colored powder, and repeats until the color is even, then finishes with a top coat cured under an LED lamp.',
    'Choose dip on your natural nails, a full set with tips for extra length, or a fill when your set grows out. A French finish can be added to any dip service. Both our Lynnfield and Newburyport salons offer dip powder.',
    'Dip counts as a nail enhancement, so if a nail chips or lifts within 5 days of your visit, tell us and send a photo, and we’ll fix it at no charge. Ready for a change? You can add removal when you book.',
  ],
  // Dec 4. Any of the three lash sets suits a first visit (the owner, Dec 2), so classic is no longer singled out.
  'classic-lash-extensions': [
    'Classic lash extensions place one extension on each of your natural lashes, for added length and a clean, natural-looking result. They look like your own lashes, only longer. New to extensions? Any of our three lash sets is a good place to start.',
    'Your lash artist applies each extension by hand while you rest with your eyes closed, so plan to lie back and relax for the whole appointment. Come with clean lashes and no mascara, so the extensions can bond well.',
    'To keep your eyelash extensions full, book a refill at 2, 3 or 4 weeks after your last visit. Both our Lynnfield and Newburyport salons offer classic lash extensions.',
  ],
  // Nov 30, unchanged on Dec 4. Fans are made by hand (the owner, Dec 2).
  'light-volume-lash-extensions': [
    'Light volume lash extensions use small fans of two to three fine extensions on each natural lash. The result is softer and fuller than a classic set while still looking natural. You may also see this set called 2D to 3D.',
    'It suits you if you’d like more fullness than a classic set, or if your natural lashes are sparse in places. Each fan is made by hand during your appointment, so it takes a little longer than a classic set.',
    'To keep your set full, book a refill at 2, 3 or 4 weeks. Both our Lynnfield and Newburyport salons offer light volume lashes. For a fuller look, see our Russian volume set. For a lighter one, see our classic lash extensions.',
  ],
  // Dec 4. "Longest" is gone (a superlative), and so is the line that sent new guests to classic.
  'russian-volume-lash-extensions': [
    'Russian volume lash extensions use fans of four or more ultra-fine extensions on each natural lash, for a full, dark lash line. You may also see this set called 4D+. It’s the fullest of our three lash sets.',
    'Because each extension is ultra-fine, a full look doesn’t have to feel heavy. It suits you if you want lashes that stand out, for an event or every day. The appointment is longer than a classic or light volume set, so plan time to relax.',
    'Regular refills keep your fans full. Book one at 2, 3 or 4 weeks after your last visit, and your lash artist will go over the options with you. Both our Lynnfield and Newburyport salons offer Russian volume lashes.',
  ],
  // Dec 4. Offered at both salons; a lash tint can be added in the same visit (the owner, Dec 2).
  // Dec 8: the tint line names Lynnfield, since lash tinting is Lynnfield only until the owner confirms Newburyport.
  'elleebana-lash-lift': [
    'An ElleeBana lash lift curls your natural lashes from the root and sets them in place, so they look longer and more open without extensions. There’s nothing to refill: the curl grows out with your natural lashes. Both our Lynnfield and Newburyport salons offer lash lifts.',
    'It suits you if you like your own lashes but want them to show more, without reaching for a lash curler every morning. At our Lynnfield salon, you can add a lash tint in the same visit, to darken your lashes as well as lift them.',
    'For the first 24 hours after your lift, keep your lashes dry, stay away from steam and don’t use a lash curler. Your lash artist will go over aftercare with you before you leave and answer any questions.',
  ],
  // Dec 4. Lasts about six to eight weeks and is offered in Lynnfield only (the owner, Dec 2).
  'brow-lamination': [
    'Brow lamination sets your brow hairs in a brushed-up shape, so your brows look fuller and more even. It works with your own hairs, with no extensions or pencil, and the shape lasts about six to eight weeks.',
    'It suits you if your brows grow in different directions, look sparse in places, or won’t stay put. You can book facial waxing in the same visit to tidy the shape, and brow tinting adds color and depth. Brow lamination is offered at our Lynnfield salon.',
    'For the first day, keep your brows dry and free of makeup. After that, brush them into place each morning to keep the shape between visits.',
  ],
  // Dec 4. No longer held: the owner confirmed a genuine HydraFacial machine (Dec 2), so the names can be used.
  'signature-hydrafacial': [
    'The Signature HydraFacial is our core HydraFacial treatment. In one visit, your esthetician cleanses, exfoliates, extracts and hydrates your skin, step by step, using a HydraFacial device and serums.',
    'It suits you if you want skin that looks brighter and smoother, or a regular reset alongside your skin care at home. You can add a booster or LED light therapy when you book, so we can allow the time.',
    'HydraFacials are offered at our Lynnfield salon only. Our esthetician’s appointments are limited each week, so book ahead for the day you want. Tell us about the skin care products you use when you arrive.',
  ],
  // Dec 4. Different products target specific skin concerns (the owner, Dec 2). The copy makes no treatment claim.
  'clarifying-hydrafacial': [
    'The Clarifying HydraFacial is a HydraFacial for congested, blemish-prone skin. It follows the same cleanse, exfoliation, extraction and hydration steps as our Signature HydraFacial, with products chosen to target those concerns.',
    'It suits you if you’re dealing with clogged pores, breakouts or oily areas. Tell your esthetician about the skin care products you use and any recent treatments, so they can plan your visit around your skin.',
    'HydraFacials are offered at our Lynnfield salon only, and appointments are limited, so book ahead. Not sure whether Signature or Clarifying is right for you? Book the closer match and ask your esthetician at your visit.',
  ],
  // Dec 4. The Platinum's added steps are still to come from the owner, so the copy says only "added steps".
  'platinum-hydrafacial': [
    'The Platinum HydraFacial is the fullest of our three HydraFacials. It includes the cleanse, exfoliation, extraction and hydration of our Signature HydraFacial, with added steps for a deeper, longer treatment.',
    'It suits you if you want more time and care in one visit, before an event or as a seasonal treat. Your appointment is longer than the Signature or Clarifying, so plan time to relax.',
    'The Platinum is offered at our Lynnfield salon only. Appointments with our esthetician are limited, so if you have an event in mind, book a few days ahead. Tell us about the skin care you use when you arrive.',
  ],
};

/**
 * What the owner is still asked to check on a draft, shown in the staging note. Only the questions that
 * are open: she answered the rest on Dec 2, 2026. A page with no entry has nothing open.
 * @type {Record<string, string[]>}
 */
export const servicePageCopyChecks = {
  'bikini-brazilian-waxing': ['what a deep bikini covers (the page says it “goes further in”)'],
  'platinum-hydrafacial': ['what the Platinum’s added steps are', 'anything guests should know about the hours after a Platinum'],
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
