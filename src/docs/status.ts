/**
 * Where every piece of work stands. This one file feeds the Status board page
 * (Start Here › Status board). The same five words are used as tags on the
 * stories, so the sidebar's filter can show one status at a time.
 *
 * To move an item: change its `status` here, and change the tag on its stories
 * (search the repo for the old tag). Nothing in the sidebar moves, so no link
 * breaks when a status changes.
 *
 * These pages are public, so people are named by role (the owner, the client)
 * and tools by what they are for (the approvals board).
 */
import { NOV15, SITE_KIT, docs, story } from './components/links';

export type WorkStatus = 'in-progress' | 'in-review' | 'waiting-on-client' | 'on-hold' | 'completed';

export const statusOrder: WorkStatus[] = ['in-review', 'waiting-on-client', 'on-hold', 'in-progress', 'completed'];

export const statusNames: Record<WorkStatus, { label: string; means: string }> = {
  'in-progress': { label: 'In progress', means: 'Being built now.' },
  'in-review': { label: 'In review', means: 'Built and checked. Waiting for a last look, or a decision, before it is merged.' },
  'waiting-on-client': { label: 'Waiting on the client', means: 'Ready on our side. It needs an answer or an approval from Meraki.' },
  'on-hold': { label: 'On hold', means: 'Stopped until something outside the site changes.' },
  completed: { label: 'Completed', means: 'Merged to main and on the preview.' },
};

export interface StatusItem {
  title: string;
  status: WorkStatus;
  /** One or two sentences: what it is and what it waits for. */
  detail: string;
  /** Where it is tracked outside Storybook: a branch, a pull request or a card on the approvals board. */
  where?: string;
  /** Places to look in Storybook: [label, link]. */
  links: [string, string][];
}

/** The round's page as titled today, and the path its Edits stories are pinned to. */
const roundPage = 'Project record/Nov 23 · Launch readiness';
const round = 'Reviews/Nov 23 · Launch readiness';
const services = `${NOV15}/Services`;
/** The path the Instagram profile stories are pinned to. They sit in Project record today. */
const instagramProfile = 'Dec 30/Instagram profile';
/** The path the content calendar's stories are pinned to. */
const contentCalendar = 'Content calendar Jan–Feb 2027';

