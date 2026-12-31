/** What the salon would see of a profile, and what the owner could learn from many. Made-up clients and numbers. */
import type { ReactNode } from 'react';
import { BrandLogo } from '../../../marketing/components/brand';
import { Board, Frame, Frames, Section } from './kit';
import { nailWords, StillEnd, StillStart, StillStep } from './MakeProfile';
import { samNumber } from './PhoneAccount';
import { allPoints, bonus, coupon, each, list, samAnswers, type Nailset } from './profile';
import { Hand, Look, Still, Tag } from './ProfileParts';
import s from './ideas.module.css';
import p from './profile.module.css';
import o from './salon.module.css';

/* ── One client, before a visit ────────────────────────── */

const Top = ({ who }: { who: string }) => (
  <p className={s.top}>
    <BrandLogo /> <span className={o.who}>{who}</span>
  </p>
);
const Visit = () => (
  <p className={o.visit}>
    <strong>Tuesday, September 14, 2:00 PM</strong>
    <br />
    Gel Manicure, Lynnfield
  </p>
);
const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className={`${p.part} ${o.block}`}>
    <h4>{title}</h4>
    {children}
  </section>
);
const Style = () => (
  <>
    <Block title="Nails Sam likes">
      <div className={p.preview}>
        <Hand shape="Almond" length="Medium" colors={samAnswers.colors} />
      </div>
      <p>
        <strong>{nailWords(samAnswers)}</strong>
      </p>
    </Block>
    <Block title="Looks they saved">
      <ul className={p.saved}>
        {samAnswers.looks.map((look) => (
          <li key={look}>
            <Look name={look} />
          </li>
        ))}
      </ul>
    </Block>
    <Block title="Coming up">
      <p>{list(samAnswers.coming)}</p>
    </Block>
  </>
);
const InPerson = () => <p className={p.onTheWay}>Ask about allergies and health before you start. We ask clients to leave them out of their profile.</p>;

const Technician = () => (
  <>
    <Top who="Technician" />
    <h3 className={p.title}>Sam</h3>
    <Visit />
    <Style />
    <InPerson />
  </>
);
const Desk = () => (
  <>
    <Top who="Front desk" />
    <h3 className={p.title}>Sam</h3>
    <Visit />
    <Block title="Reach Sam">
      <dl className={o.facts}>
        <dt>Mobile</dt>
        <dd>{samNumber}</dd>
        <dt>Email</dt>
        <dd>{samAnswers.email}</dd>
        <dt>Instagram</dt>
        <dd>{samAnswers.instagram}</dd>
      </dl>
    </Block>
    <Block title="News and offers">
      <dl className={o.facts}>
        <dt>Email</dt>
        <dd>Yes</dd>
        <dt>Text</dt>
        <dd>No</dd>
      </dl>
      <p>No means no marketing messages. Appointment messages are fine.</p>
    </Block>
    <Block title="Style">
      <p>{nailWords(samAnswers)}</p>
      <p>Looks: {list(samAnswers.looks)}</p>
      <p>Services: {list(samAnswers.services)}</p>
      <p>Coming up: {list(samAnswers.coming)}</p>
    </Block>
  </>
);
const Empty = () => (
  <>
    <Top who="Technician" />
    <h3 className={p.title}>Alex</h3>
    <p className={o.visit}>
      <strong>Tuesday, September 14, 3:15 PM</strong>
      <br />
      Signature Pedicure, Lynnfield
    </p>
    <Block title="No style added">
      <p>Ask what they’d like today. A profile is optional, so don’t press for one.</p>
    </Block>
    <InPerson />
  </>
);

const still = (children: ReactNode) => <Still>{children}</Still>;
const connection = 'Needs a connection to the booking system';

export const SalonSees = () => (
  <Board
    title="What the salon would see"
    lead="Each person sees only what helps them do their part. The technician sees style. The desk also sees how to reach the client, and which messages they said yes to. Sam and Alex are made up."
    legend={false}
  >
    <Frames>
      <Frame name="Technician, before the visit" note="Style only. No phone number, email or Instagram" mark={connection} tone="wait">
        {still(<Technician />)}
      </Frame>
      <Frame name="Front desk" note="The yes and no for messages is easy to see" mark={connection} tone="wait">
        {still(<Desk />)}
      </Frame>
      <Frame name="When there’s nothing to show" note="Most clients, at first" mark={connection} tone="wait">
        {still(<Empty />)}
      </Frame>
    </Frames>
    <Section title="Before anyone builds this">
      <ul className={o.notes}>
        <li>The visit at the top needs the connection. Without it, staff would look a client up by hand.</li>
        <li>Staff would need their own sign-in, and a rule for who sees what.</li>
        <li>Nobody opens the client’s Instagram or Facebook page from here. The draft policy says we use only what they type in.</li>
      </ul>
    </Section>
  </Board>
);

