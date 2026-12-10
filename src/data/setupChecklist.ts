/**
 * Kickoff checklist for Meraki: everything needed before Justin can manage the
 * website and social channels. Ordered: each phase unblocks the next.
 * Edit statuses here as items are completed.
 *
 * Access rule: invite hello@girardjustin.com with a role wherever the platform
 * allows it, so Meraki keeps ownership and can remove access at any time.
 * Shared passwords are a last resort and go in a shared password vault.
 */
export type Owner = 'Meraki' | 'Justin' | 'Together';
export type ChecklistStatus = 'done' | 'in-progress' | 'waiting' | 'todo';

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  owner: Owner;
  status: ChecklistStatus;
  /** Exactly what to click or send, for access and export steps. */
  how?: string;
}

export interface ChecklistSection {
  id: string;
  /** Wrap words in *asterisks* for the italic serif accent. */
  title: string;
  summary: string;
  items: ChecklistItem[];
}

const INVITE = 'hello@girardjustin.com';

export const setupChecklist: ChecklistSection[] = [
  {
    id: 'agreement',
    title: 'Agree and *kick off.*',
    summary: 'Finish the agreement and set up how we work together.',
    items: [
      {
        id: 'sow-review',
        title: 'Review the open items in the Statement of Work',
        detail: 'Section 13 lists the open decisions to settle together before signing.',
        owner: 'Together',
        status: 'waiting',
      },
      {
        id: 'sow-sign',
        title: 'Sign the Statement of Work',
        detail: 'The signature-ready copy is prepared and waiting.',
        owner: 'Meraki',
        status: 'waiting',
      },
      {
        id: 'payment',
        title: 'Set up monthly payment',
        detail: 'Confirm the payment method and where invoices should go.',
        owner: 'Meraki',
        status: 'todo',
      },
      {
        id: 'approvals',
        title: 'Choose the day-to-day contact and approval process',
        detail: 'Who approves posts, emails, texts and website changes, and how quickly. Nothing is published or sent without approval.',
        owner: 'Meraki',
        status: 'todo',
      },
      {
        id: 'cadence',
        title: 'Set a weekly check-in and a shared folder',
        detail: 'A standing 30-minute call and one shared Google Drive folder for photos, menus, exports and approvals.',
        owner: 'Together',
        status: 'todo',
      },
      {
        id: 'vault',
        title: 'Set up a shared password vault and two-factor plan',
        detail: 'For any account that can’t invite a second user. Meraki owns the vault; logins stay on Meraki email addresses and phone numbers so you never lose control.',
        owner: 'Together',
        status: 'todo',
        how: 'Create a free shared vault (1Password, Bitwarden or Google Password Manager sharing) and share it with ' + INVITE + '. Note which phone receives each account’s two-factor codes.',
      },
      {
        id: 'account-inventory',
        title: 'List every account Meraki uses',
        detail: 'One list of every tool, who owns the login, which email it’s under and what it costs. It shows gaps, duplicates and forgotten accounts (like Bitly).',
        owner: 'Together',
        status: 'todo',
        how: 'Justin starts a shared sheet; Meraki fills in owners and billing.',
      },
    ],
  },
  {
    id: 'website-access',
    title: 'Website, domain *& data.*',
    summary: 'The current Wix site, the domain, and everything in it we need to keep or move.',
    items: [
      {
        id: 'wix',
        title: 'Wix: add Justin as a site collaborator',
        detail: 'Full access to the current site to copy content, check settings and SEO, and switch over cleanly at launch.',
        owner: 'Meraki',
        status: 'todo',
        how: `Wix dashboard → Settings → Roles & Permissions → Invite People → ${INVITE} → Admin (Co-Owner).`,
      },
      {
        id: 'domain',
        title: 'Domain and DNS for merakispainc.com',
        detail: 'Find out where the domain is registered (it may be inside Wix) and who can change DNS. The new site goes live by changing DNS records.',
        owner: 'Meraki',
        status: 'todo',
        how: 'If the domain is in Wix, the Wix invite covers it. If it’s elsewhere (GoDaddy, Google/Squarespace, Namecheap), add a user or share the login in the vault.',
      },
      {
        id: 'business-email',
        title: 'Business email provider',
        detail: 'Which service runs @merakispainc.com email (Google Workspace, Microsoft 365, Wix mailboxes). Its DNS records must be kept when the website moves so email never goes down.',
        owner: 'Meraki',
        status: 'todo',
        how: 'Tell Justin the provider. No mailbox access needed.',
      },
      {
        id: 'cms-export',
        title: 'Export Wix CMS and site content',
        detail: 'Everything stored in the site: CMS collections, blog posts, page text, the media library, SEO titles and descriptions, and existing URL redirects.',
        owner: 'Together',
        status: 'todo',
        how: 'Wix → CMS → each collection → More actions → Export to CSV. Justin can pull the rest once he has Admin access.',
      },
      {
        id: 'forms-contacts',
        title: 'Export Wix contacts and form submissions',
        detail: 'Contact-form, feedback and newsletter signups collected on the site, with how and when each person agreed to hear from Meraki.',
        owner: 'Meraki',
        status: 'todo',
        how: 'Wix → Contacts → Export; Wix → Forms & Submissions → Export. Save to the shared folder (it contains customer data, so don’t email it).',
      },
      {
        id: 'bitly',
        title: 'Bitly account',
        detail: 'The site’s “Book Now” button goes through bit.ly/3dcr4Wh to Meevo. Find who owns the Bitly account so short links stay working and click history isn’t lost.',
        owner: 'Meraki',
        status: 'todo',
        how: `Bitly → Settings → Organization → Users → invite ${INVITE}, or put the login in the vault. Export the list of links and their click counts.`,
      },
      {
        id: 'analytics',
        title: 'Google Analytics, Search Console and Tag Manager',
        detail: 'Traffic history and search data for the baseline. If they don’t exist yet, we create them under a Meraki-owned Google account.',
        owner: 'Together',
        status: 'todo',
        how: `Analytics → Admin → Property access management → add ${INVITE} as Editor. Search Console → Settings → Users and permissions → Full. Tag Manager (if used) → Publish.`,
      },
    ],
  },
  {
    id: 'google',
    title: 'Google *& reviews.*',
    summary: 'How most new guests find you. Both locations, kept accurate and answered.',
    items: [
      {
        id: 'gbp-lynnfield',
        title: 'Google Business Profile — Lynnfield',
        detail: 'Hours, services, photos, posts, booking link and review replies for 28 Broadway.',
        owner: 'Meraki',
        // Manager access granted (confirmed Nov 24, 2026).
        status: 'done',
        how: `Google Business Profile → ⋮ Menu → Business Profile settings → People and access → Add → ${INVITE} → Manager.`,
      },
      {
        id: 'gbp-newburyport',
        title: 'Google Business Profile — Newburyport',
        detail: 'Same as above for 25 Storey Ave Ste 5. Manager access is granted; the profile still says #6 and needs correcting to Ste 5.',
        owner: 'Meraki',
        // Access granted (confirmed Nov 24, 2026); the suite correction is still open.
        status: 'in-progress',
        how: 'Same steps as Lynnfield, on the Newburyport profile.',
      },
      {
        id: 'google-ads',
        title: 'Google Ads (if you have an account)',
        detail: 'Read-only access to see past campaigns and spend. Running ads stays a separate, approved budget.',
        owner: 'Meraki',
        status: 'todo',
        how: `Google Ads → Admin → Access and security → + → ${INVITE} → Read only.`,
      },
      {
        id: 'yelp',
        title: 'Yelp for Business',
        detail: 'Keep hours, photos and services consistent and draft review responses for your approval. Yelp lists Lynnfield; check whether Newburyport has its own page.',
        owner: 'Meraki',
        status: 'todo',
        how: `Yelp for Business → Account settings → User management → Invite ${INVITE}.`,
      },
    ],
  },
  {
    id: 'social-access',
    title: 'Social *channels.*',
    summary: 'Partner access, not shared passwords, so Meraki always owns its accounts.',
    items: [
      {
        id: 'meta-portfolio',
        title: 'Meta Business portfolio: add Justin as a partner',
        detail: 'One invite that covers Facebook, Instagram, Messenger, the Meta ads account and pixel. If there’s no business portfolio yet, we’ll set one up together.',
        owner: 'Meraki',
        status: 'todo',
        how: 'Meta Business Suite → Settings → Business portfolio → Partners → Add → share with Justin’s business portfolio (he’ll send the ID), or add him as a person with Partial access.',
      },
      {
        id: 'facebook',
        title: 'Facebook pages',
        detail: 'Two pages were found: facebook.com/merakispainc and facebook.com/merakispalynnfield. Confirm which are active and whether to merge them or keep one per location.',
        owner: 'Together',
        status: 'todo',
        how: 'Assign both pages to Justin inside the business portfolio with Content, Messages and Insights permissions.',
      },
      {
        id: 'instagram',
        title: 'Instagram (@merakispainc)',
        detail: 'Posting, Stories, Reels, DMs and insights. Confirm whether there is a separate account per location.',
        owner: 'Meraki',
        status: 'todo',
        how: 'Make sure Instagram is connected to the business portfolio, then assign it to Justin (Content, Messages, Insights).',
      },
      {
        id: 'meta-ads',
        title: 'Meta ads account and pixel',
        detail: 'See past boosted posts and ads and connect the new website for measurement. Ad spend stays a separate, approved budget.',
        owner: 'Meraki',
        status: 'todo',
        how: 'Business portfolio → Accounts → Ad accounts and Datasets → assign to Justin (View performance to start).',
      },
      {
        id: 'tiktok',
        title: 'TikTok',
        detail: 'Grant access to the existing account, or decide to create a Meraki TikTok business account owned by a Meraki email.',
        owner: 'Meraki',
        status: 'todo',
        how: `TikTok Business Center → Members → Invite ${INVITE}, then assign the TikTok account. No Business Center? Put the login in the vault.`,
      },
      {
        id: 'canva',
        title: 'Canva or other design tools',
        detail: 'Any existing templates, brand kit, menus and flyers already made for Meraki.',
        owner: 'Meraki',
        status: 'todo',
        how: `Canva → People → Invite ${INVITE} to the Meraki team, or share the designs folder.`,
      },
      {
        id: 'replies',
        title: 'Agree how messages, comments and reviews are handled',
        detail: 'Justin handles routine approved replies. Booking requests, complaints, refunds and treatment questions go to the spa. Agree who and how fast.',
        owner: 'Together',
        status: 'todo',
      },
    ],
  },
  {
    id: 'booking-messaging',
    title: 'Booking *& messaging.*',
    summary: 'Meevo, texts and email: how guests book and hear from you.',
    items: [
      {
        id: 'meevo-user',
        title: 'Meevo: a user login for Justin',
        detail: 'Access to online booking settings, the service list, marketing and reports. No access to payments or client card details is needed.',
        owner: 'Meraki',
        status: 'todo',
        how: 'Meevo → create an employee/user for Justin with a security role limited to online booking, services, marketing and reports. Meevo support can help set the role.',
      },
      {
        id: 'meevo-catalog',
        title: 'Export the Meevo service list',
        detail: 'Service names, prices, durations and which providers and locations offer each one. This becomes the single source of truth for the website menu.',
        owner: 'Together',
        status: 'todo',
        how: 'Run the service list/price report in Meevo for each location and save it to the shared folder.',
      },
      {
        id: 'meevo-links',
        title: 'Online booking and gift card links',
        detail: 'The booking link for each location and, if possible, deep links to individual services, plus the eGift card page.',
        owner: 'Together',
        status: 'todo',
        how: 'Justin can collect these once he has the Meevo login.',
      },
      {
        id: 'meevo-reports',
        title: 'Booking reports for a baseline',
        detail: 'Monthly appointments by service and location, online vs. phone bookings, and new vs. returning guests for the last 12 months.',
        owner: 'Meraki',
        status: 'todo',
        how: 'Export from Meevo reports (or let Justin pull them with report access).',
      },
      {
        id: 'meevo-api',
        title: 'Ask Meevo about API or integration access',
        detail: 'Needed only if the new site should show live availability or book in place. Decides whether we keep linking to Meevo or build deeper.',
        owner: 'Together',
        status: 'todo',
        how: 'Meraki asks its Meevo account rep about developer/API access; Justin joins the call.',
      },
      {
        id: 'sms',
        title: 'Text messaging (SMS) service',
        detail: 'Which tool sends texts today (Meevo’s built-in texting or a separate service), access to send approved campaigns, and the sending number. The site says guests can text for help; confirm which number that is.',
        owner: 'Meraki',
        status: 'todo',
        how: `Invite ${INVITE} as a user in the SMS tool, or note it in the vault. Also check whether the number is registered for business texting (10DLC).`,
      },
      {
        id: 'sms-consent',
        title: 'Text and email opt-in records',
        detail: 'Proof of who agreed to receive marketing texts and emails, and how. Only opted-in guests can be sent campaigns.',
        owner: 'Meraki',
        status: 'todo',
        how: 'Export the subscriber lists with opt-in date and source from the SMS and email tools.',
      },
      {
        id: 'email-marketing',
        title: 'Email newsletter tool',
        detail: 'The tool behind the website’s newsletter signup (Wix Email Marketing, Meevo marketing, Mailchimp or other) and its subscriber list.',
        owner: 'Meraki',
        status: 'todo',
        how: `Invite ${INVITE} as a user, or confirm it’s inside Wix and covered by the Wix invite.`,
      },
    ],
  },
  {
    id: 'facts',
    title: 'Confirm the *facts.*',
    summary: 'The website, Google profiles, Meevo and social bios must all say the same thing.',
    items: [
      {
        id: 'menu',
        title: 'Approve the service menu',
        detail: 'Prices, times and what is included for all 43 services. The website and PDF menus currently disagree on several prices; Meevo should be the tiebreaker.',
        owner: 'Meraki',
        status: 'todo',
      },
      {
        id: 'availability',
        title: 'Confirm what each location offers',
        detail: 'Confirmed Nov 30: all nail services (Gel X, structured gel, acrylics), and lash extensions, at both salons; facials and HydraFacials in Lynnfield only. Massage returns to Lynnfield in January 2027 with a new menu: when does booking open? Which staff work where?',
        owner: 'Meraki',
        status: 'in-progress',
      },
      {
        id: 'hours',
        title: 'Hours and holiday schedule for both locations',
        detail: 'Regular hours confirmed Nov 30 for both salons: Monday to Friday 9:30 AM to 7 PM, Saturday 9 AM to 6 PM, Sunday 10 AM to 5 PM. Holiday closures answered Dec 9 (the owner): closed on Thanksgiving, Christmas Day, New Year’s Day and Easter Sunday; 9:30 AM to 5 PM on Christmas Eve and New Year’s Eve. Still open: July 4 and Labor Day, and how changes will be shared.',
        owner: 'Meraki',
        status: 'in-progress',
      },
      {
        id: 'policies',
        title: 'Policies wording',
        detail: 'Cancellation, late arrival, deposits, gift cards, refunds, privacy, and any health or age guidelines.',
        owner: 'Meraki',
        status: 'todo',
      },
      {
        id: 'brand',
        title: 'Confirm the official logo and color, and send source files',
        detail: 'The swan/wordmark use aqua #65C5C3; the “meraki” lettering file shared in October is a brighter green. Which is current? Original logo files (AI, EPS, PDF) and any brand fonts help too.',
        owner: 'Meraki',
        status: 'todo',
      },
    ],
  },
  {
    id: 'media',
    title: 'People, photos *and stories.*',
    summary: 'Real people and real work replace the concept images before launch.',
    items: [
      {
        id: 'team',
        title: 'Team list with permission to feature',
        detail: 'Names (or first names), roles, specialties and locations for each provider who wants to be on the site and social.',
        owner: 'Meraki',
        status: 'todo',
      },
      {
        id: 'consent',
        title: 'Photo and video consent',
        detail: 'Signed consent from staff and any guests who appear in photos or video.',
        owner: 'Meraki',
        status: 'todo',
      },
      {
        id: 'existing-media',
        title: 'Share existing photos, videos and print files',
        detail: 'Anything usable: nail work, lashes, brows, rooms, storefronts, events, current menus, flyers and signage.',
        owner: 'Meraki',
        status: 'todo',
      },
      {
        id: 'shot-list',
        title: 'Shot list for a photo and video day',
        detail: 'Justin writes the list: portraits, services in progress, finished looks, both locations inside and out.',
        owner: 'Justin',
        status: 'todo',
      },
      {
        id: 'capture',
        title: 'Book the photo and video capture',
        detail: 'Meraki arranges the photographer or videographer, staff and timing. Justin edits the footage.',
        owner: 'Meraki',
        status: 'todo',
      },
      {
        id: 'budgets',
        title: 'Decide on ad and printing budgets',
        detail: 'Paid ads, printing and outside production are funded separately and need their own approval before anything is ordered.',
        owner: 'Meraki',
        status: 'todo',
      },
    ],
  },
  {
    id: 'build-website',
    title: 'Build the *website.*',
    summary: 'What Justin builds once the access and facts above are in place.',
    items: [
      {
        id: 'design-system',
        title: 'Design system and page templates',
        detail: 'Colors, type, components and page layouts drafted in Storybook from the pitch designs.',
        owner: 'Justin',
        status: 'in-progress',
      },
      {
        id: 'content',
        title: 'Fill every page with confirmed facts and real photos',
        detail: 'Home, services (43 pages), both locations, team, before-you-book, and the first journal guides.',
        owner: 'Justin',
        status: 'todo',
      },
      {
        id: 'booking',
        title: 'Connect booking',
        detail: 'Link every Book button to the right Meevo location or service, and point the Bitly booking link at the new destination if needed.',
        owner: 'Together',
        status: 'todo',
      },
      {
        id: 'seo',
        title: 'Search setup',
        detail: 'Analytics, Search Console, sitemap, redirects from every old Wix URL, and Google profiles linked to the right location pages.',
        owner: 'Justin',
        status: 'todo',
      },
      {
        id: 'review',
        title: 'Review the site together',
        detail: 'Walk through every page on phone and desktop. Approve or request changes.',
        owner: 'Together',
        status: 'todo',
      },
      {
        id: 'launch',
        title: 'Launch and retire Wix',
        detail: 'Switch the domain to the new site, keep email working, check booking, forms and Google listings, then downgrade the Wix plan once everything is confirmed.',
        owner: 'Together',
        status: 'todo',
      },
    ],
  },
  {
    id: 'run-social',
    title: 'Run *social.*',
    summary: 'Getting the channels going and setting a baseline to measure against.',
    items: [
      {
        id: 'profiles',
        title: 'Refresh social profiles',
        detail: 'Bios, profile images, links to the right booking and location pages, and Instagram highlights.',
        owner: 'Justin',
        status: 'todo',
      },
      {
        id: 'calendar',
        title: 'Approve the first six-week content calendar',
        detail: 'Planned posts, Stories, Reels, emails and texts across nails, lashes, brows, skin and waxing.',
        owner: 'Together',
        status: 'todo',
      },
      {
        id: 'scheduling',
        title: 'Schedule the first month of approved posts',
        detail: 'Set up scheduling in Meta Business Suite and TikTok once the content is approved.',
        owner: 'Justin',
        status: 'todo',
      },
      {
        id: 'baseline',
        title: 'Record a starting baseline',
        detail: 'Followers, reach, website visits, booking-link clicks (including Bitly), Google profile views and Meevo online bookings, so progress can be measured honestly.',
        owner: 'Justin',
        status: 'todo',
      },
      {
        id: 'monthly-report',
        title: 'Monthly report and planning call',
        detail: 'What was posted, what worked, and the plan for next month.',
        owner: 'Together',
        status: 'todo',
      },
    ],
  },
];
