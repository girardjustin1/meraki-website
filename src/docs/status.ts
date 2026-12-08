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
import { NOV15, docs, story } from './components/links';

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

export const statusItems: StatusItem[] = [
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
    title: 'Dec 8 page speed',
    status: 'in-review',
    detail: 'Smaller copies of every picture, chosen by the browser to fit the screen; one first picture on each page, loaded early; stand-in fonts sized so headings do not move when the real fonts arrive; the map waits until the page has loaded; and cache rules for pictures and brand files.',
    where: 'Branch dec8-speed.',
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
      ['Clarifying HydraFacial', story(services, 'Draft Clarifying Hydra Facial Dec 8')],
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
    detail: 'A photo set is coming from Meraki, with the original Lynnfield salon photos. The slots are ready in src/data/realPhotos.ts; painted stand-ins fill the nails, lashes and brows slots until then, on the live site too since Dec 8, with no label.',
    links: [['Image inventory', docs('Brand/Image inventory')]],
  },
  {
    title: 'Owner quote and founding story',
    status: 'waiting-on-client',
    detail: 'The About page has a draft owner note. It stays off the live site until the owner picks or rewrites the words.',
    links: [['About, owner note draft', story(`${NOV15}/About & visit`, 'Owner Note Draft')]],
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