export const statusItems: StatusItem[] = [
  {
    title: 'January 2027 checklist',
    status: 'in-review',
    detail: 'What to do each day in January, for both salons, with the five objectives on top. The posts come from the content calendar, and Google review replies are on the list every day from January 2. Targets are proposals.',
    where: 'In the online library since Dec 31, 2026, as a draft. The owner has not approved it.',
    links: [['The checklist', story('January 2027 checklist', 'Checklist')]],
  },
  {
    title: 'Content calendar, January and February 2027',
    status: 'in-review',
    detail: 'What to post each week on Google, Instagram, Facebook, Nextdoor and Apple Maps, with the channels, the photos to take and the dates to approve by. January also has a top question each week, answered in a Story or a post. Google review replies are marked as a daily action, not a post. It needs the owner’s OK on the wording.',
    where: 'In the online library since Dec 31, 2026, as a draft. Nothing is posted, and the owner has not approved any wording.',
    links: [
      ['Overview', story(contentCalendar, 'Overview')],
      ['January', story(contentCalendar, 'January')],
      ['February', story(contentCalendar, 'February')],
    ],
  },
  {
    title: 'Dec 31 Client account and customer profile',
    status: 'in-progress',
    detail:
      'Two versions of a client account: just a phone number, or a phone number and a profile. With what the salon and the owner would see, what we would ask and why, points or a coupon, and the privacy policy page it would need.',
    where: 'In the online library since Dec 31, 2026, as drafts. Nothing is on the live site, and the owner has not approved any of it.',
    links: [
      ['Compare the two', story('Dec 31 customer profile', 'Compare versions')],
      ['What we ask, and why', story('Dec 31 customer profile', 'What we ask')],
      ['Privacy policy, revised', story('Dec 31 customer profile', 'Privacy policy')],
    ],
  },
  {
    title: 'Jan 1 Phone bar after the hero',
    status: 'in-review',
    detail: 'On phones, the floating bar with Book now and Call stays away while a page’s own opening buttons are on screen or still to come, and slides up once they have scrolled off the top. Two Book now buttons no longer show at once. Pages that open without buttons, such as articles and FAQs, keep the bar all the time. Layout only.',
    where: 'On a local branch since Jan 1, 2027. Not on the live site yet.',
    links: [
      ['What changed', docs('Project record/Jan 1 · Phone bar after the hero')],
      ['Home, at the top', story(`${NOV15}/Home`, 'Bar After Hero Jan 1')],
      ['Home, past the hero', story(`${NOV15}/Home`, 'Bar After Hero Scrolled Jan 1')],
    ],
  },
  {
    title: 'Dec 31 Floating phone bar',
    status: 'completed',
    detail: 'On phones, Book now and Call sit in a floating pill on every page, in place of the solid bar across the bottom of the screen. It is clear of the iPhone’s swipe bar when the site is opened from Instagram, and a light ring keeps it visible over the dark footer. The Instagram link page has a card to match, with today’s hours above its two Book buttons. Layout only.',
    where: 'Live on the site since Dec 31, 2026. Approved for release.',
    links: [
      ['What changed', docs('Project record/Dec 31 · Floating phone bar')],
      ['The pill', story(`${SITE_KIT}/Page shell`, 'Mobile Bar Pill Dec 31')],
      ['The card on the link page', story('Site pages/Instagram links/Link page', 'Headline 1')],
    ],
  },
  {
    title: 'Dec 31 Room under the phone bar',
    status: 'completed',
    detail: 'On phones, the bar with Book now and Call has more room under its buttons, so they clear the iPhone’s swipe bar when the site is opened from Instagram. The copyright line at the end of the footer, which the bar used to cover, shows again. Layout only.',
    where: 'Went live Dec 31, 2026. The floating phone bar replaced it the same day.',
    links: [
      ['What changed', docs('Project record/Dec 31 · Room under the phone bar')],
      ['The bar', story(`${SITE_KIT}/Page shell`, 'Mobile Bar Room Dec 31')],
    ],
  },
  {
    title: 'Dec 31 Home page photo',
    status: 'completed',
    detail:
      'The home page suggests a real photo of the Lynnfield nail stations to Google and to shared links, in place of an illustration. The same photo now sits beside “The Meraki difference”. A large photo under the hero was tried and stays off. The lake picture also loads in this library again.',
    where: 'Live on the site since Dec 31, 2026. Approved for release.',
    links: [
      ['What changed', docs('Project record/Dec 31 · Home page photo')],
      ['The photo and its crops', story(`${NOV15}/Home`, 'Search Photo Dec 31')],
      ['On the home page', story(`${NOV15}/Home`, 'Salon Photo Dec 31')],
    ],
  },
  {
    title: 'Dec 31 Client Rewards and the call',
    status: 'in-progress',
    detail:
      'Three ideas for the rewards page, with client journeys. Then where Client Rewards goes on the site, how clients see their points, emails, texts, posts and signs. Also a before and after for the HydraFacial boosters, quick answers and branded booking emails.',
    where: 'In the online library since Dec 30, 2026, as drafts. Approved for release there only: the owner has not approved the wording, and nothing on the site has changed. The booster change is in its own pull request.',
    links: [
      ['All the pieces', docs('Project record/Dec 31')],
      ['Rewards page ideas', story('Dec 31 rewards ideas', 'Compare')],
      ['Rewards on the site', story('Dec 31 rewards website', 'Where it goes')],
    ],
  },
  {
    title: 'Dec 30 Instagram profile',
    status: 'in-review',
    detail:
      'A mock-up of the Instagram profile that goes with the link page, headline 1: the profile, its five links, the page and the screen before booking. The page is approved. The name, bio and links still need the owner’s OK, and the profile needs photos of Meraki’s own nails.',
    where: 'In the online library since Dec 30, 2026, as a draft. Approved for release there only: the owner has not approved the name, bio or links, and nothing on Instagram has changed.',
    links: [
      ['Try it', story(instagramProfile, 'Try It')],
      ['Step by step', story(instagramProfile, 'Step By Step')],
      ['The wording', docs('Project record/Dec 29 · Instagram link page')],
    ],
  },
  {
    title: 'Dec 29 Instagram link page',
    status: 'completed',
    detail:
      'A page of our own for the link in the Instagram profile. Round 3 starts from round 1, version C: a new headline, the services in a row you swipe, and wording for people coming from Instagram. The owner approved it with headline 1, “Saw something you like?”.',
    where: 'Live on the site since Dec 31, 2026, at merakispainc.com/links/. The link on Instagram is changed by hand. Approved for release.',
    links: [
      ['All three, side by side', story('Site pages/Instagram links/Link page', 'Side By Side')],
      ['What changed, the wording and round 1', docs('Project record/Dec 29 · Instagram link page')],
    ],
  },
  {
    title: 'Dec 29 SEO report, week of Dec 21–27',
    status: 'in-review',
    detail:
      'The SEO progress pages now cover Christmas week, next to the week before: 476 clicks from Google (566 the week before) and 3,504 times shown (3,349 the week before). Map ranks, Google profile scores, visitor cities, long questions, tagged links and finished online bookings are updated too. Parts that keep an earlier date say so. Nothing changes on the website.',
    where: 'Live in the online library since Dec 29, 2026. Approved for release.',
    links: [
      ['The Overview', docs('SEO progress/Start here/Overview')],
      ['What changed', docs('Project record/Dec 29 · SEO report, week of Dec 21–27')],
    ],
  },
  {
    title: 'Dec 29 Booking counts corrected',
    status: 'in-review',
    detail:
      'Visits that left for the booking page were 78 a day on the old site (49% of visits) and 98 a day on the new site, Dec 11 to 27 (52%). The earlier figures were counted wrong. The new dates include the holiday rush, so no percentage is shown. Nothing changes on the website.',
    where: 'Live in the online library since Dec 29, 2026. Approved for release.',
    links: [
      ['The page', docs('SEO progress/Results/Before vs after the redesign')],
      ['What changed', docs('Project record/Dec 29 · Booking counts corrected')],
    ],
  },
  {
    title: 'Dec 29 Five-day touch-ups',
    status: 'in-review',
    detail:
      'Free touch-ups for gel polish and Dazzle Dry now run 5 days instead of 3, the same as nail enhancements. Regular polish stays the same day. The policies, the FAQs, the Lynnfield page and the gel aftercare article all say so.',
    where: 'Live on the site and in the online library since Dec 29, 2026. Approved for release.',
    links: [
      ['Spa policies', story(`${NOV15}/About & visit`, 'Policies Touch Ups Dec 29')],
      ['What changed', docs('Project record/Dec 29 · Five-day touch-ups')],
    ],
  },
  {
    title: 'Dec 29 Manicure and pedicure descriptions',
    status: 'in-review',
    detail:
      'Five one-line descriptions now match what the owner corrected on Dec 12: the Express, Signature and Seasonal Spa Manicures, and the Signature and Seasonal Spa Pedicures. The Signature Pedicure page and one question on the nails page say the same.',
    where: 'Live on the site and in the online library since Dec 29, 2026. Approved for release.',
    links: [
      ['Express Manicure', story(services, 'Service Detail Express Manicure Line Dec 29')],
      ['Signature Pedicure', story(services, 'Service Detail Signature Pedicure Line Dec 29')],
      ['What changed', docs('Project record/Dec 29 · Manicure and pedicure descriptions')],
    ],
  },
  {
    title: 'Dec 29 HydraFacial tiers and junior times',
    status: 'in-review',
    detail:
      'The Clarifying HydraFacial is no longer offered, so its page and every mention on the site are gone, and its old address leads to the HydraFacials page. Three junior and mini services now show a time: Mini toe polish 10 min, Junior Gel Manicure 30 min and Junior Gel Pedicure 45 min.',
    where: 'Live on the site and in the online library since Dec 29, 2026. Approved for release.',
    links: [
      ['HydraFacials', story(services, 'Family Hub Hydra Facials Two Tiers Dec 29')],
      ['Junior and mini', story(services, 'Service Detail Junior Mini Times Dec 29')],
      ['What changed', docs('Project record/Dec 29 · HydraFacial tiers and junior times')],
    ],
  },
  {
    title: 'Dec 28 Searches to pages',
    status: 'in-review',
    detail:
      'A new SEO progress page: a flow chart of which Google searches bring clicks to which pages, Dec 11 to 26. A second, larger chart shows only the general searches, and a table lists every number. Nothing changes on the website.',
    where: 'Live in the online library since Dec 29, 2026. Approved for release.',
    links: [
      ['The page', docs('SEO progress/Google Search (website)/Searches to pages')],
      ['What changed', docs('Project record/Dec 28 · Searches to pages')],
    ],
  },
  {
    title: 'Dec 26 Three more prices match the booking system',
    status: 'in-review',
    detail:
      'Every service in the booking system was compared with the site. Three prices change at both salons: brow tinting is $25 (the site said $20), waxing half the back is $45 (it said $40) and gel removal without another service is $15 (it said $10).',
    where: 'Live on the site and in the online library since Dec 26, 2026. Approved for release.',
    links: [
      ['Brow tinting', story(services, 'Service Detail Brow Tinting Price Dec 26')],
      ['Body waxing', story(services, 'Service Detail Body Waxing Half Back Price Dec 26')],
      ['What changed', docs('Project record/Dec 26 · Three more prices match the booking system')],
    ],
  },
  {
    title: 'Dec 26 Three prices match the booking system',
    status: 'in-review',
    detail:
      'When the site and the booking system show different prices, the booking system’s price is the right one. Three change: a structured gel refill is $70 (the site said $60), a dip powder fill is $65 (it said $60) and brow lamination is $80 (it said $85). The owner OK’d them on Dec 26.',
    where: 'Live on the site and in the online library since Dec 26, 2026. Approved for release.',
    links: [
      ['Structured gel', story(services, 'Service Detail Structured Gel Refill Price Dec 26')],
      ['Brow lamination', story(services, 'Service Detail Brow Lamination Price Dec 26')],
      ['What changed', docs('Project record/Dec 26 · Three prices match the booking system')],
    ],
  },
  {
    title: 'Dec 26 The owner’s wording, page by page',
    status: 'in-review',
    detail:
      'The wording the owner OK’d on Dec 16 and 17: steps for seven service pages, a short intro for three menus, one Google review line with no stars, and fixes to the FAQs, two articles and four journal topics.',
    where: 'Live on the site and in the online library since Dec 26, 2026. Approved for release.',
    links: [
      ['Lash lift', story(services, 'Service Detail Lash Lift Steps Dec 26')],
      ['Home', story(`${NOV15}/Home`, 'Review Line Dec 26')],
      ['What changed', docs('Project record/Dec 26 · The owner’s wording, page by page')],
    ],
  },
  {
    title: 'Dec 26 Two prices and a privacy line',
    status: 'in-review',
    detail:
      'Brow waxing is $20 at both salons (the site said $18), and a Liquid Gel full set is $90 (it said $80). The owner confirmed both on Dec 17. The Privacy Policy loses one sentence, about what guests enter after they leave our site, and its effective date moves to December 26. The Terms keep December 11.',
    where: 'Live on the site and in the online library since Dec 26, 2026. Approved for release.',
    links: [
      ['Facial waxing', story(services, 'Service Detail Facial Waxing Price Dec 26')],
      ['Liquid Gel', story(services, 'Service Detail Liquid Gel Price Dec 26')],
      ['What changed', docs('Project record/Dec 26 · Two prices and a privacy line')],
    ],
  },
  {
    title: 'Dec 26 Links, narrow phones and page source',
    status: 'in-review',
    detail:
      'Three small repairs. Seven nail pages lose a “Read each step” link that led to a page with no steps; the steps are already above it. On the narrowest phones, buttons, prices and the salon table fit the screen. Our working notes on prices no longer travel in the page source. Nothing else guests read changed.',
    where: 'Live on the site and in the online library since Dec 26, 2026.',
    links: [
      ['Signature manicure', story(services, 'Service Detail Steps Link Manicure Dec 26')],
      ['Gel X, narrow phone', story(services, 'Service Detail Gel X Narrow Dec 26')],
      ['What changed', docs('Project record/Dec 26 · Links, narrow phones and page source')],
    ],
  },
  {
    title: 'Dec 26 Nail pages that fit a phone',
    status: 'in-review',
    detail: 'On phones, the top of 13 nail pages ran off the right side of the screen, because one long button could not wrap. The words fit now and the button wraps. No words changed.',
    where: 'Live on the site (the nail service pages) and in the online library since Dec 26, 2026.',
    links: [
      ['Polish and trims', story(services, 'Service Detail Phone Fit Polish Dec 26')],
      ['What changed', docs('Project record/Dec 26 · Nail pages that fit a phone')],
    ],
  },
  {
    title: 'Dec 25 Empty lists in the text copies',
    status: 'in-review',
    detail:
      'Every page has a plain-text copy for the tools that read websites. In 14 of them a list showed only its numbers or bullets, such as “In this article” on the journal pages. The lists have their words again, and each build now checks for it. The pages guests see do not change.',
    where: 'Live on the site (the text copies) and in the online library since Dec 26, 2026. Approved for release.',
    links: [
      ['Article', story('Site pages/Journal/Article', 'Desktop')],
      ['What changed', docs('Project record/Dec 25 · Empty lists in the text copies')],
    ],
  },
  {
    title: 'Dec 25 Gift card taps',
    status: 'in-review',
    detail:
      'Taps on “Buy a gift card” get a count of their own in Google Analytics, with the button and the campaign that brought the guest. They were counted by Google’s automatic outbound clicks, which leave Meevo out since the site and Meevo were joined in Analytics on Dec 25. Book taps also send a clean link again. Nothing on the site looks or works differently.',
    where: 'Live on the site (every “Buy a gift card” button) and in the online library since Dec 25, 2026. Approved for release.',
    links: [
      ['Gift card taps', story('Components/Site components/Analytics events', 'Gift Card Taps Dec 25')],
      ['What changed', docs('Project record/Dec 25 · Gift card taps')],
    ],
  },
  {
    title: 'Dec 25 Words that ran together',
    status: 'in-review',
    detail:
      'Some neighboring words had no space between them in the code, such as “Book nowSee the menu” or a price followed by the next service. People see them apart; a search engine or an AI tool may not. Every page now has the spaces. No page looks different and no wording changes.',
    where: 'Live on the site (every page) and in the online library since Dec 25, 2026. Approved for release.',
    links: [
      ['Buttons, links and stars', story('Components/Site components/UI primitives', 'Separate Words Dec 25')],
      ['Home page', story(`${NOV15}/Home`, 'Neighbor Spacing Dec 25')],
      ['Lynnfield page', story(`${NOV15}/Locations`, 'Lynnfield Spacing Dec 25')],
      ['What changed', docs('Project record/Dec 25 · Words that ran together')],
    ],
  },
  {
    title: 'Dec 25 Before vs after the redesign, to Dec 23',
    status: 'in-review',
    detail:
      'The before vs after page now counts the new site from Dec 11 to 23 (13 days, was 8). Corrected Dec 29: visits that left for the booking page were 78 a day on the old site (49% of visits) and 106 a day on the new site, Dec 11 to 23 (54%). The new dates include the holiday rush. The Meevo appointments section still ends Dec 18 and now says so. Nothing changes on the website.',
    where: 'In the online library since Dec 25, 2026. Approved for release.',
    links: [
      ['The page', docs('SEO progress/Results/Before vs after the redesign')],
      ['The page block', story('SEO progress/Channel blocks', 'Booking Before After Dec 25')],
      ['What changed', docs('Project record/Dec 25 · Before vs after, to Dec 23')],
    ],
  },
  {
    title: 'Dec 25 What Google may quote, and the site name',
    status: 'in-review',
    detail:
      'Google is asked not to quote the menus, the Call list or the ticker’s repeats in search results. A space now separates each salon from its phone number and each home page tile from its price in the code. The home page’s search-engine data says more clearly that the site is Meraki Spa. No page looks different and no wording changes.',
    where: 'Live on the site (every page’s header, and the home page) and in the online library since Dec 25, 2026. Approved for release.',
    links: [
      ['Header, marked', story('Components/Site components/Page shell', 'Header No Snippet Dec 25')],
      ['Home tiles', story(`${NOV15}/Home`, 'Tile Spacing Dec 25')],
      ['Site name', story(`${NOV15}/Home`, 'Site Name Schema Dec 25')],
      ['What changed', docs('Project record/Dec 25 · What Google may quote')],
    ],
  },
  {
    title: 'Dec 23 SEO report, week of Dec 14–20',
    status: 'in-review',
    detail:
      'The SEO progress pages get the week of Dec 14–20 next to the week before, from the SEO data file: Google Search this week vs last (566 clicks, up 16%), bookings finished in Meevo as their own line (174, Dec 19–22), a typical week before launch vs after (website only), Localo’s Dec 23 maps, profile checks and competitors’ moves, visitors by city and this week’s long questions. Local Falcon still shows its latest scan, Dec 14. Nothing changes on the website.',
    where: 'In the online library since Dec 23, 2026. Justin OK’d it on Dec 23.',
    links: [
      ['This week vs last', story('SEO progress/Blocks', 'Week In Search Dec 23')],
      ['Meevo bookings', story('SEO progress/Blocks', 'Meevo Bookings Line Dec 23')],
      ['Profile checks', story('SEO progress/Blocks', 'Localo Profile Dec 23')],
      ['What changed', docs('Project record/Dec 23 · SEO report, week of Dec 14–20')],
    ],
  },
  {
    title: 'Dec 20 Lynnfield next to Nova Adventure Park',
    status: 'in-review',
    detail:
      'The owner’s new landmark for the Lynnfield salon: “next to Nova Adventure Park” replaces “next to Starbucks” (there are two on Route 1 South). Four lines change: the directions, the nearby-towns paragraph and the parking answer on the Lynnfield page, and one answer on the facials page. Nova is a landmark only: no link, not in the salon’s business details for Google (the FAQ answers there repeat the visible text), and the guest lot is not Nova’s lot.',
    where: 'Live on the site (the Lynnfield and facials pages) and in the online library since Dec 20, 2026. Justin OK’d it on Dec 20.',
    links: [
      ['Lynnfield', story(`${NOV15}/Locations`, 'Lynnfield Nova Directions Dec 20')],
      ['Lynnfield, mobile', story(`${NOV15}/Locations`, 'Lynnfield Nova Directions Mobile Dec 20')],
      ['Facials', story(services, 'Family Hub Facials Nova Dec 20')],
      ['What changed', docs('Project record/Dec 20 · Lynnfield next to Nova Adventure Park')],
    ],
  },
  {
    title: 'Dec 19 Bookings and calls, before vs after',
    status: 'in-review',
    detail:
      'A new SEO progress page for the owners: visits, Google clicks, Book taps and Call taps per day on the old site (Nov 14 – Dec 9) and the new site (Dec 11 – 18), each salon’s steps to booking, which first page leads to a booking, where visits land and come from, and what the numbers can’t tell us yet. Added the same day: appointments booked online from Meevo’s own report, with the same dates in 2025 (revenue as a percent change only), and the Book-tap headline (corrected Dec 29: 78 a day before, 100 a day on Dec 11 to 18). Nothing changes on the website.',
    where: 'In the online library since Dec 19, 2026. Justin OK’d it on Dec 19.',
    links: [
      ['The page', docs('SEO progress/Results/Before vs after the redesign')],
      ['Meevo bookings', story('SEO progress/Channel blocks', 'Meevo Bookings Dec 19')],
      ['What changed', docs('Project record/Dec 19 · Bookings and calls, before vs after')],
    ],
  },
  {
    title: 'Dec 19 Salon pages link to three guides',
    status: 'in-review',
    detail:
      'Both salon pages now end their questions section with the “From the journal” row the service pages already use: how long hair should be before waxing, gel manicure aftercare and lash extension aftercare, each only where its service is offered. Links only. New titles, descriptions and a booking line for the guides come later, after the copywriter and the SEO check.',
    where: 'Live on the site (both salon pages) and in the online library since Dec 19, 2026. Justin OK’d it on Dec 19.',
    links: [
      ['Lynnfield', story(`${NOV15}/Locations`, 'Lynnfield Guides Dec 19')],
      ['Newburyport, mobile', story(`${NOV15}/Locations`, 'Newburyport Guides Mobile Dec 19')],
      ['What changed', docs('Project record/Dec 19 · Salon pages link to three guides')],
    ],
  },
  {
    title: 'Dec 19 Old addresses in one redirect',
    status: 'in-review',
    detail:
      'The old Wix addresses Google still shows (/nails, /contact, /services, /massage and others) now reach their new page in one redirect instead of two, and a temporary list linked from robots.txt asks Google to visit them again (it comes out around Jan 30, 2027). The review shortcuts also take one step without the slash. Nothing changes for visitors.',
    where: 'Live on the site (old addresses, robots.txt) and in the online library since Dec 19, 2026. Justin OK’d it on Dec 19.',
    links: [
      ['Old addresses', story('Components/Site components/Files for search and AI', 'Old Addresses Dec 19')],
      ['What changed', docs('Project record/Dec 19 · Old addresses in one redirect')],
    ],
  },
  {
    title: 'Dec 18 Google profile checklist',
    status: 'in-review',
    detail:
      'A dated reminder in the SEO progress report: the Localo score for each Google profile (Lynnfield 65%, Newburyport 61%), what raises it most (review replies, posts, photos, new reviews, small fixes), what not to chase and why, and the rules for any profile change. Nothing changes on the website or the Google profiles.',
    where: 'In the online library since Dec 18, 2026. Justin OK’d it on Dec 18.',
    links: [
      ['The checklist', docs('SEO progress/Google Maps (local)/Google profile checklist')],
      ['What changed', docs('Project record/Dec 18 · Google profile checklist')],
    ],
  },
  {
    title: 'Dec 18 Owner portrait on the About page',
    status: 'in-review',
    detail: 'Dec 18: Justin decided to show her photo. Her own headshot in “A word from our owner” on the About page, in place of her initials, all metadata removed and loaded only as it nears the screen. Zoomed out the same day at Justin’s ask: five framings compared side by side, and he chose the 3:4 capsule, which shows more of the photo than the first 2:3 one.',
    where: 'Live on the site (About page) and in the online library since Dec 18, 2026. Justin OK’d it on Dec 18.',
    links: [
      ['What changed', docs('Project record/Dec 14 · Owner portrait')],
      ['The About page', story(`${NOV15}/About & visit`, 'About Owner Portrait Dec 18')],
      ['Before and after', story(`${NOV15}/About & visit`, 'Owner Portrait Sizes Dec 14')],
      ['Zoom-out options', story(`${NOV15}/About & visit`, 'Owner Portrait Zoom Options Dec 14')],
    ],
  },
  {
    title: 'Dec 16 Two aftercare lines off the HydraFacials page',
    status: 'in-review',
    detail:
      'Two HydraFacials aftercare lines removed whole (“a few days” for retinol, acids and scrubs; “a day or two” for saunas, hot workouts and facial waxing), because they gave shorter waits than the salon’s consent form. No new words. The right wording goes to the owner first.',
    where: 'On the live site and in the online library since Dec 16, 2026. SEO checked it, and Justin OK’d it on Dec 16.',
    links: [
      ['The HydraFacials page', './?path=/story/prototypes-nov-15-2026-·-new-site-services--family-hub-hydra-facials-aftercare-dec-16'],
      ['What changed', docs('Project record/Dec 16 · Two aftercare lines off the HydraFacials page')],
    ],
  },
  {
    title: 'Dec 16 One apply address on the careers page',
    status: 'in-review',
    detail:
      'The Front Desk Receptionist post asks for applications at info@merakispainc.com only: no staff addresses and no cc on the page, its email button or the job details for Google. The careers pages are still hidden on the live site.',
    where: 'In the online library since Dec 16, 2026. The careers pages stay hidden on the live site. SEO checked it, and Justin OK’d it on Dec 16.',
    links: [
      ['The job post', './?path=/story/site-pages-states-options-careers--front-desk-receptionist-apply-dec-16'],
      ['What changed', docs('Project record/Dec 16 · One apply address on the careers page')],
    ],
  },
  {
    title: 'Dec 16 No personal email in the library',
    status: 'in-review',
    detail:
      'The kickoff checklist in the Archive showed Justin’s personal email address. Its steps now say “Justin’s email” and the page ends with “Questions? Email Justin.” A new check reads every file of a built library or website before publishing and stops if the address or the private phone number is there.',
    where: 'In the online library since Dec 16, 2026. Justin OK’d it on Dec 16.',
    links: [
      ['The checklist', './?path=/story/archive-kickoff-checklist--landing-page'],
      ['What changed', docs('Project record/Dec 16 · No personal email in the library')],
    ],
  },
  {
    title: 'Dec 16 All SEO numbers and prices in the library',
    status: 'in-review',
    detail:
      'The owner reads the online library, so it now shows everything: site visits, clicks to book, phone taps and profile calls as counts, the competitor price tables, and the full comparison with the two competitor websites. Internal names, IDs, file paths, private phone numbers and email addresses stay out, and the website itself still makes no comparison with other salons.',
    where: 'In the online library since Dec 16, 2026, on every SEO progress page. SEO checked the numbers, and Justin OK’d it on Dec 16.',
    links: [
      ['The report', docs('SEO progress/Start here/Overview')],
      ['What changed', docs('Project record/Dec 16 · All SEO numbers and prices in the library')],
    ],
  },
  {
    title: 'Dec 16 Competitor prices page',
    status: 'in-review',
    detail:
      'A new page in the SEO progress report: our menu prices beside the prices nearby salons publish on their own websites, for planning our prices. At first the prices stayed on the project computer; later on Dec 16 Justin asked for them in the online library too (see All SEO numbers and prices).',
    where: 'In the online library since Dec 16, 2026, with the full price tables. SEO checked the numbers, and Justin OK’d it on Dec 16.',
    links: [
      ['The page', docs('SEO progress/Market/Competitor prices')],
      ['What changed', docs('Project record/Dec 16 · Competitor prices page')],
    ],
  },
  {
    title: 'Dec 16 New wording from the owner’s answers',
    status: 'in-review',
    detail:
      'The 25 pieces of wording the owner OK’d on Dec 15, word for word: six answers on the nails page, hybrid lashes, the waxing article’s section by area, four FAQ answers, “About this treatment” on fourteen service pages, three headings, four search titles, the lash comparison table and new facials copy.',
    where: 'Live on the site since Dec 16, 2026 (twenty-three pages: fourteen service pages, the nails, lashes, facials and waxing pages, the FAQs and the waxing article). SEO checked it, and Justin OK’d it on Dec 16.',
    links: [
      ['Lashes table', './?path=/story/prototypes-nov-15-2026-·-new-site-services--family-hub-lashes-table-dec-16'],
      ['Signature Pedicure', './?path=/story/prototypes-nov-15-2026-·-new-site-services--service-detail-signature-pedicure-about-dec-16'],
      ['What changed', docs('Project record/Dec 16 · New wording from the owner’s answers')],
    ],
  },
  {
    title: 'Dec 16 Three fixes from the site audit',
    status: 'in-review',
    detail: 'Three fixes found in an outside audit and checked by SEO. The lash aftercare article shows its do/avoid table again, word for word as first published. Five service search descriptions no longer put one option’s time next to another option’s price. Seventeen service pages no longer show the family’s steps, where those steps describe a different treatment. Words were only put back or taken out, none written.',
    where: 'Live on the site since Dec 16, 2026 (the lash aftercare article, seventeen service pages and five search descriptions). Justin OK’d it on Dec 16.',
    links: [
      ['Lash article', './?path=/story/prototypes-nov-15-2026-·-new-site-journal--lash-aftercare-table-dec-16'],
      ['Lash tinting', './?path=/story/prototypes-nov-15-2026-·-new-site-services--service-detail-lash-tinting-no-steps-dec-16'],
      ['What changed', docs('Project record/Dec 16 · Three fixes from the site audit')],
    ],
  },
  {
    title: 'Dec 15 Links on words already on the site',
    status: 'in-review',
    detail: 'The first link-only work from the priority plan: words already in five articles link to their service pages, two links point at a closer page, the home page links Signature Pedicure, Signature Manicure and Acrylic Nails by their menu names, both salon pages list Acrylic Nails, and the Brow Lamination page suggests the lash lift. No word was added or changed. Justin OK’d it on Dec 15.',
    where: 'Live on the site since Dec 15, 2026 (home page, both salon pages, the Brow Lamination page and five articles).',
    links: [
      ['Home', './?path=/story/prototypes-nov-15-2026-·-new-site-home--service-links-under-tiles-dec-15'],
      ['Lash article', './?path=/story/prototypes-nov-15-2026-·-new-site-journal--lash-article-links-dec-15'],
      ['What changed', docs('Project record/Dec 15 · Links on words already on the site')],
    ],
  },
  {
    title: 'Dec 14 Answers to questions people search',
    status: 'in-review',
    detail: 'Five small changes, from questions people search: “Book online any time” under the Book buttons, the Sunday hours under the home page buttons, links on the service names in both salon intros, a first-wax line in the waxing article, and a clearer search description for the gel article.',
    where: 'Live on the site since Dec 14, 2026 (home page, both salon pages, the waxing and gel articles).',
    links: [
      ['Home', './?path=/story/prototypes-nov-15-2026-·-new-site-home--hero-book-any-time-dec-14'],
      ['Lynnfield', './?path=/story/prototypes-nov-15-2026-·-new-site-locations--lynnfield-intro-links-dec-14'],
      ['What changed', docs('Project record/Dec 14 · Answers to questions people search')],
    ],
  },
  {
    title: 'Dec 14 Gel article: structured gel',
    status: 'in-review',
    detail: 'The gel, dip or structured gel article answers “what’s the difference between structured gel and a gel manicure?” in its first sentences, and its table says structured gel is “a thicker gel shaped over the nail”, not builder gel, which the owner confirmed is a different product.',
    where: 'Live on the site since Dec 14, 2026 (/journal/gel-dip-or-structured-gel/).',
    links: [
      ['The article', './?path=/story/prototypes-nov-15-2026-·-new-site-journal--gel-article-dec-14'],
      ['What changed', docs('Project record/Dec 14 · Gel article: structured gel')],
    ],
  },
  {
    title: 'Dec 14 Holiday hours for search engines',
    status: 'in-review',
    detail: 'The holiday hours the owner gave on Dec 9 (short days on Christmas Eve and New Year’s Eve; closed Christmas Day, New Year’s Day, Easter Sunday and Thanksgiving) are now in the data search engines and AI assistants read from the location pages and the home page, and in the summary for AI assistants.',
    where: 'Live on the site since Dec 14, 2026 (location pages, home page and llms.txt). Later on Dec 14: the same data gives a “$$” price band for both salons.',
    links: [
      ['The dates', './?path=/story/prototypes-nov-15-2026-·-new-site-locations--holiday-hours-schema-dec-14'],
      ['The price band', './?path=/story/prototypes-nov-15-2026-·-new-site-locations--price-band-schema-dec-14'],
      ['What changed', docs('Project record/Dec 14 · Holiday hours for search engines')],
    ],
  },
  {
    title: 'Dec 14 Price answers on the FAQs',
    status: 'in-review',
    detail: 'Three questions people search, answered in plain words under Pricing & payment: how much a pedicure, a gel manicure and a lash set cost. Every price comes from the same service data as the menu pages.',
    where: 'Live on the site since Dec 14, 2026. The Gel Pedicure link now goes to the Gel Manicure & Pedicure page (Dec 14, later).',
    links: [
      ['The FAQs', './?path=/story/prototypes-nov-15-2026-·-new-site-about-visit--faqs-prices-dec-14'],
      ['What changed', docs('Project record/Dec 14 · Price answers on the FAQs')],
    ],
  },
  {
    title: 'Dec 14 Book buttons straight to the salon',
    status: 'completed',
    detail: 'Book buttons tied to one salon (its own page, salon cards, map pop-ups, one-salon services) go straight to that salon’s booking page instead of the chooser. Each booking click now says which button it came from.',
    where: 'Live on the site since Dec 14, 2026, 9:52 AM Eastern.',
    links: [
      ['The buttons, before and after', './?path=/story/design-system-site-components-·-nov-15-analytics-events--deep-links-dec-14'],
      ['What changed', docs('Project record/Dec 14 · Book buttons straight to the salon')],
    ],
  },
  {
    title: 'Dec 14 SEO progress report',
    status: 'in-review',
    detail: 'A weekly report on how people find the salons online, in plain words: a scorecard of ten channels, one page per channel, map grids, where we show up by town, competitors, book and call clicks, and where each number comes from. In the public library too (Justin, Dec 14), at first with visits, book clicks and calls shown only as a change and no comparison with named competitors; since Dec 16 it shows every count and the full competitor comparison. Since Dec 14, every channel page opens on the same answer and “Focus on these”, written for the owner. Later on Dec 14: the SEO check’s wording fixes (Book taps, holiday hours done), and work parked on the owner’s answer shows the grey “Needs your answer” tag. Then the deeper sections: service pages on Google Search, how visits flow to a booking and where taps come from on Bookings and calls, page by page on Website health, and the long questions people type on What people ask. Then the SEO check’s text fixes (Russian manicure not offered, groups wording) and a quick-wins count that matches its list. Dec 15: a new Brand search page, on how many clicks come from people who already know our name and whether each salon is first for its own name, a Service demand page, on how many people search for each service next to how well we show up, and a Priority plan page, on which services to work on first and whose yes each piece of work needs (all three in the online library since Dec 15).',
    where: 'In the online library since Dec 14, 2026. The Dec 14 map re-scan, rivals’ links, tagged links, the /services/ test plan and the competitor websites and what people ask pages, the new page layout on the overview, Google Search in priority order, the Google Maps page in the new layout with how many people search for each map keyword, the map with keyboard use and service areas, and the deeper sections (service pages, visit flow, page health, long questions): in the online library since Dec 14 too. Brand search, Service demand and the Priority plan: in the online library since Dec 15, 2026. Dec 16: the pages grouped by channel, then every count, the competitor prices and the full competitor comparison, in the online library since Dec 16, 2026.',
    links: [
      ['The report', docs('SEO progress/Start here/Overview')],
      ['What changed', docs('Project record/Dec 14 · SEO progress report')],
    ],
  },
  {
    title: 'Dec 11 search, AI and tracking settings',
    status: 'completed',
    detail: 'AI crawlers allowed in robots.txt (the owner’s final decision), Microsoft Clarity paused so the site measures visits with Google Analytics only, and the GitHub Pages copy of the site updating again. Nothing changes for visitors.',
    where: 'Merged Dec 11, 2026. Written up Dec 14.',
    links: [['What changed', docs('Project record/Dec 11 · Search, AI and tracking settings')]],
  },
  {
    title: 'Dec 11 hero pictures load first',
    status: 'completed',
    detail: 'On pages that open with two portraits, the largest picture on the first screen is now the one the page asks for first, on a phone and on a wide screen, with nothing extra fetched.',
    where: 'Merged Dec 11, 2026.',
    links: [['What changed', docs('Project record/Dec 11 · Hero pictures load first')]],
  },
  {
    title: 'Dec 11 agent-readable pages',
    status: 'completed',
    detail: 'A Markdown copy of every public page, made from the page itself when the site is built, with /llms-full.txt and an updated /llms.txt. The build stops if a copy and its page ever disagree on a price, time, phone number, email or which salon offers what.',
    where: 'Merged Dec 11, 2026.',
    links: [['What changed', docs('Project record/Dec 11 · Agent-readable pages')]],
  },
  {
    title: 'Dec 11 Newburyport tinting',
    status: 'completed',
    detail: 'Brow tinting and lash tinting offered at both salons, as the owner confirmed on Dec 10, with every line that said Lynnfield only updated from the copywriter’s fixes as SEO cleared them. Brow lamination stays in Lynnfield.',
    where: 'Merged Dec 11, 2026.',
    links: [['What changed', docs('Project record/Dec 11 · Newburyport tinting')]],
  },
  {
    title: 'Dec 11 privacy and terms',
    status: 'completed',
    detail: 'A Privacy Policy and Terms of Use from the copywriter’s draft as SEO cleared it, linked from the footer and listed on the sitemap page; /terms/ opens the new page instead of the Spa Policies. Effective Dec 11, 2026. The open notes for the owner stay in the code.',
    where: 'Merged Dec 11, 2026.',
    links: [['What changed', docs('Project record/Dec 11 · Privacy and terms')]],
  },
  {
    title: 'Nov 29 and Nov 30 site changes',
    status: 'completed',
    detail:
      'The Lynnfield page copy, the “Book now” label standard, the owner’s Nov 30 answers (acrylic prices, gel pedicure $65, parking, add-ons, “chips or lifts”), the review refresh and the rule that hides reviews naming staff.',
    where: 'Merged Nov 30, 2026.',
    links: [
      ['What changed', docs(roundPage)],
      ['Nov 30 edits', story(`${round}/Edits/Nov 30`, 'Service Detail Acrylic Nov 30')],
      ['Nov 29 edits', story(`${round}/Edits/Nov 29`, 'Book Label Standard')],
    ],
  },
  {
    title: 'Storybook reorganization',
    status: 'completed',
    detail: 'Every page at three widths, an Edits folder for each review round, and this board. The site itself was unchanged.',
    where: 'Merged Nov 30, 2026.',
    links: [['A page at three widths', story('Site pages/Locations/Lynnfield', 'Side By Side')]],
  },
  {
    title: 'Storybook for outside readers',
    status: 'completed',
    detail: 'New Start here pages for someone meeting the project for the first time, the finished pages first in the sidebar, Site pages shown as they will launch, and the client’s working pages gathered in this Project record.',
    where: 'Published Dec 6, 2026, when the project was made public.',
    links: [
      ['Start here', docs('Start Here/Overview')],
      ['What’s inside', docs('Start Here/What’s inside')],
    ],
  },
  {
    title: 'The Journal at launch',
    status: 'completed',
    detail: 'The Journal is on, with all seven articles published. The owner has seen them. Six went live on Dec 6, 2026; the HydraFacial article followed on Dec 8, once she had confirmed a genuine HydraFacial machine.',
    links: [['Journal index', story('Site pages/Journal/Index', 'Desktop')]],
  },
  {
    title: 'Dec 9 careers page',
    status: 'waiting-on-client',
    detail: 'The Front Desk Receptionist post and a careers hub: apply by email, with the address and subject written out (one address, info@, since Dec 16); the apply button in the phone bar; the copywriter’s draft copy (Dec 10), with the facts the owner has not confirmed marked as placeholders. Kept off the live site until she approves the post.',
    where: 'Merged Dec 10, 2026. Built only for the preview until the owner approves the post and fills in the placeholders.',
    links: [['What changed', docs('Project record/Dec 9 · Careers page')]],
  },
  {
    title: 'Dec 10 photo descriptions',
    status: 'completed',
    detail: 'The tops of the service pages, and the row of pictures a phone shows at the top of a page, now carry each picture’s own description, so a real photo is described for screen readers. The painted pictures stay decoration. Nothing a guest sees changes.',
    where: 'Merged Dec 10, 2026.',
    links: [['What changed', docs('Project record/Dec 10 · Photo descriptions')]],
  },
  {
    title: 'Dec 9 campaign tracking',
    status: 'completed',
    detail: 'Campaign tags survive every redirect from the old site and the trailing-slash redirect; canonical addresses leave them out; booking and phone clicks carry the campaign the visit landed with, never passed on to Meevo; one table of tagged links for every channel; a redirect check to run on the launch host. Five GA4 settings are done by hand before launch.',
    where: 'Merged Dec 10, 2026.',
    links: [['What changed, and the GA4 settings', docs('Project record/Dec 9 · Campaign tracking')]],
  },
  {
    title: 'Dec 9 answers from the owner',
    status: 'completed',
    detail: 'Holiday hours at both salons, under the hours table and in the four hours answers; Sunday no longer says “& holidays”. The Newburyport directions say to look for Meraki on the door, since the plaza doors show no suite numbers. Her title under the quote reads “Founder and CEO”, and the About page opens “What Meraki means” with the founding story she approved.',
    where: 'Merged Dec 10, 2026.',
    links: [['What changed', docs('Project record/Dec 9 · Answers from the owner')]],
  },
  {
    title: 'Dec 8 answers without unsupported claims',
    status: 'completed',
    detail: 'Ten answers on the Facials, HydraFacials and Waxing pages reworded: no “many guests” lines without figures, no health reassurance, and pregnancy answers that start with the guest’s doctor. Questions unchanged. The autoclave is “medical-grade” only, and the ventilation line is left out until the owner confirms it.',
    where: 'Merged Dec 10, 2026.',
    links: [['What changed', docs('Project record/Dec 8 · Answers without claims')]],
  },
  {
    title: 'Dec 8 Newburyport photos',
    status: 'completed',
    detail: 'Four photos of the Newburyport salon, supplied Dec 8, in place of the one older photo: three open the Newburyport page, and all four are on the About page. Cropped so nobody can be recognised, and saved without camera data.',
    where: 'Merged Dec 10, 2026.',
    links: [['What changed', docs('Project record/Dec 8 · Newburyport photos')]],
  },
  {
    title: 'Dec 8 owner quote',
    status: 'completed',
    detail: 'The quote the owner chose on Dec 2 is on the About page, word for word, in place of the Nov 24 draft. The block now shows on the live site, with her initials until there is a photo.',
    where: 'Merged Dec 10, 2026.',
    links: [['What changed', docs('Project record/Dec 8 · Owner quote')]],
  },
  {
    title: 'Dec 8 page speed',
    status: 'completed',
    detail: 'Smaller copies of every picture, chosen by the browser to fit the screen; one first picture on each page, loaded early; stand-in fonts sized so headings do not move when the real fonts arrive; the map waits until the page has loaded; and cache rules for pictures and brand files.',
    where: 'Merged Dec 8, 2026.',
    links: [['What changed, with the measurements', docs('Project record/Dec 8 · Page speed')]],
  },
  {
    title: 'Dec 8 copy fact fixes',
    status: 'completed',
    detail: 'The service-page drafts brought up to the owner’s Dec 2 answers, the three HydraFacial pages released from their hold, brow lamination, brow tinting and lash tinting shown as Lynnfield only, the lashes and brows pages and four articles rewritten, and the HydraFacial article published.',
    where: 'Merged Dec 8, 2026.',
    links: [['What changed', docs('Project record/Dec 8 · Copy fact fixes')]],
  },
  {
    title: 'Draft copy for twelve service pages',
    status: 'waiting-on-client',
    detail:
      'Acrylic nails, Bikini & Brazilian waxing, Gel X, dip powder, classic, light volume and Russian volume lashes, lash lift, brow lamination and the three HydraFacials. The copy shows on staging and here only, and each page goes live when the owner approves it. Three questions are still open: what a deep bikini covers, and the Platinum HydraFacial’s added steps and aftercare.',
    where: 'The checks are batched on the approvals board.',
    links: [
      ['Acrylic nails', story(services, 'Service Detail Acrylic Draft Nov 30')],
      ['Brazilian', story(services, 'Draft Brazilian Nov 30')],
      ['Gel X', story(services, 'Draft Gel X Nov 30')],
      ['Dip', story(services, 'Draft Dip Nov 30')],
      ['Classic lashes', story(services, 'Draft Classic Lash Nov 30')],
      ['Light volume', story(services, 'Draft Light Volume Nov 30')],
      ['Russian volume', story(services, 'Draft Russian Volume Nov 30')],
      ['Lash lift', story(services, 'Draft Lash Lift Nov 30')],
      ['Brow lamination', story(services, 'Draft Brow Lamination Nov 30')],
      ['Signature HydraFacial', story(services, 'Draft Signature Hydra Facial Dec 8')],
      ['Platinum HydraFacial', story(services, 'Draft Platinum Hydra Facial Dec 8')],
    ],
  },
  {
    title: 'Nails tile "from $25"',
    status: 'waiting-on-client',
    detail: 'Add-ons are their own category, so the Nails tile quotes the express manicure. It is on the site already; the owner’s tick on the approvals board is still to come.',
    where: 'Approvals card 5.',
    links: [['Home, Nails tile', story(`${NOV15}/Home`, 'Nails Tile Nov 30')]],
  },
  {
    title: 'Quoting reviews that name a team member',
    status: 'waiting-on-client',
    detail: 'Reviews that name staff are hidden everywhere (145 of 233). One switch, HIDE_STAFF_NAMED_REVIEWS, shows them again once the owner says naming a technician is fine.',
    where: 'Approvals card 8, item 4.',
    links: [
      ['Lynnfield reviews', story(`${NOV15}/Locations`, 'Lynnfield Reviews No Staff Nov 30')],
      ['Newburyport reviews', story(`${NOV15}/Locations`, 'Newburyport Reviews No Staff Nov 30')],
    ],
  },
  {
    title: 'Real photos',
    status: 'waiting-on-client',
    detail: 'A photo set is coming from Meraki, with the original Lynnfield salon photos. Four Newburyport salon photos arrived on Dec 8 and are placed. The slots are ready in src/data/realPhotos.ts; painted stand-ins fill the nails, lashes and brows slots until then, on the live site too since Dec 8, with no label.',
    links: [['Image inventory', docs('Brand/Image inventory')]],
  },
  {
    title: 'Founding story',
    status: 'waiting-on-client',
    detail: 'The founding story is written and waits for the owner’s approval; until then the About page keeps its paragraph on what the name means. Her quote is placed, and her portrait goes on the About page (Dec 18).',
    links: [['About, the owner’s quote', story(`${NOV15}/About & visit`, 'Owner Note Chosen Dec 8')]],
  },
  {
    title: 'Massage menu',
    status: 'on-hold',
    detail: 'Massage returns to Lynnfield in January 2027. Until the therapist is back the page shows no service names or prices, only that it returns.',
    links: [['Massage page', story('Site pages/Services/Massage', 'Desktop')]],
  },
  {
    title: 'Meraki’s Nov 24 answers and the owner’s call',
    status: 'completed',
    detail: 'Newburyport Ste 5, classic lashes from $175, massage in January, the "nail salon" positioning, per-salon booking links and the options from the call.',
    where: 'Merged Nov 24, 2026.',
    links: [['Nov 24 edits', story(`${round}/Edits/Nov 24`, 'Family Hub Massage')]],
  },
  {
    title: 'Launch readiness',
    status: 'completed',
    detail: 'Redirects from the old Wix addresses, the launch switch for indexing and analytics, location pages built for local search, the first service hub and the Nov 23 and Nov 24 audit fixes.',
    where: 'Merged Nov 24, 2026.',
    links: [
      ['The round', docs(roundPage)],
      ['Nov 23 edits', story(`${round}/Edits/Nov 23`, 'Service Hub Nails')],
    ],
  },
  {
    title: 'Earlier rounds',
    status: 'completed',
    detail: 'The painted illustration set (Nov 16), the new site built from the Tend audit (Nov 15), Meraki\'s first review (Nov 13) and the first prototype (Oct 29).',
    links: [
      ['Nov 16', docs('Project record/Nov 16 · Illustrated site')],
      ['Nov 15', docs('Project record/Nov 15 · New site')],
      ['Nov 13', docs('Project record/Nov 13 · Client feedback')],
      ['Oct 29', docs('Project record/Oct 29 · First prototype')],
    ],
  },
];
