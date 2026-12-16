import { newburyportStreet, type Location } from './locations';

/**
 * Job posts (Dec 9, 2026). One file drives the /careers/ hub, each role page,
 * the JobPosting JSON-LD (jobPostingSchema in src/lib/seo.ts) and the sitemap.
 * Addresses and opening hours come from src/data/locations.ts, so they are
 * never retyped.
 *
 * Two kinds of field:
 *   - Facts for search engines (open, datePosted, validThrough, employmentType,
 *     pay). A fact nobody has confirmed stays undefined, so the structured data
 *     leaves it out. It never holds a placeholder.
 *   - Copy for the page. Text in [square brackets] is a placeholder, whole or
 *     inside a sentence, and the page shows it marked as one. Each stands for a
 *     fact the owner has not confirmed yet: full or part time, which salon, pay,
 *     shifts, the discount, the closing date and so on.
 *
 * The copy is the copywriter's draft v2 (Dec 9, 2026), checked by SEO and
 * fact-checked against the role brief, entered as written. When the owner
 * approves it, only her edits and the confirmed facts change here. Nothing
 * reaches the live site before that (CAREERS_LIVE in src/config/launch.mjs).
 *
 * astro.config.mjs reads each job's `slug` and the `open` line right after it
 * to keep filled roles out of the sitemap, so keep the two lines together.
 */

/** A [placeholder] anywhere in a piece of copy. Links written as [label](/path/) are not placeholders. */
export const PLACEHOLDER = /\[[^\]]*\](?!\()/g;

/** Whether a piece of copy is nothing but a [placeholder]. */
export const isPlaceholder = (text: string) => /^\[[^\]]*\]$/.test(text.trim());

export type EmploymentType = 'FULL_TIME' | 'PART_TIME';

export interface ApplyByEmail {
  to: string;
  /** Optional: a second address to copy in. Leave it out and the mail link and the page show no cc. */
  cc?: string;
  subject: string;
}

/** The mail link opens a new message with the subject (and the cc, when there is one) already filled in. */
export const mailtoHref = ({ to, cc, subject }: ApplyByEmail) => `mailto:${to}?${cc ? `cc=${cc}&` : ''}subject=${encodeURIComponent(subject)}`;

export interface KeyFact {
  label: string;
  value: string;
}

export interface Job {
  slug: string;
  /** false once the role is filled: the page shows a "filled" notice, drops the JobPosting, turns noindex and leaves the sitemap. */
  open: boolean;
  roleId: string;
  /** The job title only, as Google asks for in JobPosting: no salon, town or pay. */
  title: string;
  /** The salons the job is at. Their addresses come from locations.ts. */
  locations: Location['slug'][];
  /** YYYY-MM-DD: the day the post goes live. Not the 2024 post's date. */
  datePosted?: string;
  /** YYYY-MM-DD, the closing date. Leave undefined if the post stays up until the role is filled. */
  validThrough?: string;
  employmentType?: EmploymentType[];
  /** Hourly, in USD. Only what the page shows. */
  pay?: { min: number; max?: number };
  apply: ApplyByEmail;
  copy: {
    /** The H1. SEO's advice: the job title first, e.g. "Front Desk Receptionist at our Newburyport nail salon". */
    heading: string;
    /** title gets " | Meraki Spa" added; fullTitle, when set, is used exactly as written. */
    meta: { title: string; fullTitle?: string; description: string };
    lead: string;
    /** Short facts in the page head. */
    facts: KeyFact[];
    /** The role's card on the /careers/ hub: where and how many hours, then one line on the job. */
    card: { where: string; summary: string };
    why: { title: string; lead?: string; points: { title: string; body: string }[] };
    role: { title: string; paragraphs: string[] };
    duties: { title: string; lead?: string; items: string[] };
    lookingFor: { title: string; lead?: string; mustHave: string[]; niceToHave: string[] };
    pay: { title: string; lead?: string; facts: KeyFact[]; perks: string[] };
    /** lead is the whole apply instruction, and the JobPosting uses it word for word. */
    apply: { title: string; lead: string; closing: string };
    /** Shown on the page only. No FAQPage markup: the job is the page's one main entity (SEO, Dec 9, 2026). */
    faqs: { question: string; answer: string }[];
    /** Headline of the closing band. Leave it out and the page has no closing band. */
    closing?: string;
  };
}