/* ── Many clients, as totals ───────────────────────────── */

const total = 120;
/** Groups this small could point to one person, so they never show as a number. */
const smallest = 5;
interface Question {
  title: string;
  answered: number;
  many?: boolean;
  rows: [string, number][];
  small?: string;
  use: string;
}
const questions: Question[] = [
  {
    title: 'Where they live',
    answered: 110,
    rows: [
      ['Peabody', 26],
      ['Lynnfield', 24],
      ['Newburyport', 21],
      ['Amesbury', 13],
      ['Salisbury', 9],
      ['Wakefield', 8],
    ],
    small: 'Other towns',
    use: 'Which towns to name in posts and ads.',
  },
  {
    title: 'How they found us',
    answered: 102,
    rows: [
      ['Google', 43],
      ['A friend', 28],
      ['Instagram', 19],
      ['Walked by', 7],
      ['Something else', 5],
    ],
    use: 'Where to spend time and money.',
  },
  {
    title: 'Looks they saved',
    answered: 88,
    many: true,
    rows: [
      ['French tips', 47],
      ['Tiny hearts', 29],
      ['Classic red', 26],
      ['Little flowers', 21],
      ['Deep teal', 12],
      ['Polka dots', 7],
    ],
    use: 'What to photograph and post next.',
  },
  {
    title: 'Colors',
    answered: 98,
    many: true,
    rows: [
      ['Soft pink', 52],
      ['Milky white', 44],
      ['Red', 31],
      ['Nude', 27],
      ['Teal', 14],
      ['Lilac', 12],
    ],
    use: 'Which shades to order and show.',
  },
  {
    title: 'Accounts they named',
    answered: 58,
    many: true,
    rows: [
      ['@petalhour.sample', 19],
      ['@tinycanvas.sample', 14],
      ['@glosslane.sample', 9],
      ['@quietlacquer.sample', 6],
    ],
    small: 'Other accounts',
    use: 'Whose style to learn from. Only accounts clients typed.',
  },
  {
    title: 'What’s coming up',
    answered: 61,
    many: true,
    rows: [
      ['A vacation', 24],
      ['A wedding', 18],
      ['A birthday or party', 16],
      ['A new job', 6],
    ],
    use: 'When to post about trips, weddings and parties.',
  },
];

const Bars = ({ title, answered, many, rows, small, use }: Question) => {
  const most = Math.max(...rows.map(([, n]) => n));
  return (
    <li>
      <h3>{title}</h3>
      <p>
        {answered} of {total} answered{many && '. They could pick more than one'}
      </p>
      <dl>
        {rows.map(([name, n]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>
              <span aria-hidden="true">
                <i style={{ width: `${(n / most) * 100}%` }} />
              </span>
              {n}
            </dd>
          </div>
        ))}
        {small && (
          <div>
            <dt>{small}</dt>
            <dd className={o.few}>Fewer than {smallest} each</dd>
          </div>
        )}
      </dl>
      <p className={o.useIt}>
        <strong>Helps decide</strong> {use}
      </p>
    </li>
  );
};

const groups: { name: string; size: number; nails: Nailset; facts: [string, string][]; ideas: string[] }[] = [
  {
    name: 'Getting ready for a wedding',
    size: 12,
    nails: { shape: 'Almond', length: 'Medium', colors: ['Soft pink'], art: 'french' },
    facts: [
      ['Live in', 'Newburyport and Amesbury'],
      ['Like', 'French tips, soft pink'],
      ['Found us on', 'Instagram'],
    ],
    ideas: ['A post with three French tip lengths', 'When to book before a wedding'],
  },
  {
    name: 'Short nails, soft colors',
    size: 23,
    nails: { shape: 'Square', length: 'Short', colors: ['Milky white'] },
    facts: [
      ['Live in', 'Lynnfield and Peabody'],
      ['Like', 'Milky white, nude'],
      ['Found us on', 'Google'],
    ],
    ideas: ['Photos of short nails on the Google profile', 'A post about booking your next visit before you go'],
  },
  {
    name: 'Color before a trip',
    size: 9,
    nails: { shape: 'Oval', length: 'Medium', colors: ['Red'] },
    facts: [
      ['Live in', 'Peabody and Wakefield'],
      ['Like', 'Classic red, pedicures'],
      ['Found us through', 'A friend'],
    ],
    ideas: ['A manicure and pedicure post before school vacation', 'A reminder that referring a new client earns points'],
  },
];

