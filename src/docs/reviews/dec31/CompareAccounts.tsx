/** Version 1 asks for a phone number. Version 2 asks more. */
import { Board, Frame, Frames, Section } from './kit';
import { StillStep } from './MakeProfile';
import { StillLogin } from './PhoneAccount';
import p from './profile.module.css';

const versions = [
  {
    name: 'Version 1. Just a phone number',
    line: 'A number and a code. The first time, a box to say they’re 18 or older.',
    rows: [
      ['A mobile number', 'An email, if they want to'],
      ['One place to read how points work and to book', 'Their points and next visit, but only once it’s connected to the booking system'],
      ['Their number, and an email from some', 'Nothing about hometown, style, Instagram or who they follow'],
      [
        'A sign-in service that texts codes. Each text costs a little',
        'A line in the privacy policy, approved by the owner',
        'To decide: how to help a client who lost their number',
        'For points and visits: a connection to the booking system. We haven’t tested one',
      ],
    ],
  },
  {
    name: 'Version 2. Asks more',
    line: 'The same sign-in, then eight short steps. Any can be skipped.',
    rows: [
      ['The same number and email', 'If they want to: town, nail style, looks they love, Instagram or Facebook, whose nails they love, how they found us, what’s coming up'],
      ['Everything in version 1', 'A technician who can see what they have in mind', 'Points or a coupon, if the owner decides on one'],
      ['Which towns clients come from', 'Which styles and accounts they like, from what they tell us', 'How people find us'],
      [
        'Everything version 1 needs',
        'Somewhere safe to keep the answers',
        'A rule for points or coupons. The program has none today',
        'For points: the front desk can add them by hand, one client at a time, with a reason. Not tested yet. They also need a rule for when they expire',
        'A longer privacy policy, approved by the owner',
      ],
    ],
  },
];
const topics = ['What the client gives', 'What they get', 'What we learn', 'What has to be true first'];

const Table = ({ of, className }: { of: typeof versions; className?: string }) => (
  <table className={`${p.compare} ${className ?? ''}`}>
    <thead>
      <tr>
        {of.map((version) => (
          <th key={version.name} scope="col">
            <strong>{version.name}</strong>
            {version.line}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {topics.map((topic, i) => (
        <tr key={topic}>
          {of.map((version) => (
            <td key={version.name}>
              <b>{topic}</b>
              <ul>
                {version.rows[i].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export const CompareAccounts = () => (
  <Board
    title="Two versions of the client account"
    lead="Version 1 is quicker to join, but on its own it teaches us almost nothing. Version 2 tells us who our clients are. Both start with the same sign-in, so version 1 can come first and the questions can be added later."
    legend={false}
  >
    <div className={p.wide}>
      <Table of={versions} />
    </div>
    <div className={p.narrow}>
      {versions.map((version) => (
        <Table key={version.name} of={[version]} />
      ))}
    </div>
    <Section title="What it feels like">
      <Frames>
        <Frame name="Version 1" note="One field, then a code">
          <StillLogin />
        </Frame>
        <Frame name="Version 2" note="One of the eight steps after that">
          <StillStep step="inspires" />
        </Frame>
      </Frames>
    </Section>
  </Board>
);
