/** An idea: what a client sees after signing in on our own site. Made-up clients, with sample numbers. */
import type { ReactNode } from 'react';
import { BrandLogo } from '../../../marketing/components/brand';
import { EarnPicture } from './EarnTabs';
import { levels, type EarnArt } from './ideas';
import { Button, Screen, Steps, Visit } from './Journey';
import { Avatar, Board, Fit, Frame, Nails, Section } from './kit';
import { program } from './rewards';
import s from './ideas.module.css';
import a from './account.module.css';

/**
 * Sam, counted with the settled rules only: 30 points were left after the first $30 off, then 30 for a visit,
 * 50 for a friend, and 35 for each of two visits booked on the day of the one before.
 */
export const sam = { name: 'Sam', points: 180, ready: 340 };
const history: { date: string; items: [string, string][] }[] = [
  {
    date: 'August 24',
    items: [
      ['Services', '+30'],
      ['Booked your next visit', '+5'],
    ],
  },
  {
    date: 'August 3',
    items: [
      ['Services', '+30'],
      ['Booked your next visit', '+5'],
    ],
  },
  { date: 'July 24', items: [['A friend’s first visit', '+50']] },
  { date: 'July 13', items: [['Services', '+30']] },
  { date: 'June 22', items: [['Used for $30 off', '−300']] },
];
const next = { service: 'Gel Manicure', when: 'Tuesday, September 14, 2:00 PM' };

/** The two lines on the card, for every range of points. */
const cardLines = (points: number, brandNew?: boolean): [string, string] => {
  if (points >= 600) return ['$30 off is ready', `You have ${points} points.`];
  if (points > 300) return ['$30 off is ready', `Plus ${points - 300} points toward your next one.`];
  if (points === 300) return ['$30 off is ready', 'Show it at the front desk.'];
  const small =
    points >= 270
      ? 'One more visit could do it.'
      : points > 150
        ? 'More than halfway.'
        : points === 150
          ? 'You’re halfway there.'
          : points > 0
            ? 'You’ve made a start.'
            : brandNew
              ? 'Your first visit earns 50 points.'
              : 'Spend $30 or more on services to earn 30 points.';
  return [`${300 - points} points to $30 off`, small];
};

type Tone = 'deep' | 'aqua' | 'blush';
export const PointsCard = ({
  points = sam.points,
  tone = 'deep',
  level,
  name = sam.name,
  brandNew,
}: {
  points?: number;
  tone?: Tone;
  level?: string;
  name?: string;
  brandNew?: boolean;
}) => {
  const [line, small] = cardLines(points, brandNew);
  return (
    <div className={a.card} data-tone={tone}>
      <span className={a.cardSwan} aria-hidden="true">
        <Avatar />
      </span>
      <p className={a.cardTop}>
        <BrandLogo />
        <span>{level ?? program.name}</span>
      </p>
      <p className={a.cardPoints}>
        <b>{points}</b> points
      </p>
      <Nails points={points} onDeep={tone === 'deep'} row />
      <p className={a.cardFoot}>
        <span>
          <strong>{line}</strong>
          <br />
          {small}
        </span>
        <b>{name}</b>
      </p>
    </div>
  );
};

/**
 * The picture sits in a ring. It fills when a one-time way is done; ways that can be earned again show a count.
 * The words say the same, so color is never the only sign.
 */
