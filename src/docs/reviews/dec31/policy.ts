/**
 * A draft of the privacy policy with a client account (Dec 31, 2026). Not approved.
 * The live page's words are in src/data/legal.ts.
 */
export interface PolicyLine {
  text: string;
  item?: boolean;
  mark?: 'New' | 'Changed';
  was?: string;
  /** Stays off the page until this is met. */
  hold?: string;
  confirm?: boolean;
}
export interface PolicySection {
  id: string;
  heading: string;
  isNew?: boolean;
  lines: PolicyLine[];
}

/** Only the lines that change. */
export const phoneOnly: PolicySection[] = [
  {
    id: 'short-version',
    heading: 'The short version',
    lines: [
      {
        text: 'You can browse our website without giving us your name, email or phone number. You don’t need an account to book with us.',
        item: true,
        mark: 'Changed',
        was: 'You can browse our website without giving us your name, email or phone number. There are no sign-up forms on the site.',
      },
      {
        text: 'If you create an account, we ask for your mobile number so you can sign in. Adding an email address is optional, and you can delete your account at any time.',
        item: true,
        mark: 'New',
      },
    ],
  },
  {
    id: 'your-account',
    heading: 'Your website account',
    isNew: true,
    lines: [
      {
        text: 'You can create an account on our website with your mobile number. You don’t need one to book, visit us or earn Client Rewards points. You need to be 18 or over to have one.',
        mark: 'New',
        confirm: true,
      },
      {
        text: '**What we collect, and why:**',
        mark: 'New',
      },
      {
        text: 'your mobile number, so you can sign in. We text you a code, so there’s no password;',
        item: true,
        mark: 'New',
      },
      {
        text: 'when you signed in, so we can keep accounts safe and delete the ones nobody uses;',
        item: true,
        mark: 'New',
        confirm: true,
      },
      {
        text: 'your email address, if you choose to add one, for receipts and messages about your appointments. You can’t sign in with it.',
        item: true,
        mark: 'New',
        confirm: true,
      },
      {
        text: '**Who handles sign-in.** We use a company to run sign-in. It keeps your mobile number, texts you the code and checks it when you type it in. It’s listed under “Sharing your information”.',
        mark: 'New',
        confirm: true,
      },
      {
        text: 'The company also records technical details when you sign in, such as your IP address and the type of device you use, to keep accounts safe.',
        mark: 'New',
        hold: 'Only if the sign-in company does this',
        confirm: true,
      },
      {
        text: '**Signing in isn’t a yes to marketing.** Creating an account, signing in or adding your email doesn’t mean you agree to marketing texts or emails from us. If we’d like to send you news and offers, we’ll ask you separately, and you can say no.',
        mark: 'New',
      },
      {
        text: '**Changing your number.** You can change your mobile number in your account. If you no longer have your old number, call or visit one of our salons, and we’ll check that it’s you before we change it. We can’t use your email to sign you in.',
        mark: 'New',
        confirm: true,
      },
      {
        text: '**Points and visits in your account.** If your account shows your points or past visits, those come from your client record in Meevo. We find that record by your mobile number.',
        mark: 'New',
        hold: 'Only if accounts show booking details',
        confirm: true,
      },
      {
        text: '**Deleting your account.** You can delete your account when you’re signed in, or email us at [info@merakispainc.com](mailto:info@merakispainc.com) and we’ll help. We delete your mobile number, the record of when you signed in and any email address you added. Your client record in Meevo is separate, so it stays, along with your contact details there, your appointment history and your Client Rewards points.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'cookies',
    heading: 'Cookies and your choices',
    lines: [
      {
        text: 'If you sign in to your account, our website uses a cookie to keep you signed in. If you block cookies, you may not be able to sign in, but you can still browse our site and book online.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'sharing',
    heading: 'Sharing your information',
    lines: [
      {
        text: '**[Company to confirm]**, which stores website accounts, runs sign-in and texts you the sign-in codes;',
        item: true,
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'how-long',
    heading: 'How long we keep information',
    lines: [
      {
        text: '**Website accounts.** We keep your account until you delete it. If you don’t sign in for [length of time to confirm], we delete it.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'children',
    heading: 'Children',
    lines: [
      {
        text: 'Website accounts are only for people aged 18 and over. We ask you to confirm your age when you create one. If we learn that an account belongs to someone younger, we’ll delete it.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
];

/** The whole page. */
export const fullProfile: PolicySection[] = [
  {
    id: 'intro',
    heading: 'Privacy Policy',
    lines: [
      {
        text: 'This page explains what information Meraki Spa collects through our website (merakispainc.com), at our salons in Lynnfield and Newburyport, and when you book, call, text, email or message us. It explains why we collect it, who we share it with, how long we keep it and the choices you have. Meraki Spa is the business name of Meraki, Inc. In this policy, “we”, “us” and “our” mean Meraki Spa. Our [Terms of Use](/terms/) also apply when you use the site.',
      },
    ],
  },
  {
    id: 'short-version',
    heading: 'The short version',
    lines: [
      {
        text: 'When you book, call, message or visit us, we keep the details we need to look after you, such as your name, phone number, email address and appointment history.',
        item: true,
      },
      {
        text: 'We use them to book and remind you of appointments, answer your questions, provide your services and keep our own records.',
        item: true,
      },
      {
        text: 'You can browse our website without giving us your name, email or phone number. You don’t need a profile to book with us.',
        item: true,
        mark: 'Changed',
        was: 'You can browse our website without giving us your name, email or phone number. There are no sign-up forms on the site.',
      },
      {
        text: 'If you create a profile, you sign in with your mobile number and choose what else to add. You can see, correct, download or delete it.',
        item: true,
        mark: 'New',
      },
      {
        text: 'We send marketing emails or texts only if you say yes. We ask about each one separately.',
        item: true,
        mark: 'New',
        confirm: true,
      },
      {
        text: 'We use Google Analytics to understand how people use the site, for example how many people visit a page or click “Book”. It can also connect your visit here with the same visit on Meevo’s booking pages, and show us details of a booking or gift card purchase, such as the services or the gift card amount.',
        item: true,
      },
      {
        text: 'Booking and gift cards happen on Meevo, the booking service we use. Meevo shares your booking details with us, and what you enter there is also covered by Meevo’s own policies.',
        item: true,
      },
      {
        text: 'We don’t sell your information.',
        item: true,
      },
      {
        text: 'We share it only with the companies that help us run our website and salons, or when the law requires it.',
        item: true,
      },
    ],
  },
  {
    id: 'what-we-collect',
    heading: 'What we collect, and why',
    lines: [
      {
        text: '**When you browse the site.** We use Google Analytics, a service from Google, to see how visitors use our website. It uses cookies and similar technology to collect information such as:',
      },
      {
        text: 'the pages you visit and how long you stay;',
        item: true,
      },
      {
        text: 'the website or ad that brought you here;',
        item: true,
      },
      {
        text: 'your general location (for example, the city);',
        item: true,
      },
      {
        text: 'the type of device and browser you use.',
        item: true,
      },
      {
        text: 'We use this to see which pages are helpful, fix what isn’t working and understand how people find us. Google Analytics gives us reports about visitors as a group. It doesn’t give us your name, email address or phone number.',
      },
      {
        text: '**When you click to book, call or buy a gift card.** We record that a “Book”, phone or gift card link was clicked and, where it applies, which button it was, the salon and service the link was for, and which steps of our booking page you go through. That tells us which pages lead to bookings and calls, and how often people open our gift card shop. What you enter on Meevo’s pages, such as your name or payment information, is handled by Meevo, as described under “Booking and gift cards”. We don’t hear or record your call.',
      },
      {
        text: '**Where your visit came from.** If you arrive from a link with campaign tags (for example, from one of our ads or social posts), we keep those tags in your browser for that tab, and they’re cleared when you close it. They’re sent to Google Analytics along with a “Book”, phone or gift card click, so we can tell which campaigns lead to bookings. They aren’t added to the links to Meevo.',
      },
      {
        text: '**When you go on to Meevo.** When you click a link to Meevo’s booking or gift card pages, Google Analytics adds a code to the link. On Meevo’s booking pages, the code lets Google Analytics connect your visit to our site with the same visit there. Depending on your cookie choices on Meevo, Google Analytics can also show us the steps of a booking, such as the salon, the services and the price, and of a gift card purchase, such as the amount and whether it was finished. This helps us see which of our pages and campaigns lead to booked appointments, and how our online gift card shop is used. Until you accept cookies on Meevo, Google Analytics doesn’t set its cookies there, but it still receives basic information, such as the page you opened. Meevo’s pages ask for your cookie choices separately, and Meevo’s own policies cover them.',
      },
      {
        text: '**When you reach us from a Google ad.** If you click one of our Google ads, Google Ads and Google Analytics may record that you came from the ad, and whether you then clicked to book or call us. This is called conversion tracking. It helps us see which ads are useful and stop paying for the ones that aren’t.',
      },
      {
        text: '**When you email us.** If you email us, including to apply for a job, we receive whatever you choose to send, such as your name, email address, resume and cover letter. We use it only to reply to you or to consider your application.',
      },
      {
        text: '**Server logs.** Our website is hosted by Vercel. Like most websites, its servers automatically log basic technical information, such as your IP address, browser type and the pages requested, to deliver the site and keep it secure.',
      },
    ],
  },
  {
    id: 'visiting-us',
    heading: 'When you book, call, message or visit us',
    lines: [
      {
        text: '**What we collect.** When you book, call, text, email or message us, or visit one of our salons, we may collect:',
      },
      {
        text: 'your name, phone number and email address;',
        item: true,
      },
      {
        text: 'your appointment details and history, such as the services you book, the date, time and salon, and any cancellations, late arrivals or no-shows;',
        item: true,
      },
      {
        text: 'photos you send us, for example of a nail that has chipped;',
        item: true,
      },
      {
        text: 'gift card details. We sell gift cards in our salons and eGift cards online, and both are processed through Meevo. When you buy an eGift card, Meevo’s eGift checkout collects the buyer’s and the recipient’s details, and Meevo’s own policy covers them;',
        item: true,
      },
      {
        text: 'what you write to us, such as texts, and messages sent through our Google Business Profile or Google’s automated assistant on it.',
        item: true,
      },
      {
        text: '**Payments.** A card is required to hold a booking, and you can pay in the salon by cash, card or Apple Pay. Cash payments are recorded in Meevo. Card payments are processed through Meevo.',
      },
      {
        text: '**Client Rewards.** If you earn points with Client Rewards, we keep a record of them in Meevo: your balance, how you earned and used your points, and whether you’ve had your first-visit points. If a friend sent you and you tell us their name, we note it so we can add their points.',
        mark: 'New',
      },
      {
        text: 'If you’ve told us your birthday month, we use it to add your birthday points.',
        mark: 'New',
        hold: 'Held',
      },
      {
        text: '**How we use it.** We use this information to:',
      },
      {
        text: 'book, confirm and remind you of appointments;',
        item: true,
      },
      {
        text: 'answer your calls and messages;',
        item: true,
      },
      {
        text: 'ask how your visit went, including by sending you a link to leave a Google review;',
        item: true,
      },
      {
        text: 'provide your service safely and the way you like it;',
        item: true,
      },
      {
        text: 'hold bookings, take payment and apply our [salon policies](/policies/), including cancellation and no-show fees;',
        item: true,
      },
      {
        text: 'sell, send and redeem gift cards;',
        item: true,
      },
      {
        text: 'run Client Rewards, including first-visit and referral points;',
        item: true,
        mark: 'New',
      },
      {
        text: 'keep our own business, tax and accounting records.',
        item: true,
      },
      {
        text: '**Messages through Google.** Messages you send us through our Google Business Profile, including Google’s automated assistant, are handled by Google under [Google’s Privacy Policy](https://policies.google.com/privacy). We see the messages and contact details you choose to share with us there, and we use them to reply to you.',
      },
    ],
  },
  {
    id: 'your-profile',
    heading: 'Your profile',
    isNew: true,
    lines: [
      {
        text: 'A profile is something you can create on our website, if you’d like one. You don’t need it to book, visit us or earn Client Rewards points. You need to be 18 or over to have one.',
        mark: 'New',
      },
      {
        text: '**What we ask for, and why.** We need your mobile number, because it’s how you sign in, and we ask you to confirm that you’re 18 or over. Everything else is optional, and you can leave it blank:',
        mark: 'New',
      },
      {
        text: 'your mobile number, so you can sign in with a code we send by text;',
        item: true,
        mark: 'New',
      },
      {
        text: 'your first name, so we can greet you;',
        item: true,
        mark: 'New',
      },
      {
        text: 'your email address, for receipts and messages about your appointments. You can’t sign in with it;',
        item: true,
        mark: 'New',
        confirm: true,
      },
      {
        text: 'your favorite salon, so we can show you that salon first;',
        item: true,
        mark: 'New',
      },
      {
        text: 'your town or ZIP code, so we can see which areas our clients come from;',
        item: true,
        mark: 'New',
      },
      {
        text: 'your nail style, the services you like and the looks you save, so we can suggest services and your technician can see what you have in mind;',
        item: true,
        mark: 'New',
      },
      {
        text: 'your Instagram handle or a link to your Facebook profile, so we can recognize you when you tag or message us;',
        item: true,
        mark: 'New',
        confirm: true,
      },
      {
        text: 'accounts or creators you like, so we can see which styles our clients enjoy;',
        item: true,
        mark: 'New',
      },
      {
        text: 'how you found us, so we know which ads, posts and recommendations bring people in;',
        item: true,
        mark: 'New',
      },
      {
        text: 'occasions you have coming up, such as a wedding or a trip, so we can suggest a good time to book.',
        item: true,
        mark: 'New',
      },
      {
        text: '**When you sign in.** We keep a record of when you signed in, so we can keep profiles safe.',
        mark: 'New',
        confirm: true,
      },
      {
        text: '**Please leave out health details.** Don’t add allergies, health conditions or medicines to your profile. Tell us about those directly, before your service starts.',
        mark: 'New',
      },
      {
        text: '**Instagram and Facebook.** We use only what you type in. Adding your handle or a profile link doesn’t connect your account to our website. We don’t collect your posts, your friends or who you follow from Instagram or Facebook.',
        mark: 'New',
      },
      {
        text: '**Points and offers for sharing.** We may offer Client Rewards points, or something else, for adding some of the optional details. We’ll show you which details count, and what you’ll get, before you add them. It’s always your choice, and not sharing never affects your booking or your service.',
        mark: 'New',
        confirm: true,
      },
      {
        text: '**Points and visits in your profile.** If your profile shows your points or past visits, those come from your client record in Meevo. We find that record by your mobile number.',
        mark: 'New',
        hold: 'Only if accounts show booking details',
        confirm: true,
      },
      {
        text: '**How profiles help us plan.** We look at profiles together, as a group, to plan our services, colors, posts and ads. For example, we might count how many clients like French nails, or how many live near each salon.',
        mark: 'New',
      },
      {
        text: '**Who can see your profile.** Our salon staff can see your own profile, so they can look after you.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'marketing',
    heading: 'Marketing emails and texts',
    isNew: true,
    lines: [
      {
        text: 'Marketing messages are news and offers from us. They’re separate from messages about your appointments. We may also ask you for a review after a visit. We send marketing messages only if you say yes, and we ask about emails and texts separately, so you can choose one, both or neither.',
        mark: 'New',
        confirm: true,
      },
      {
        text: 'You don’t need to say yes to book with us, have a profile or earn points. Signing in, or adding your email, isn’t a yes.',
        mark: 'New',
      },
      {
        text: '**How to stop.** Use the unsubscribe link in any marketing email, or reply STOP to any marketing text. You can also change your choices in your profile, or email us at [info@merakispainc.com](mailto:info@merakispainc.com). If you remove your email address from your profile, we also turn off the marketing emails you said yes to there.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'profile-choices',
    heading: 'Your choices about your profile',
    isNew: true,
    lines: [
      {
        text: 'At any time, you can:',
        mark: 'New',
      },
      {
        text: 'see what’s in your profile;',
        item: true,
        mark: 'New',
      },
      {
        text: 'correct or remove any detail;',
        item: true,
        mark: 'New',
      },
      {
        text: 'download a copy;',
        item: true,
        mark: 'New',
      },
      {
        text: 'delete your profile.',
        item: true,
        mark: 'New',
      },
      {
        text: 'You can do this in your profile, or email us at [info@merakispainc.com](mailto:info@merakispainc.com) and we’ll help.',
        mark: 'New',
        confirm: true,
      },
      {
        text: '**Changing your number.** You can change your mobile number in your profile too. If you no longer have your old number, call or visit one of our salons, and we’ll check that it’s you before we change it.',
        mark: 'New',
        confirm: true,
      },
      {
        text: '**If you delete your profile.** We delete the details in your website profile. Your client record in Meevo is separate, so it stays, along with your contact details there, your appointment history and Client Rewards points.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'booking-and-gift-cards',
    heading: 'Booking and gift cards',
    lines: [
      {
        text: 'When you book an appointment online or buy an eGift card, you leave our website for Meevo, the booking and gift card service we use (na1.meevo.com, including its eGift checkout at na1.meevo.com/EgiftApp). Anything you enter there, such as your name, contact details or payment information, is handled by Meevo and governed by Meevo’s own terms and privacy policy. Please read them before you book or buy. Meevo is also the system we use for our client records, so your name, contact details and booking come to us too, and we handle them as described under “[When you book, call, message or visit us](#visiting-us)”.',
      },
    ],
  },
  {
    id: 'other-websites',
    heading: 'Other websites',
    lines: [
      {
        text: 'Our site links to other websites, such as Google Maps for directions, our Instagram and Facebook pages, and Meevo. Those sites have their own privacy policies, and we’re not responsible for how they handle your information.',
      },
    ],
  },
  {
    id: 'cookies',
    heading: 'Cookies and your choices',
    lines: [
      {
        text: 'Google Analytics sets cookies in your browser. You can:',
      },
      {
        text: 'block or delete cookies in your browser settings;',
        item: true,
      },
      {
        text: 'install [Google’s Analytics opt-out browser add-on](https://tools.google.com/dlpage/gaoptout), which stops Google Analytics from collecting data about your visits;',
        item: true,
      },
      {
        text: '[learn how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).',
        item: true,
      },
      {
        text: 'Blocking cookies won’t stop you from browsing our site or booking online.',
      },
      {
        text: 'If you sign in to a profile, our website uses a cookie to keep you signed in. If you block cookies, you may not be able to sign in, but you can still browse our site and book online.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'sharing',
    heading: 'Sharing your information',
    lines: [
      {
        text: 'We don’t sell your information. We share it only with the companies that help run our website and salons, and only what each one needs:',
      },
      {
        text: '**Meevo**, our booking, payment and gift card service, which also holds our client records and Client Rewards points;',
        item: true,
        mark: 'Changed',
      },
      {
        text: '**Emitrr**, which our salons use to text with clients;',
        item: true,
      },
      {
        text: '**Google**, for Google Analytics on our website and Meevo’s booking and gift card pages, for messages sent through our Google Business Profile, including Google’s automated assistant, and for our email;',
        item: true,
      },
      {
        text: '**[Company to confirm]**, which stores website profiles, runs sign-in and texts you the sign-in codes;',
        item: true,
        mark: 'New',
        confirm: true,
      },
      {
        text: '**[Company to confirm]**, which sends our marketing emails and texts;',
        item: true,
        mark: 'New',
        confirm: true,
      },
      {
        text: '**Vercel**, which hosts our website.',
        item: true,
      },
      {
        text: 'Otherwise, we share information only when the law requires it.',
      },
    ],
  },
  {
    id: 'how-long',
    heading: 'How long we keep information',
    lines: [
      {
        text: '**Client records.** We don’t delete client records after a set time. We keep your client record in Meevo, including your contact details, appointment history and Client Rewards points, for as long as we’re in business. Website profiles are kept separately and have their own rule, below.',
        mark: 'Changed',
        confirm: true,
      },
      {
        text: '**Website profiles.** We keep your profile until you delete it. If you don’t sign in for [length of time to confirm], we delete it.',
        mark: 'New',
        confirm: true,
      },
      {
        text: '**Marketing choices.** If you ask us to stop marketing messages, we keep a note of that so we don’t send you more.',
        mark: 'New',
        confirm: true,
      },
      {
        text: '**Payment and gift card records.** We don’t delete these after a set time either. Records of payments, including cash payments, and of gift cards are kept for as long as we’re in business.',
      },
      {
        text: '**Emails.** Emails are kept for as long as we need them to reply to you or to consider your application.',
      },
      {
        text: '**Texts.** When you text back and forth with our salon teams, those messages are kept in Emitrr, separately from your client record in Meevo.',
      },
      {
        text: '**Website analytics.** Google Analytics keeps detailed information about visits for 14 months, then deletes it. If you come back to the site, the 14 months start over for the identifier linked to your browser.',
      },
    ],
  },
  {
    id: 'children',
    heading: 'Children',
    lines: [
      {
        text: 'Our website isn’t meant for children under 13, and we don’t knowingly collect personal information from them.',
      },
      {
        text: 'Website profiles are only for people aged 18 and over. We ask you to confirm your age when you create one. If we learn that a profile belongs to someone younger, we’ll delete it.',
        mark: 'New',
        confirm: true,
      },
    ],
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    lines: [
      {
        text: 'If we change this policy, we’ll post the new version on this page and update the effective date at the top.',
      },
    ],
  },
  {
    id: 'contact',
    heading: 'Contact us',
    lines: [
      {
        text: 'If you have a question about this policy or your information, email us at [info@merakispainc.com](mailto:info@merakispainc.com).',
      },
    ],
  },
];