const newburyportAddress = `${newburyportStreet}, Newburyport, MA 01950`;
const applyLine =
  'Email your resume and a cover letter to info@merakispainc.com with the subject line “Front Desk Receptionist”.';

export const frontDeskReceptionist: Job = {
  slug: 'front-desk-receptionist',
  open: true,
  roleId: 'MERAKI-FDR-2026-01',
  title: 'Front Desk Receptionist',
  locations: ['newburyport'],
  apply: {
    to: 'info@merakispainc.com',
    subject: 'Front Desk Receptionist',
  },
  copy: {
    heading: 'Front Desk Receptionist at our Newburyport nail salon',
    // The layout adds " | Meraki Spa". If the owner confirms part time, SEO's title is
    // "Part-Time Front Desk Receptionist, Newburyport MA". Once pay is set, the
    // description's "Apply by email." becomes the pay.
    meta: {
      title: 'Front Desk Receptionist Job in Newburyport, MA',
      description:
        'Meraki Spa is hiring a Front Desk Receptionist at our Newburyport nail salon. 25–30 hours a week, paid training and 30% off services. Apply by email.',
    },
    lead: 'Join a busy salon in a Newburyport shopping plaza: 25–30 hours a week, paid training and 30% off services.',
    facts: [
      { label: 'Salon', value: 'Newburyport [WHICH SALON(S)]' },
      { label: 'Hours', value: '[PART-TIME / FULL-TIME], 25–30 hours a week' },
      { label: 'Pay', value: '[PAY]' },
      { label: 'Apply by', value: '[CLOSING DATE]' },
    ],
    card: {
      where: 'Newburyport [WHICH SALON(S)] · [PART-TIME / FULL-TIME], 25–30 hours a week',
      summary: 'Welcome guests, check them in and out, and book appointments at our nail salon in Newburyport.',
    },
    why: {
      title: 'Why work at *Meraki*',
      lead: 'Meraki is a Greek word for doing something with soul, creativity and love. We opened in 2016, and today we have two salons, in Lynnfield and Newburyport, for nails, lashes and waxing. Here’s what we offer the person who runs our front desk:',
      points: [
        { title: '30% off services', body: '[DISCOUNT scope]' },
        { title: 'Steady hours', body: '25–30 hours a week, with a flexible schedule. [SHIFTS / weekends]' },
        { title: 'Paid training', body: 'We’ll show you our booking and checkout system.' },
        { title: 'Room to grow', body: '[GROWTH PATH]' },
      ],
    },
    role: {
      title: 'The *role*',
      paragraphs: [
        `The front desk is where every visit starts and ends. You’ll welcome guests, check them in and out, and book their appointments. It’s a [PART-TIME / FULL-TIME] role at our Newburyport salon, [${newburyportAddress}](/locations/newburyport/). [WHICH SALON(S)] It’s an easy drive from Newbury, West Newbury, Amesbury and Salisbury, and from Seabrook and Hampton, NH.`,
      ],
    },
    duties: {
      title: 'What you’ll *do*',
      items: [
        'Greet guests when they arrive',
        'Check clients in and out for their appointments',
        'Open and close the register',
        'Answer a busy phone line',
        'Book appointments and keep client profiles up to date',
        'Explain our services and the retail products we carry',
        'Keep the front area clean and welcoming',
        'Sometimes work alone [WHEN ALONE]',
      ],
    },
    lookingFor: {
      title: 'What we’re *looking for*',
      mustHave: [
        'Customer service experience',
        '[RETAIL SALES: must-have or nice-to-have] Retail sales experience',
        'Clear, friendly phone and communication skills',
        'Friendly and comfortable greeting guests and starting a conversation',
        'Able to handle several tasks at once in a fast-paced salon',
        'Organized, with good time management',
        'Punctual and reliable',
        'Comfortable learning our booking and checkout system [NAME MEEVO?] [EXCEL?]',
      ],
      niceToHave: ['You enjoy nail and beauty trends and like sharing them with guests', 'Front desk experience at a salon, spa or med spa'],
    },
    pay: {
      title: 'Pay and *perks*',
      facts: [
        { label: 'Pay', value: '[PAY]' },
        { label: 'Hours', value: '25–30 hours a week, with a flexible schedule [SHIFTS / weekends]' },
      ],
      perks: ['Paid training', '30% off services [DISCOUNT scope]', 'Paid earned sick time [PTO beyond sick time]', 'Growth opportunities [GROWTH PATH]'],
    },
    apply: {
      title: 'How to *apply*',
      lead: `${applyLine} In the cover letter, tell us a little about yourself and why you’d excel in this role. No phone calls, please.`,
      // With no closing date, the copywriter's line is “We’ll take this post down once the role is filled.”
      closing: 'Applications close [CLOSING DATE].',
    },
    faqs: [
      {
        question: 'Do I need salon experience?',
        answer:
          'No. If you’ve worked as a salon or spa receptionist, or at a front desk in a hotel, café or office, you’ll feel at home here. We’re looking for customer service experience [RETAIL SALES: must-have or nice-to-have], and training is paid.',
      },
      {
        question: 'How many hours is it?',
        answer:
          '25–30 hours a week, with a flexible schedule. [SHIFTS / weekends] The salon is open Monday to Friday 9:30 AM to 7 PM, Saturday 9 AM to 6 PM and Sunday 10 AM to 5 PM.',
      },
      { question: 'What does it pay?', answer: '[PAY]' },
      { question: 'Which salon is the job at?', answer: `Our Newburyport salon, at ${newburyportAddress}. [WHICH SALON(S)]` },
      { question: 'Can I call about the job?', answer: `Please don’t. ${applyLine}` },
    ],
  },
};