interface Way {
  art: EarnArt;
  points: number;
  name: string;
  line: string;
  state?: 'done' | 'count';
}
const ways: Way[] = [
  { art: '30-spend', points: 30, name: 'Services', line: '11 times so far', state: 'count' },
  { art: '50-first-visit', points: 50, name: 'First visit', line: 'Done', state: 'done' },
  { art: '50-refer', points: 50, name: 'Refer a friend', line: '1 so far', state: 'count' },
  { art: '50-try-new', points: 50, name: 'Something new', line: 'Try lashes or a facial' },
  { art: '10-rebook-first', points: 10, name: 'Second visit', line: 'Done', state: 'done' },
  { art: '5-rebook-next', points: 5, name: 'Next visit', line: '8 times so far', state: 'count' },
  { art: '5-gift-card', points: 5, name: 'Gift card', line: 'Buy one for someone' },
];
/** An existing client in early January: nothing counted yet, and no tiles for a first or second visit. */
const waysAtZero: Way[] = [
  { art: '30-spend', points: 30, name: 'Services', line: '$30 or more on services in one transaction' },
  { art: '50-refer', points: 50, name: 'Refer a friend', line: 'Ask them to give us your name' },
  { art: '50-try-new', points: 50, name: 'Something new', line: 'Try lashes or a facial' },
  { art: '5-rebook-next', points: 5, name: 'Next visit', line: 'Book it on the day of your visit' },
];
const WayTiles = ({ items = ways }: { items?: Way[] }) => (
  <ul className={a.ways}>
    {items.map((way) => (
      <li key={way.art}>
        <span className={a.ring} data-state={way.state}>
          <EarnPicture art={way.art} />
        </span>
        <b>+{way.points}</b>
        <span className={a.wayLine}>
          <strong>{way.name}</strong>
          <br />
          {way.state === 'done' ? (
            <span className={a.done}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3 8.500 3.200 3.200L13 5" />
              </svg>
              Done
            </span>
          ) : (
            way.line
          )}
        </span>
      </li>
    ))}
  </ul>
);

const tabs = ['Points', 'Visits'];
export const Tabs = ({ on, items = tabs }: { on: string; items?: string[] }) => (
  <p className={a.tabs}>
    {items.map((name) => (
      <span key={name} data-on={name === on || undefined}>
        {name}
      </span>
    ))}
  </p>
);
const Signed = ({ tab, children }: { tab: string; children: ReactNode }) => (
  <Screen>
    <p className={s.top}>
      <BrandLogo /> <span className={s.fakeLink}>Sign out</span>
    </p>
    <Tabs on={tab} />
    {children}
  </Screen>
);
const Again = ({ service, date }: { service: string; date: string }) => (
  <div className={a.again}>
    <p>
      <strong>{service}</strong>
      <br />
      {date}, Lynnfield
    </p>
    <Button book>Book again</Button>
  </div>
);
export const NextVisit = ({ cancel, when = next.when, as: H = 'h4' }: { cancel?: boolean; when?: string; as?: 'h2' | 'h4' }) => (
  <div className={s.tile}>
    <H className={a.tileTitle}>Your next visit</H>
    <Visit service={next.service} when={when} />
    {cancel && (
      <>
        <span className={s.fakeLink}>Cancel this visit</span>
        <span>Need a different time? Call your salon.</span>
      </>
    )}
  </div>
);
const PastPoints = () => (
  <>
    <p className={a.filters}>
      <span data-on>All</span> <span>Added</span> <span>Used</span>
    </p>
    <p className={a.onWay}>
      <strong>On the way</strong>
      <br />
      +5 after your visit on September 14
    </p>
    <ul className={a.history}>
      {history.map(({ date, items }) => (
        <li key={date}>
          <small>{date}, Lynnfield</small>
          {items.map(([what, change]) => (
            <p key={what} data-used={change.startsWith('−') || undefined}>
              <span>{what}</span>
              <b>{change}</b>
            </p>
          ))}
        </li>
      ))}
    </ul>
  </>
);

const Desktop = () => (
  <Fit width={1200}>
    <div className={`${s.screen} ${a.desktop}`}>
      <header>
        <BrandLogo />
        <Tabs on="Points" />
        <span className={s.fakeLink}>Sign out</span>
      </header>
      <h3>Hi {sam.name}</h3>
      <div className={a.desktopTop}>
        <PointsCard />
        <NextVisit />
        <div className={s.tile}>
          <h4>Your past visits</h4>
          <Visit service="Gel Manicure" date="Tuesday, August 24" />
          <Button book>Book again</Button>
        </div>
      </div>
      <h4>Ways to earn</h4>
      <WayTiles items={ways.filter((way) => way.art !== '5-gift-card' && way.state !== 'done')} />
      <p>Facials in Lynnfield only.</p>
    </div>
  </Fit>
);

