/**
 * Google profile checklist (Dec 18, 2026): a dated reminder of how both Google Business Profiles score on the
 * Localo audit, what raises the score in priority order, what not to chase, and the rules for any profile change.
 *
 * A snapshot, not live data: the figures are as of the audits named on each row, and the Dec 18 edits are not in
 * them yet. Status tags are neutral outlines, never green.
 */
import type { ReactNode } from 'react';
import { Callout, DocTable } from '../components';
import s from './gbpchecklist.module.css';

type Status = 'owner posting' | 'on hold' | 'to do' | 'check first' | 'done';
const STATUS: Record<Status, { icon: string; words: string }> = {
  'owner posting': { icon: '◷', words: 'Owner posting' },
  'on hold': { icon: '⏸', words: 'On hold' },
  'to do': { icon: '☐', words: 'To do' },
  'check first': { icon: '?', words: 'Check first' },
  done: { icon: '✓', words: 'Done' },
};

export function StatusTag({ status }: { status: Status }) {
  const t = STATUS[status];
  return (
    <span className={s.tag}>
      <span aria-hidden="true">{t.icon}</span> {t.words}
    </span>
  );
}

/** Localo audit scores, before and after round 1 of the profile fixes. */
export const gbpScores = [
  { salon: 'Lynnfield', before: 50, beforeDate: 'Dec 7', after: 65, afterDate: 'Dec 14' },
  { salon: 'Newburyport', before: 43, beforeDate: 'Dec 6', after: 61, afterDate: 'Dec 13' },
] as const;

export function GbpScores() {
  return (
    <DocTable caption="Localo audit score for each Google profile. Higher is better; about 85–90% is a realistic ceiling.">
      <table>
        <thead>
          <tr>
            <th>Salon</th>
            <th>Before</th>
            <th>Latest</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {gbpScores.map((r) => (
            <tr key={r.salon}>
              <td>{r.salon}</td>
              <td>
                {r.before}% <span className={s.note}>({r.beforeDate})</span>
              </td>
              <td>
                <strong>{r.after}%</strong> <span className={s.note}>({r.afterDate})</span>
              </td>
              <td>+{r.after - r.before} points</td>
            </tr>
          ))}
        </tbody>
      </table>
    </DocTable>
  );
}

export function GbpAlreadyOk() {
  return (
    <p className={s.ok}>
      <span className={s.check} aria-hidden="true">
        ✓
      </span>{' '}
      Already in place at both salons: verified, primary category Nail salon, a description of 600–750 characters, opening hours, a website link with tracking tags, 115 directory
      listings, and profile protection on.
    </p>
  );
}

type Row = { key: string; title: string; lynnfield: ReactNode; newburyport: ReactNode; plan: ReactNode; status: [Status, Status] };

/** What raises the score, in priority order. */
const ROWS: Row[] = [
  {
    key: 'a',
    title: 'Review replies',
    lynnfield: '57% of reviews answered',
    newburyport: '31% of reviews answered',
    plan: 'Target 80%. The biggest single gain. The owner OK’d the replies on Dec 8 and posts them herself, from her own Google account, so they show as the owner’s reply. The most recent 7 go first (slides 9–16 of the replies deck), then a few a day. After that, every new review gets a reply within 48 hours. Re-check the Localo reply rate 2 weeks after posting starts.',
    status: ['owner posting', 'owner posting'],
  },
  {
    key: 'b',
    title: 'Posts',
    lynnfield: '0 regular posts; 1 offer',
    newburyport: '0 regular posts; 0 offers',
    plan: 'Target at least 10 in total, 3–5 a month, and at least 3 offers. The post calendar is ready; posts are on hold. Each post needs the owner’s OK on its wording and Justin’s yes.',
    status: ['on hold', 'on hold'],
  },
  {
    key: 'c',
    title: 'Photos',
    lynnfield: '0 new photos a month',
    newburyport: '14 photos (competitor target 37); 0 new a month, competitors add about 4.6',
    plan: '4–5 real photos a month per salon, from the photo shot list. Phone photos of real work count.',
    status: ['to do', 'to do'],
  },
  {
    key: 'd',
    title: 'New reviews',
    lynnfield: '0 new reviews a month',
    newburyport: '0 new reviews a month; rating 4.2, which Localo flags as an error (target 4.7–4.9)',
    plan: 'A review request after each visit (from Meevo or the front desk). It also lifts the Newburyport rating. Recent complaints are about nail service quality, which the Q1 nail quality plan addresses.',
    status: ['to do', 'to do'],
  },
  {
    key: 'e',
    title: 'Small fixes',
    lynnfield: 'Add “Spa” as an additional category (the owner prefers Spa).',
    newburyport:
      'Add “Facial spa” or “Eyebrow bar” only if Newburyport really offers those services. Description: add 3 of the words Localo suggests (North Shore, beauty, team, wellness).',
    plan: 'Both: add a third social link (for example Instagram) if an account exists. New description wording needs the owner’s OK first.',
    status: ['to do', 'check first'],
  },
];