export const OwnerSees = () => (
  <Board
    title="What the owner would see"
    lead={`Totals only, never one person’s answers. These are ${total} made-up profiles, so nothing here is a finding about real clients.`}
    legend={false}
  >
    <Section title="The totals" note={`A group of fewer than ${smallest} never shows as a number, because it could point to one person.`}>
      <ul className={o.questions}>
        {questions.map((question) => (
          <Bars key={question.title} {...question} />
        ))}
      </ul>
    </Section>
    <Section title="Three example groups, for planning posts" note="Each is a group of clients who answered alike, not a person.">
      <ul className={o.groups}>
        {groups.map(({ name, size, nails, facts, ideas }) => (
          <li key={name}>
            <div className={p.preview}>
              <Hand {...nails} />
            </div>
            <h3>{name}</h3>
            <p>
              {size} of {total} sample profiles
            </p>
            <dl className={o.facts}>
              {facts.map(([what, value]) => (
                <div key={what}>
                  <dt>{what}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <strong>Post ideas</strong>
            <ul>
              {ideas.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
    <Section title="Read these with care">
      <ul className={o.notes}>
        <li>They describe the clients who made a profile, not every client.</li>
        <li>With only a few profiles, one or two answers can change the order.</li>
        <li>Accounts are only the ones clients name. We can’t see who anyone follows.</li>
        <li>Any post still needs a real photo of our own work, and the owner’s OK.</li>
      </ul>
    </Section>
  </Board>
);

/* ── What we ask, and why ──────────────────────────────── */

const asks: { what: string; why: string; need: string; how: string; tag?: string }[] = [
  { what: 'Mobile number', why: 'To sign in', need: 'Needed', how: 'They type it, and a texted code proves it’s theirs' },
  { what: 'Email', why: 'Receipts and messages about appointments', need: 'Optional', how: 'They type it after signing in', tag: 'To confirm' },
  { what: 'When they signed in', why: 'To keep profiles safe', need: 'Recorded', how: 'Saved each time they sign in' },
  { what: '18 or older', why: 'Profiles are for people 18 and over', need: 'Needed', how: 'A box to check, first time only', tag: 'To confirm' },
  { what: 'First name', why: 'To greet them', need: 'Optional', how: 'They type it' },
  { what: 'Favorite salon', why: 'To show their salon first', need: 'Optional', how: 'They pick one' },
  { what: 'Town or ZIP', why: 'To see which areas clients come from', need: 'Optional', how: 'They type or pick it. Never a street address' },
  { what: 'Nail shape, length and colors', why: 'So the technician can see what they have in mind', need: 'Optional', how: 'They tap what they like' },
  { what: 'Looks and services', why: 'To suggest services, and so the technician can see what they have in mind', need: 'Optional', how: 'They tap what they like' },
  { what: 'Instagram handle', why: 'To recognize them when they tag or message us', need: 'Optional', how: 'They type it' },
  { what: 'Facebook link', why: 'The same', need: 'Optional', how: 'They paste it', tag: 'To decide' },
  { what: 'Accounts they like', why: 'To see which styles clients enjoy', need: 'Optional', how: 'They type names' },
  { what: 'How they found us', why: 'To know which ads, posts and recommendations bring people in', need: 'Optional', how: 'They pick one' },
  { what: 'What’s coming up', why: 'To suggest a good time to book', need: 'Optional', how: 'They pick any' },
  { what: 'News and offers', why: 'To send them only to people who say yes', need: 'Optional', how: 'Two boxes, one for email and one for texts. Both start empty' },
  { what: 'Birthday month', why: 'Birthday points, if they’re approved', need: 'Not asked yet', how: 'They would pick a month', tag: 'Held' },
];

export const WhatWeAsk = () => (
  <Board
    title="What we ask, and why"
    lead="A client can book and earn points with no profile at all. If they make one, only the mobile number and the age box are needed."
    legend={false}
  >
    <table className={o.asks}>
      <thead>
        <tr>
          <th scope="col">What</th>
          <th scope="col">Why</th>
          <th scope="col">Needed?</th>
          <th scope="col">How we’d get it</th>
        </tr>
      </thead>
      <tbody>
        {asks.map(({ what, why, need, how, tag }) => (
          <tr key={what}>
            <th scope="row">
              {what} {tag && <Tag>{tag}</Tag>}
            </th>
            <td data-label="Why">{why}</td>
            <td data-label="Answer">{need}</td>
            <td data-label="How">{how}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className={o.lone}>We also count answers as a group, to plan services, colors, posts and ads.</p>
    <Section title="What Instagram and Facebook allow">
      <ul className={o.notes}>
        <li>
          <strong>We can’t look up who a client follows.</strong> We found no supported way to read it, and Instagram’s terms don’t allow collecting it automatically without
          permission.
        </li>
        <li>
          <strong>Instagram has no connection for personal accounts.</strong> The old one closed on December 4, 2024. Today’s covers business and creator accounts only.
        </li>
        <li>
          <strong>There’s no Facebook login.</strong> The mobile number is the only way to sign in.
        </li>
        <li>
          <strong>So we ask.</strong> We know what clients type or tap, and nothing else.
        </li>
      </ul>
    </Section>
    <Section title="What we leave out">
      <p className={o.lone}>
        Health details, anything about children, income, religion, politics and street addresses. Clients tell the salon about allergies and health in person, before a service.
      </p>
    </Section>
  </Board>
);

/* ── Points or a coupon ────────────────────────────────── */

const choices = [
  {
    name: 'A. Points for each step',
    rows: [
      `${each} points a step, ${allPoints} in all. That’s about $3.50 toward $30 off`,
      'Something for every step, even if they stop partway',
      'Someone adds the points by hand at the next visit',
      'It adds to their Client Rewards points, so there’s a reason to come back',
      'When the points expire. Clients who finish later may need more than one entry',
    ],
  },
  {
    name: 'B. One coupon for finishing',
    rows: [
      `${coupon} the next service`,
      'Nothing until all seven steps are done',
      'The desk takes it off once, and marks it used',
      'Easy to understand, and used up in one visit',
      'If it can be used with other offers, and when it runs out',
    ],
  },
  {
    name: 'C. One bonus for finishing',
    rows: [
      `${bonus} points, about $5 toward $30 off`,
      'Nothing until all seven steps are done',
      'One entry at the next visit',
      `It matches the other ${bonus}-point bonuses in Client Rewards`,
      'When the points expire',
    ],
  },
];
const topics = ['Worth', 'What the client feels', 'Work for the salon', 'Good for', 'Still to find out'];

export const PointsOrCoupon = () => (
  <Board
    title="Points or a coupon"
    lead="Three ways to thank a client for filling in a profile. Every amount is an example. Client Rewards has no rule for this today, so the owner would need to add one."
    legend="are examples. No amount is decided."
  >
    <div className={o.choices}>
      {choices.map((choice) => (
        <section key={choice.name}>
          <h2>{choice.name}</h2>
          <Tag>Example, not decided</Tag>
          <dl>
            {topics.map((topic, i) => (
              <div key={topic}>
                <dt>{topic}</dt>
                <dd>{choice.rows[i]}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
    <Section title="A. Points for each step">
      <Frames>
        <Frame name="Start">
          <StillStart />
        </Frame>
        <Frame name="A step">
          <StillStep step="town" />
        </Frame>
        <Frame name="Done">
          <StillEnd />
        </Frame>
      </Frames>
    </Section>
    <Section title="B. One coupon for finishing">
      <Frames>
        <Frame name="Start">
          <StillStart reward="coupon" />
        </Frame>
        <Frame name="A step">
          <StillStep step="town" reward="coupon" />
        </Frame>
        <Frame name="Done">
          <StillEnd reward="coupon" />
        </Frame>
      </Frames>
    </Section>
    <Section title="C. One bonus for finishing">
      <Frames>
        <Frame name="Start">
          <StillStart reward="bonus" />
        </Frame>
        <Frame name="A step">
          <StillStep step="town" reward="bonus" />
        </Frame>
        <Frame name="Done">
          <StillEnd reward="bonus" />
        </Frame>
      </Frames>
    </Section>
    <Section title="Adding points by hand, for A and C">
      <ul className={o.notes}>
        <li>The front desk can add points by hand, one client at a time, with a reason. Not tested yet.</li>
        <li>
          To decide: when these points expire. The desk has to pick a date each time. The plan for other Client Rewards points is 18 months without activity, but the owner hasn’t
          confirmed it. We also need to check whether points added by hand can follow the same rule.
        </li>
        <li>We expect clients to see these points when they log in to online booking, but we haven’t seen it yet.</li>
      </ul>
    </Section>
    <Section title="The same for all three">
      <ul className={o.notes}>
        <li>The thank-you is for filling in the profile. It’s never for following, liking, tagging or reviewing.</li>
        <li>Saying yes to news and offers never adds anything, and saying no never takes anything away.</li>
        <li>To decide: what happens to the points or coupon if a client deletes their profile.</li>
      </ul>
      <p className={o.pick}>
        <strong>Our pick: C.</strong> It’s one entry for the desk, and it matches the other bonuses in Client Rewards, so there’s no new kind of reward to explain. It’s fair only
        if clients can finish without sharing their town, Instagram or Facebook. Try adding points for one client first.
      </p>
    </Section>
  </Board>
);
