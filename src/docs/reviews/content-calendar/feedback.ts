import type { Salon } from './calendar';

/**
 * The yellow notes: where the owner's own January calendar (read on January 1, 2027) differs from this plan, and what we
 * suggest for each. They change nothing in the plan. Once a note is settled, change the plan and delete the note. Offers
 * are named without their details, because none of the wording is approved yet.
 */
export type NoteKind = 'add' | 'change' | 'hold';
export const noteKinds: Record<NoteKind, string> = { add: 'Add', change: 'Change', hold: 'Hold' };

export interface FeedbackNote {
  /** YYYY-MM-DD. */
  date: string;
  kind: NoteKind;
  /** Which channel filters it answers to. */
  channel: 'google' | 'social';
  salon: Salon;
  title: string;
  /** What the owner's calendar, or a comment from the owner's team, says. */
  theirs: string;
  /** What we suggest. */
  ours: string;
}

const privacyFirst = 'Hold it until the new privacy wording is live on the website. Their calendar calls that wording approved, but there’s no approval on the privacy card yet.';

export const feedback: FeedbackNote[] = [
  {
    date: '2027-01-02',
    kind: 'hold',
    channel: 'social',
    salon: 'both',
    title: 'Client Rewards launch, carousel',
    theirs: 'Launches the program today, in place of our January 14 post.',
    ours: privacyFirst,
  },
  {
    date: '2027-01-03',
    kind: 'hold',
    channel: 'social',
    salon: 'both',
    title: 'Story: Client Rewards, gift cards and a poll',
    theirs: 'Three frames: how the points work, using a holiday gift card, and a poll.',
    ours: `${privacyFirst} The gift card and poll frames could run on their own.`,
  },
  {
    date: '2027-01-04',
    kind: 'hold',
    channel: 'google',
    salon: 'newburyport',
    title: 'The client review in our Google post',
    theirs: 'They’re checking whether the review can be used as it is, and asked us to wait.',
    ours: 'Hold this post. If there’s no answer by Monday morning, post a pedicure update without a review.',
  },
  {
    date: '2027-01-04',
    kind: 'add',
    channel: 'social',
    salon: 'both',
    title: 'The January pedicure offer starts',
    theirs: 'A new post on the offer’s first day. It adds to our plan and replaces nothing.',
    ours: 'Yes, once the offer wording is approved. Use the same list of pedicures everywhere, and say whether a Gel Pedicure counts.',
  },
  {
    date: '2027-01-05',
    kind: 'change',
    channel: 'social',
    salon: 'both',
    title: 'Our reel has no video planned',
    theirs: 'The caption is ours, word for word. Their list of photos to take doesn’t include a video for it.',
    ours: 'Ask for the video at the January 5 shoot in Lynnfield, or move the reel to later in the week.',
  },
  {
    date: '2027-01-07',
    kind: 'hold',
    channel: 'social',
    salon: 'lynnfield',
    title: 'Story: a gift for first visits to Lynnfield',
    theirs: 'A Story about the first-visit offer, on the same day as our polish or gel post.',
    ours: 'Hold it until Justin OKs the launch and the front desk is set up for it.',
  },
  {
    date: '2027-01-08',
    kind: 'hold',
    channel: 'social',
    salon: 'both',
    title: 'The nail repair policy',
    theirs: 'A new post about the January to March repair policy.',
    ours: 'Hold it until the wording is approved and the website says the same, because the website still says 5 days. Add that clients need to tell the salon within the 10 days, and that any further repairs are charged.',
  },
  {
    date: '2027-01-10',
    kind: 'add',
    channel: 'social',
    salon: 'both',
    title: 'Story: asking for a review',
    theirs: 'Three frames, with one review link for each salon and no reward.',
    ours: 'Yes. It helps with the goal of four new reviews a week. Change “honest feedback” to “hear about your visit”.',
  },
  {
    date: '2027-01-11',
    kind: 'add',
    channel: 'social',
    salon: 'newburyport',
    title: 'Pedicure offer reminder, Newburyport',
    theirs: 'A reminder for Newburyport only.',
    ours: 'Yes, with the approved offer wording. Leave out the suite number, because the doors don’t show one.',
  },
  {
    date: '2027-01-13',
    kind: 'add',
    channel: 'social',
    salon: 'both',
    title: 'Story: a quiet winter pedicure',
    theirs: 'Two frames, with no offer.',
    ours: 'Yes. It fits as it is.',
  },
  {
    date: '2027-01-14',
    kind: 'change',
    channel: 'social',
    salon: 'both',
    title: 'Client Rewards moves to January 2',
    theirs: 'Only our first-visit carousel stays on this day.',
    ours: 'Keep today as the fallback. If the privacy wording isn’t live in time, Client Rewards launches here.',
  },
  {
    date: '2027-01-17',
    kind: 'add',
    channel: 'social',
    salon: 'lynnfield',
    title: 'Reel: winter nail art in Lynnfield',
    theirs: 'A short close-up video. It names Lynnfield only, because Newburyport doesn’t offer nail art.',
    ours: 'Yes, with a real set and the client’s OK.',
  },
  {
    date: '2027-01-18',
    kind: 'add',
    channel: 'social',
    salon: 'both',
    title: 'Three habits for dry winter hands',
    theirs: 'Three tips, with no offer.',
    ours: 'Yes. Ask a technician to confirm the three tips first.',
  },
  {
    date: '2027-01-22',
    kind: 'add',
    channel: 'social',
    salon: 'lynnfield',
    title: 'Story: a client’s own photo',
    theirs: 'Shares a post a client tagged us in, hands only. If there isn’t one, a winter care tip runs instead.',
    ours: 'Yes. Ask the client in writing first.',
  },
  {
    date: '2027-01-23',
    kind: 'change',
    channel: 'social',
    salon: 'both',
    title: 'Use a solid color in this photo',
    theirs: 'The post is for both salons, and Newburyport doesn’t offer nail designs.',
    ours: 'Agreed. The caption stays the same.',
  },
  {
    date: '2027-01-25',
    kind: 'add',
    channel: 'social',
    salon: 'both',
    title: 'The pedicure offer’s last week',
    theirs: 'A reminder for the last three days of the offer.',
    ours: 'Yes, with the approved offer wording.',
  },
  {
    date: '2027-01-28',
    kind: 'change',
    channel: 'social',
    salon: 'both',
    title: 'The Client Rewards reminder moves to January 29',
    theirs: 'Runs it on Friday, so Thursday is only about waxing.',
    ours: 'Agreed.',
  },
  {
    date: '2027-01-29',
    kind: 'add',
    channel: 'social',
    salon: 'both',
    title: 'Story: Client Rewards reminder',
    theirs: 'Two frames that match the launch post.',
    ours: 'Yes, if the program has been announced by then.',
  },
  {
    date: '2027-01-30',
    kind: 'change',
    channel: 'social',
    salon: 'both',
    title: 'Review approved, Valentine’s removed',
    theirs: 'The client review can run as written. The Valentine’s announcement comes off, because the February offers are paused.',
    ours: 'Agreed. Ask the owner to confirm the review on the approval card, then take the Valentine’s placeholder off.',
  },
  {
    date: '2027-01-31',
    kind: 'add',
    channel: 'social',
    salon: 'both',
    title: 'Open on Saturday, February 6',
    theirs: 'A post with the opening hours for Lunar New Year.',
    ours: 'Yes. They’re the usual Saturday hours, so nothing changes on Google.',
  },
  {
    date: '2027-02-01',
    kind: 'hold',
    channel: 'social',
    salon: 'both',
    title: 'The Valentine’s promotion is paused',
    theirs: 'They asked us to take the promotion off, February 1 to 14, until further notice. They’d like to hear our ideas.',
    ours: 'Take the placeholder off. The Valentine’s nail posts stay, because they don’t mention an offer.',
  },
  {
    date: '2027-02-11',
    kind: 'hold',
    channel: 'social',
    salon: 'both',
    title: 'Gift cards for Valentine’s is paused too',
    theirs: 'They asked us to take this placeholder off.',
    ours: 'Take it off. Ask whether the plain gift card post can stay, since it has no offer in it.',
  },
];

/** Notes about the whole month, not one day. */
export const monthNotes: [title: string, text: string][] = [
  ['More posts each week', 'Their calendar has 20 Instagram and Facebook posts and 9 Stories. Ours has 12 and 3. If that’s too many, keep the offers and the Lynnfield nail art reel, and drop the rest.'],
  ['Who posts them', 'Their page says our team schedules every approved post, including their 14. Justin needs to agree to that.'],
  ['No video for our four reels', 'Their list of photos to take doesn’t cover the videos for January 5, 12, 19 and 26. Add them to the shoots that are already planned.'],
  ['“Beauty salon” or “nail salon”', 'Their captions say “beauty salon”. Four of our Google and Nextdoor posts say “nail salon”, and Justin chose to keep it. The owner’s team says that’s still being decided.'],
  ['The logo', 'Use the “meraki” wordmark in new pictures, and leave the swan out.'],
  ['What stays as planned', 'Google, Nextdoor, the journal, Apple Maps, Yelp and the review replies aren’t in their calendar. They stay with us.'],
];

export const notesIn = (month: string) => feedback.filter((n) => n.date.startsWith(month));