export function GbpPriorities() {
  return (
    <DocTable caption="What raises the score, most first. A status for each salon.">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>What</th>
            <th>Lynnfield</th>
            <th>Newburyport</th>
            <th>Plan</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.key}>
              <td>{r.key}</td>
              <td>
                <strong>{r.title}</strong>
              </td>
              <td>
                <StatusTag status={r.status[0]} />
                <span className={s.cell}>{r.lynnfield}</span>
              </td>
              <td>
                <StatusTag status={r.status[1]} />
                <span className={s.cell}>{r.newburyport}</span>
              </td>
              <td>{r.plan}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </DocTable>
  );
}

const SKIP: [string, string][] = [
  [
    'Keywords in the business name (for example “Nails Lynnfield”)',
    'Localo marks this as an error, but adding keywords to the name breaks Google’s guidelines and risks a suspension. Keep the real business names.',
  ],
  ['Hair salon, Make-up artist, Massage therapist and Hair extension technician categories', 'These services aren’t offered, and massage is paused until January 2027.'],
  ['Localo’s advice to remove Facial spa, Eyelash salon and Skin care clinic at Lynnfield', 'These services are offered, so the categories stay.'],
  ['Lynnfield’s 1,621-photo target', 'One large competitor skews it.'],
  ['A perfect score', 'About 85–90% is a realistic ceiling. Review replies, posts, photos and new reviews get most of the way.'],
];

export function GbpNotToChase() {
  return (
    <DocTable caption="What not to chase, and why.">
      <table>
        <thead>
          <tr>
            <th>Don’t chase</th>
            <th>Why</th>
          </tr>
        </thead>
        <tbody>
          {SKIP.map(([what, why]) => (
            <tr key={what}>
              <td>{what}</td>
              <td>{why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </DocTable>
  );
}

export function GbpRules() {
  return (
    <Callout tone="caution" title="Before any profile change">
      Every Google profile change needs Justin’s direct yes. New wording also needs the owner’s OK. Google posts stay on hold until Justin lifts the hold. The owner posts review
      replies from her own account. Next Localo re-check: about Dec 21, and after any batch of changes.
    </Callout>
  );
}

export function GbpPending() {
  return (
    <p className={s.stamp}>
      Scores as of Dec 13–14, before the Dec 18 edits: gel and Dazzle Dry touch-ups changed from 3 to 5 days at both salons, and the Newburyport gel price back to $45. All three
      wait for Google’s review.
    </p>
  );
}

/** The whole checklist, for the story and the page. */
export function GbpChecklist() {
  return (
    <div className={s.root}>
      <h3>How we’re doing</h3>
      <GbpScores />
      <GbpPending />
      <GbpAlreadyOk />
      <h3>What raises the score</h3>
      <GbpPriorities />
      <h3>What not to chase</h3>
      <GbpNotToChase />
      <GbpRules />
    </div>
  );
}