export const ClientAccount = () => (
  <Board
    title="Client account"
    lead="An idea: what a client could see after signing in on our own website. Most of it is already in the booking login today, so it may not be worth building. Made-up clients, with sample numbers."
    legend={false}
  >
    <Steps
      items={[
        {
          title: 'Sign in',
          line: 'With their mobile number. No password.',
          mark: 'Sample',
          screen: (
            <Screen tone="mint">
              <BrandLogo />
              <h3>My Meraki</h3>
              <p>Your points and visits in one place.</p>
              <div className={s.field}>
                Mobile number <span>(555) 555-0142</span>
                <small>We’ll text you a code to sign in.</small>
              </div>
              <Button>Send my code</Button>
            </Screen>
          ),
          notes: [['open', 'Signing in on our own site. Booking keeps its own sign-in.']],
        },
        {
          title: 'Enter the code',
          line: 'The words are the same for everyone, so the page never gives away who is a client.',
          mark: 'Sample',
          screen: (
            <Screen tone="mint">
              <BrandLogo />
              <h3>Enter your code</h3>
              <p>We sent it to (555) 555-0142.</p>
              <p className={s.code}>
                {[...'482915'].map((digit, i) => (
                  <span key={i}>{digit}</span>
                ))}
              </p>
              <Button>Sign in</Button>
              <p className={s.fakeLink}>Send a new code</p>
              <p className={s.fakeLink}>Use a different number</p>
            </Screen>
          ),
          notes: [['open', 'The one-time code. It would be ours to build.']],
        },
        {
          title: 'Home',
          line: 'The card comes first. Each nail is 30 points, and the tenth has the bow.',
          mark: 'Sample',
          screen: (
            <Signed tab="Points">
              <h3>Hi {sam.name}</h3>
              <PointsCard />
              <NextVisit />
              <Again service="Gel Manicure" date="August 24" />
            </Signed>
          ),
          notes: [
            ['today', 'The points number, the next visit and booking again.'],
            ['possible', 'Showing them on our own card.'],
            ['confirm', 'A gift card balance. There’s no tab for it until then.'],
          ],
        },
        {
          title: 'Ways to earn',
          line: 'One-time ways fill their ring when they’re done. The others keep a count.',
          mark: 'Sample',
          screen: (
            <Signed tab="Points">
              <h3>Ways to earn</h3>
              <WayTiles />
              <p>Facials in Lynnfield only.</p>
            </Signed>
          ),
          notes: [
            ['possible', 'Visits and purchases, to mark what is done.'],
            ['work', 'How many friends a client has sent. Friends’ names never show.'],
            ['confirm', 'The other counts. Buying a gift card adds no points today, and massage is left out until it can be booked. Birthday month is on hold, so it has no tile.'],
          ],
        },
        {
          title: 'Points history',
          line: 'The date, what it was for, and points added or used.',
          mark: 'Sample',
          screen: (
            <Signed tab="Points">
              <h3>Points history</h3>
              <PastPoints />
            </Signed>
          ),
          notes: [
            ['today', 'The total only.'],
            ['open', 'The history, line by line.'],
          ],
        },
        {
          title: 'Visits',
          line: 'Canceling online works up to 12 hours before. After that, clients call the salon.',
          mark: 'Sample',
          screen: (
            <Signed tab="Visits">
              <NextVisit cancel />
              <h4>Your past visits</h4>
              <Again service="Gel Manicure" date="August 24" />
              <Again service="Signature Pedicure" date="August 3" />
            </Signed>
          ),
          notes: [
            ['today', 'Past and upcoming visits, booking again, and canceling up to 12 hours before.'],
            ['possible', 'Listing visits on our own page.'],
          ],
        },
        {
          title: 'Reward ready',
          line: 'All ten nails are filled, and the client shows this at the desk.',
          mark: 'Sample',
          screen: (
            <Screen tone="mint">
              <BrandLogo />
              <h3>Your $30 off is ready</h3>
              <PointsCard points={sam.ready} />
              <p>
                <strong>Uses 300 points</strong>
              </p>
              <p className={a.show}>Show this screen at the front desk before you pay.</p>
              <p>Opening this screen doesn’t use your points.</p>
              <Button book>Book now</Button>
              <p className={`${s.fakeLink} ${a.center}`}>Not today</p>
              <p className={a.small}>For services only. Can’t be used on products or gift cards, or with other offers.</p>
            </Screen>
          ),
          notes: [
            ['today', 'The points number. The desk takes the $30 off in Meevo.'],
            ['possible', 'This screen, once a client reaches 300.'],
            ['confirm', 'The small print.'],
          ],
        },
        {
          title: 'The card, by level',
          line: 'The same card in three colors, if the owner chooses levels.',
          mark: 'Idea only',
          screen: (
            <Screen>
              {(
                [
                  ['blush', 90],
                  ['aqua', 180],
                  ['deep', 270],
                ] as [Tone, number][]
              ).map(([tone, points], i) => (
                <PointsCard key={tone} tone={tone} points={points} level={levels.cards[i].name} />
              ))}
            </Screen>
          ),
          notes: [['confirm', 'Levels count points earned in a year, not the points on the card. Names and colors are examples, and the desk would move clients up by hand.']],
        },
      ]}
    />
    <Section title="Home, with 0 points" note="What a client sees before any points are added.">
      <ul className={a.zero}>
        <li>
          <Frame mark="Sample" name="Brand-new client" note="Booked, but hasn’t come in yet.">
            <Signed tab="Points">
              <h3>Welcome, Ava</h3>
              <PointsCard points={0} name="Ava" brandNew />
              <NextVisit when="Tuesday, January 5, 2:00 PM" />
              <h4>Your past visits</h4>
              <p>Your visits will show up here after you come in.</p>
            </Signed>
          </Frame>
        </li>
        <li>
          <Frame mark="Sample" name="Existing client" note="What most clients would see in early January.">
            <Signed tab="Points">
              <h3>Hi Leo</h3>
              <PointsCard points={0} name="Leo" />
              <Again service="Gel Manicure" date="December 15" />
              <h4>Ways to earn</h4>
              <WayTiles items={waysAtZero} />
              <p>Facials in Lynnfield only.</p>
            </Signed>
          </Frame>
        </li>
      </ul>
    </Section>
    <Section title="The card, as points add up" note="The line under the points changes along the way.">
      <div className={a.stages}>
        {[30, 180, 270, 340].map((points) => (
          <Frame key={points} mark="Sample" name={`${points} points`}>
            <div className={`${s.screen} ${a.stage}`}>
              <PointsCard points={points} />
              {points >= 300 && <Button>Show my $30 off</Button>}
            </div>
          </Frame>
        ))}
      </div>
    </Section>
    <Section title="On a computer">
      <Frame mark="Sample" name="Home" note="The same card, with visits beside it.">
        <Desktop />
      </Frame>
    </Section>
    <Section title="Before anyone builds this">
      <ul className={s.beforeList}>
        <li>
          <strong>Meevo’s connection.</strong> It needs approval and setup, and nothing has been tried yet.
        </li>
        <li>
          <strong>Two logins.</strong> Booking would keep its own login, so clients might sign in twice.
        </li>
        <li>
          <strong>Privacy.</strong> The privacy policy would have to cover it, and these pages stay out of Google.
        </li>
        <li>
          <strong>Safety.</strong> Sign-in codes need a limit on tries, and gift cards need a security check.
        </li>
      </ul>
    </Section>
  </Board>
);
