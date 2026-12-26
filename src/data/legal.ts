/**
 * The Privacy Policy (/privacy/) and Terms of Use (/terms/), Dec 11, 2026.
 *
 * The copy is the copywriter's draft v2, as cleared by SEO, entered word for
 * word. It is a plain-language draft, not legal advice: the owner approves it,
 * and may have her own adviser read it, before it goes live. The notes left for
 * the owner are TODO(client) comments next to the text they belong to. They
 * are never shown on the page, and every sentence reads complete without them.
 *
 * Text: a paragraph that starts with **a bold lead-in** shows it in bold, and
 * [words](target) is a link on the words (a site path, a full https address,
 * or mailto:).
 */

/**
 * The date each page takes effect, as YYYY-MM-DD: the day that version goes live
 * (the merge day). One date per page since Dec 26, 2026, because each policy says
 * its date changes when it does: change only the one whose words changed. While a
 * date is null, the preview shows a marked placeholder and the production build
 * stops with an error.
 */
export const PRIVACY_EFFECTIVE_DATE: string | null = '2026-12-26';
export const TERMS_EFFECTIVE_DATE: string | null = '2026-12-11';

/** A paragraph, or a bulleted list. */
export type LegalBlock = string | { list: string[] };

export interface LegalSection {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalPage {
  path: '/privacy/' | '/terms/';
  /** The H1 and the breadcrumb. The layout adds " | Meraki Spa" to the title tag. */
  title: string;
  /** The H1 with its italic accent, in *asterisks*. */
  heading: string;
  description: string;
  /** Shown at the top of the page. */
  effectiveDate: string | null;
  intro: LegalBlock[];
  sections: LegalSection[];
}

export const privacyPolicy: LegalPage = {
  path: '/privacy/',
  title: 'Privacy Policy',
  heading: 'Privacy *Policy*',
  description: 'How Meraki Spa’s website handles your information: what we collect, why, the services we use, and how to reach us with questions.',
  effectiveDate: PRIVACY_EFFECTIVE_DATE,
  intro: [
    'This page explains what information the Meraki Spa website (merakispainc.com) collects when you visit, why we collect it, and the choices you have. The website is run by Meraki, Inc., which does business as Meraki Spa. In this policy, “we”, “us” and “our” mean Meraki Spa. Our [Terms of Use](/terms/) also apply when you use the site.',
  ],
  sections: [
    {
      id: 'short-version',
      heading: 'The short version',
      blocks: [
        {
          list: [
            'You can browse our website without giving us your name, email or phone number. There are no sign-up forms on the site.',
            'We use Google Analytics to understand how people use the site, for example how many people visit a page or click “Book”.',
            'Booking and gift cards happen on Meevo, a separate booking service. What you enter there is covered by Meevo’s own policies.',
            'We don’t sell your information.',
          ],
        },
      ],
    },
    {
      id: 'what-we-collect',
      heading: 'What we collect, and why',
      blocks: [
        '**When you browse the site.** We use Google Analytics, a service from Google, to see how visitors use our website. It uses cookies and similar technology to collect information such as:',
        {
          list: [
            'the pages you visit and how long you stay;',
            'the website or ad that brought you here;',
            'your general location (for example, the city);',
            'the type of device and browser you use.',
          ],
        },
        'We use this to see which pages are helpful, fix what isn’t working and understand how people find us. Google Analytics gives us reports about visitors as a group. It doesn’t give us your name, email address or phone number.',
        '**When you click to book or call.** We record that a “Book” or phone link was clicked, along with the salon and service the link was for, and which steps of our booking page you go through. That tells us which pages lead to bookings and calls. We don’t hear or record your call.',
        '**Where your visit came from.** If you arrive from a link with campaign tags (for example, from one of our ads or social posts), we keep those tags in your browser for that tab, and they’re cleared when you close it. They’re sent to Google Analytics along with a “Book” or phone click, so we can tell which campaigns lead to bookings. They aren’t passed on to Meevo.',
        // TODO(client): if Google Ads remarketing or other advertising features are ever switched on, update
        // this paragraph (Privacy Policy, "When you reach us from a Google ad") before they go live.
        '**When you reach us from a Google ad.** If you click one of our Google ads, Google Ads and Google Analytics may record that you came from the ad, and whether you then clicked to book or call us. This is called conversion tracking. It helps us see which ads are useful and stop paying for the ones that aren’t.',
        // TODO(client): how long are application emails kept, and who can see them? (Privacy Policy, "When you email us")
        '**When you email us.** If you email us, including to apply for a job, we receive whatever you choose to send, such as your name, email address, resume and cover letter. We use it only to reply to you or to consider your application.',
        '**Server logs.** Our website is hosted by Vercel. Like most websites, its servers automatically log basic technical information, such as your IP address, browser type and the pages requested, to deliver the site and keep it secure.',
      ],
    },
    {
      id: 'booking-and-gift-cards',
      heading: 'Booking and gift cards',
      blocks: [
        'When you book an appointment online or buy an eGift card, you leave our website for Meevo, the booking and gift card service we use (na1.meevo.com, including its eGift checkout at na1.meevo.com/EgiftApp). Anything you enter there, such as your name, contact details or payment information, is handled by Meevo and governed by Meevo’s own terms and privacy policy. Please read them before you book or buy.',
      ],
    },
    {
      id: 'other-websites',
      heading: 'Other websites',
      blocks: [
        'Our site links to other websites, such as Google Maps for directions, our Instagram and Facebook pages, and Meevo. Those sites have their own privacy policies, and we’re not responsible for how they handle your information.',
      ],
    },
    {
      id: 'cookies',
      heading: 'Cookies and your choices',
      blocks: [
        'Google Analytics sets cookies in your browser. You can:',
        {
          list: [
            'block or delete cookies in your browser settings;',
            'install [Google’s Analytics opt-out browser add-on](https://tools.google.com/dlpage/gaoptout), which stops Google Analytics from collecting data about your visits;',
            '[learn how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).',
          ],
        },
        // TODO(client): Microsoft Clarity is set up but switched off (CLARITY_ID is empty). If it is ever
        // switched on, add it to the Privacy Policy here and under "What we collect" before it goes live.
        'Blocking cookies won’t stop you from browsing our site or booking online.',
      ],
    },
    {
      id: 'sharing',
      heading: 'Sharing your information',
      blocks: [
        'We don’t sell your information. We share information only with the services that help run our website and business, as described above (Google, Vercel and Meevo), or when the law requires it.',
      ],
    },
    {
      id: 'how-long',
      heading: 'How long we keep information',
      blocks: [
        // GA4 keeps event and user data for 14 months, with "Reset on new user activity" on (checked Dec 11, 2026).
        // TODO(client): how long application emails are kept, for the Privacy Policy's "How long we keep information".
        'Google Analytics keeps detailed information about visits for 14 months, then deletes it. If you come back to the site, the 14 months start over for the identifier linked to your browser. Emails are kept for as long as we need them to reply to you or to consider your application.',
      ],
    },
    {
      id: 'children',
      heading: 'Children',
      blocks: ['Our website isn’t meant for children under 13, and we don’t knowingly collect personal information from them.'],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      blocks: ['If we change this policy, we’ll post the new version on this page and update the effective date at the top.'],
    },
    {
      id: 'contact',
      heading: 'Contact us',
      blocks: ['If you have a question about this policy or your information, email us at [info@merakispainc.com](mailto:info@merakispainc.com).'],
    },
  ],
};

export const termsOfUse: LegalPage = {
  path: '/terms/',
  title: 'Terms of Use',
  heading: 'Terms *of Use*',
  description: 'The terms for using Meraki Spa’s website, including online booking and gift cards through Meevo and our spa policies.',
  effectiveDate: TERMS_EFFECTIVE_DATE,
  intro: [
    'Welcome to the Meraki Spa website (merakispainc.com). The site is run by Meraki, Inc., which does business as Meraki Spa. By using the site, you agree to these terms. If you don’t agree, please don’t use the site.',
  ],
  sections: [
    {
      id: 'spa-policies',
      heading: 'Our spa policies',
      blocks: ['Appointments, cancellations, payment, refunds and touch-ups are covered by our Spa Policies, which apply to every visit. [Read our Spa Policies](/policies/).'],
    },
    {
      id: 'booking-and-gift-cards',
      heading: 'Booking and gift cards',
      blocks: [
        'Online booking and eGift cards are provided by Meevo, a separate service. When you book or buy a gift card, you’re using Meevo’s website, and Meevo’s own terms and privacy policy apply there.',
      ],
    },
    {
      id: 'information',
      heading: 'Information on this site',
      blocks: [
        'We work to keep our services, prices, hours and other details up to date, but they can change, and mistakes can happen. If something on the site doesn’t match what you’re told when you book or at the salon, please ask us.',
      ],
    },
    {
      id: 'content',
      heading: 'Our content',
      blocks: [
        'The text, photos, logos and other content on this site belong to Meraki Spa or are used with permission. Please don’t copy or reuse them without asking us first. You’re welcome to share links to our pages.',
      ],
    },
    {
      id: 'using-the-site',
      heading: 'Using the site',
      blocks: ['Please use the site only for lawful purposes. Don’t try to interfere with how it works or gain access to parts of it that aren’t meant to be public.'],
    },
    {
      id: 'links',
      heading: 'Links to other websites',
      blocks: ['Our site links to other websites, such as Meevo, Google Maps, Instagram and Facebook. We don’t control those sites and aren’t responsible for their content or policies.'],
    },
    {
      id: 'no-warranties',
      heading: 'No warranties',
      blocks: [
        // TODO(client): the Terms of Use "No warranties" wording, for the owner's adviser to confirm.
        'We provide this website as it is, and we can’t promise it will always be available or free of errors.',
      ],
    },
    {
      id: 'responsibility',
      heading: 'Limits on our responsibility',
      blocks: [
        // TODO(client): the Terms of Use "Limits on our responsibility" wording, for the owner's adviser to confirm.
        'To the extent the law allows, Meraki Spa isn’t responsible for any loss that comes from using this website or relying on its content. Nothing in these terms limits our responsibility for the services you receive in our salons, which are covered by our Spa Policies and the law.',
      ],
    },
    {
      id: 'privacy',
      heading: 'Privacy',
      blocks: ['How we handle information from this website is explained in our [Privacy Policy](/privacy/).'],
    },
    {
      id: 'governing-law',
      heading: 'Governing law',
      blocks: [
        // TODO(client): the Terms of Use name Massachusetts as the governing law, drafted that way because both
        // salons are there; the owner confirms it (and the legal name "Meraki, Inc.") when she approves.
        'These terms are governed by the laws of the Commonwealth of Massachusetts.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to these terms',
      blocks: ['We may update these terms from time to time. When we do, we’ll post the new version here and update the effective date at the top.'],
    },
    {
      id: 'contact',
      heading: 'Contact us',
      blocks: ['If you have a question about these terms, email us at [info@merakispainc.com](mailto:info@merakispainc.com).'],
    },
  ],
};

export const legalPages = [privacyPolicy, termsOfUse];

/** "2026-12-12" → "December 12, 2026", read as a calendar date (no time zone shift). */
export const formatEffectiveDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
};