export const jobs: Job[] = [frontDeskReceptionist];
export const openJobs = jobs.filter((job) => job.open);

/** The hub page's copy. */
export const careersHub: { title: string; meta: Job['copy']['meta']; lead: string; noOpenRoles: string } = {
  title: 'Careers at *Meraki Spa*',
  // SEO's title doesn't end in " | Meraki Spa", so it goes in fullTitle, used exactly as written.
  meta: {
    title: 'Careers',
    fullTitle: 'Careers at Meraki Spa | Nail Salon Jobs, Newburyport & Lynnfield',
    description: 'Work at Meraki Spa, a nail salon in Newburyport and Lynnfield, MA. See our open roles, pay and perks, and how to apply.',
  },
  lead: 'Meraki is a Greek word for doing something with soul, creativity and love. We opened in 2016, and today we have two salons, in Lynnfield and Newburyport, for nails, lashes and waxing. When we’re hiring, you’ll find each open role here, with the pay, the perks and how to apply.',
  noOpenRoles: 'We don’t have any open roles right now. New openings are posted here.',
};

/** Every placeholder left in a post, whole or inside a sentence, for the check that keeps drafts off the live site. */
export const placeholdersIn = (value: unknown): string[] => {
  const texts: string[] = [];
  JSON.stringify(value, (_key, v) => (typeof v === 'string' ? (texts.push(v), v) : v));
  return texts.flatMap((t) => t.match(PLACEHOLDER) ?? []);
};

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Plain text from page copy: [label](/path/) links keep their label, *accents* lose their asterisks. */
const plain = (s: string) => escapeHtml(s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, ''));
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${plain(i)}</li>`).join('')}</ul>`;

/**
 * The JobPosting description, built from the same copy the page renders, so
 * the two can't drift. Google reads <p>, <ul> and <li>.
 */
export function jobDescriptionHtml(job: Job) {
  const { copy } = job;
  return [
    `<p>${plain(copy.lead)}</p>`,
    ...copy.role.paragraphs.map((p) => `<p>${plain(p)}</p>`),
    `<p>${plain(copy.duties.title)}</p>`,
    list(copy.duties.items),
    `<p>${plain(copy.lookingFor.title)}</p>`,
    `<p>Must-haves</p>`,
    list(copy.lookingFor.mustHave),
    `<p>Nice to have</p>`,
    list(copy.lookingFor.niceToHave),
    `<p>${plain(copy.pay.title)}</p>`,
    list([...copy.pay.facts.map((f) => `${f.label}: ${f.value}`), ...copy.pay.perks]),
    `<p>${plain(`${copy.apply.title.replace(/\*/g, '')}: ${copy.apply.lead}`)}</p>`,
  ].join('');
}
