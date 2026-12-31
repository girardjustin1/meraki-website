/** What a client goes through, screen by screen. Sample numbers only. */
import type { ReactNode } from 'react';
import { painted } from '../../../data/painted';
import { BrandLogo } from '../../../marketing/components/brand';
import { EarnPicture, NailMark } from './EarnTabs';
import { levels } from './ideas';
import { Board, Fit, Nails, NewPicture, Phone, Section } from './kit';
import { example, program } from './rewards';
import s from './ideas.module.css';

const W = 375;
const H = 620;

export const Screen = ({ tone, middle, children }: { tone?: 'deep' | 'mint' | 'blush' | 'aqua'; middle?: boolean; children: ReactNode }) => (
  <div className={s.device}>
    <Fit width={W}>
      <div className={s.screen} data-tone={tone} data-middle={middle || undefined}>
        {children}
      </div>
    </Fit>
  </div>
);
export const Button = ({ children, book }: { children: string; book?: boolean }) => (
  <span className={s.button} data-book={book || undefined}>
    {children}
  </span>
);
export const Rows = ({ items, total }: { items: [string, string][]; total?: boolean }) => (
  <ul className={s.rows} data-total={total || undefined}>
    {items.map(([what, value]) => (
      <li key={what}>
        <span>{what}</span> <b>{value}</b>
      </li>
    ))}
  </ul>
);
export const Visit = ({ service, when, date, salon = 'Lynnfield' }: { service: string; when?: string; date?: string; salon?: string }) => (
  <dl className={s.visitCard}>
    <dt>Service</dt>
    <dd>{service}</dd>
    <dt>{when ? 'Date and time' : 'Date'}</dt>
    <dd>{when ?? date}</dd>
    <dt>Salon</dt>
    <dd>{salon}</dd>
  </dl>
);
const Points = ({ points, deep }: { points: number; deep?: boolean }) => (
  <>
    <p className={s.bigPts}>{points}</p>
    <Nails points={points} onDeep={deep} row />
  </>
);

/** Where each part of a screen would come from. Sits under the screen, never in it. */
export type Note = ['today' | 'possible' | 'work' | 'open' | 'confirm', string];
const noteNames = { today: 'In Meevo today', possible: 'Needs a connection to the booking system', work: 'Possible, needs work', open: 'Not confirmed', confirm: 'To confirm' };
export const Notes = ({ items }: { items: Note[] }) => (
  <ul className={s.notes}>
    {items.map(([kind, text]) => (
      <li key={text}>
        <strong data-kind={kind}>{noteNames[kind]}</strong> {text}
      </li>
    ))}
  </ul>
);

export interface Step {
  n?: string;
  title: string;
  line: string;
  mark?: string;
  screen: ReactNode;
  notes?: Note[];
}
export const Steps = ({ items }: { items: Step[] }) => (
  <ol className={s.journey} data-notes={items.some((step) => step.notes) || undefined}>
    {items.map((step, i) => (
      <li key={step.title + step.mark}>
        <header className={s.stepHead}>
          <span>{step.n ?? i + 1}</span>
          <h2>{step.title}</h2>
          <p>{step.line}</p>
          {step.mark && <mark>{step.mark}</mark>}
        </header>
        {step.screen}
        {step.notes && <Notes items={step.notes} />}
      </li>
    ))}
  </ol>
);

/* ── The journeys ──────────────────────────────────────── */

/** A made-up client, counted with the settled rules only. */
const ledger: [string, string][] = [
  ['First visit', '80'],
  ['Second visit, booked the same day', '+40'],
  ['A friend’s first visit', '+50'],
  ['Third visit, lashes for the first time', '+85'],
  ['Fourth and fifth visits', '+70'],
];
const reached = 325;

const journey = (withLevels: boolean): Step[] => {
  const later: Step[] = withLevels
    ? [
        {
          title: 'Move up',
          line: 'You’ve moved up to Color, and your new extras start today.',
          mark: 'Idea only: the desk would do this by hand',
          screen: (
            <Screen tone="aqua" middle>
              <NailMark base="#e9f9f8" shade="#ffffff" className={s.object} />
              <h3>{levels.movedUp.title}</h3>
              <p>{levels.movedUp.line}</p>
              <p>
                <strong>170 points earned this year</strong>
              </p>
            </Screen>
          ),
        },
      ]
    : [];
  const steps: Step[] = [
    {
      title: 'Spot it',
      line: 'You see our sign at the salon, or a post.',
      screen: (
        <Screen tone="deep">
          <NewPicture art="storyTeal" className={s.fill} />
          <p className={s.over}>
            300 points
            <br />= $30 off
          </p>
        </Screen>
      ),
    },
    {
      title: 'Read it',
      line: 'One short page shows you how points work.',
      screen: (
        <Phone
          id={`dec-31-rewards-ideas--version-${withLevels ? 2 : 1}`}
          title={`The rewards page, ${withLevels ? 'with levels' : 'one program'}`}
          find="[data-hero]"
          width={W}
          height={H}
        />
      ),
    },
    {
      title: 'Book',
      line: 'You book online, with the same email each time.',
      mark: 'Example: the real screens look different',
      screen: (
        <Screen>
          <p className={s.site}>Online booking</p>
          <h3>Your visit</h3>
          <div className={s.field}>
            Salon <span>Lynnfield</span>
          </div>
          <div className={s.field}>
            Service <span>Gel Manicure</span>
          </div>
          <div className={s.field}>
            Email <span>you@example.com</span>
            <small>Use the one the salon has for you.</small>
          </div>
          <Button book>Book</Button>
        </Screen>
      ),
    },
    {
      title: 'Visit',
      line: 'You spend $30 or more on services and earn 30 points.',
      mark: 'To confirm: exactly $30',
      screen: (
        <Screen>
          <img src={painted('scenes/front-desk').src} alt="" className={s.scene} />
          <h3>Your first visit</h3>
          <Rows
            total
            items={[
              ['Gel Manicure', '30'],
              ['Completing your first visit', '50'],
              ['Your points', '80'],
            ]}
          />
          <Nails points={80} row />
        </Screen>
      ),
    },
    {
      n: '5a',
      title: 'Check',
      line: 'You ask at the front desk, or log in with the email we have for you.',
      mark: 'Today. Draft: screen not checked yet',
      screen: (
        <Screen>
          <p className={s.site}>Online booking</p>
          <h3>Logged in</h3>
          <div className={s.tile}>
            Points
            <p className={s.bigPts}>80</p>
          </div>
          <Rows
            items={[
              ['Upcoming visits', '1'],
              ['Past visits', '1'],
            ]}
          />
          <p>A number only, with no dollar value.</p>
        </Screen>
      ),
    },
    {
      n: '5b',
      title: 'Check',
      line: 'Or you open your own page on our website.',
      mark: 'Later. Idea: My Meraki',
      screen: (
        <Screen tone="mint">
          <p className={s.site}>My Meraki</p>
          <h3>Your points</h3>
          <Points points={80} />
          <p>220 to go until $30 off</p>
          {withLevels && (
            <div className={s.tile} style={{ background: '#fbd3cd' }}>
              <strong>Base Coat</strong> 70 more points this year moves you up to Color.
            </div>
          )}
          <Button book>Book now</Button>
        </Screen>
      ),
    },
    {
      n: '6',
      title: 'Book again',
      line: 'You book your next visit the same day, for a few more points after it.',
      screen: (
        <Screen tone="blush">
          <EarnPicture art="10-rebook-first" />
          <h3>Your next visit</h3>
          <Visit service="Gel Manicure" when="Tuesday, January 26, 2:00 PM" />
          <p>
            <strong>10 more points</strong> after this visit, because it was booked the same day as the first.
          </p>
        </Screen>
      ),
    },
    ...later.map((step) => ({ ...step, n: '7' })),
    {
      n: withLevels ? '8' : '7',
      title: 'Reach 300',
      line: 'Your points add up to $30 off.',
      mark: withLevels ? '300 in a year is also the top level, Top Coat' : undefined,
      screen: (
        <Screen tone="deep">
          <h3>You did it</h3>
          <Points points={reached} deep />
          <Rows items={ledger} />
        </Screen>
      ),
    },
    {
      n: withLevels ? '9' : '8',
      title: 'Save',
      line: 'You tell the front desk, and they take $30 off your services.',
      screen: (
        <Screen>
          <img src={painted('scenes/reveal').src} alt="" className={s.scene} />
          <h3>$30 off today</h3>
          <Rows
            total
            items={[
              ['Gel Pedicure', '$65'],
              [program.name, '−$30'],
              ['You pay, before tip', '$35'],
            ]}
          />
          <p>The desk uses 300 points. It doesn’t happen by itself.</p>
        </Screen>
      ),
    },
    {
      n: withLevels ? '10' : '9',
      title: 'Start again',
      line: 'Your next 300 begins.',
      screen: (
        <Screen tone="mint" middle>
          <h3>Your points</h3>
          <Points points={reached - program.goal} />
          <p>The points past 300 stay with you.</p>
          {withLevels && (
            <p>
              <strong>You keep your level.</strong> It counts the points you earn, not the points you have left.
            </p>
          )}
        </Screen>
      ),
    },
  ];
  return steps;
};

export const Journey = ({ withLevels = false }: { withLevels?: boolean }) => (
  <Board
    title={withLevels ? 'A client’s journey, with levels' : 'A client’s journey, one program'}
    lead={
      withLevels
        ? 'The same journey as one program, plus moving up a level. Level names and numbers are examples.'
        : 'From seeing a sign to $30 off, and starting again. One made-up client, with sample numbers.'
    }
    legend={false}
  >
    <Steps items={journey(withLevels)} />
  </Board>
);

/* ── Side by side ──────────────────────────────────────── */

const story = (name: string) => `./?path=/story/dec-31-rewards-ideas--${name}`;
const three: { name: string; mark: string; go?: boolean; rows: [string, string][]; links: [string, string][] }[] = [
  {
    name: 'One program',
    mark: 'Recommended for January',
    go: true,
    rows: [
      ['What the client gets', 'Points for services, bonus points, and $30 off at 300 points.'],
      ['What the desk does', 'Adds the friend’s name for referrals, tells people their points, and takes the $30 off.'],
      ['What is ready today', 'Points are set up and start January 1. The page is drafted.'],
      ['What the owner decides', 'If exactly $30 counts, points for gift cards, when points expire, and old stamp cards.'],
    ],
    links: [
      ['See the page', 'version-1'],
      ['See the journey', 'journey-one-program'],
    ],
  },
  {
    name: 'Free levels',
    mark: 'Example',
    rows: [
      ['What the client gets', 'Everything in one program, plus small extras at each level.'],
      ['What the desk does', 'The same, plus checking each client’s points for the year and changing levels by hand.'],
      ['What is ready today', 'Only the points. The booking system can treat groups of clients differently, but it does not move anyone up.'],
      ['What the owner decides', 'Level names, numbers, extras, and how long a level lasts.'],
    ],
    links: [
      ['See the page', 'version-2'],
      ['See the journey', 'journey-with-levels'],
    ],
  },
  {
    name: 'Paid membership',
    mark: 'For later',
    rows: [
      ['What the client gets', 'Services each month for one price.'],
      ['What the desk does', 'Signs people up, tracks what they have used, and handles pausing and canceling.'],
      ['What is ready today', 'Nothing. Membership is paused.'],
      ['What the owner decides', 'Prices, what each card includes, and the rules. A lawyer reads the terms first.'],
    ],
    links: [['See the page', 'version-3']],
  },
];

export const CompareThree = () => (
  <Board title="Compare the three" lead="Start with one program: it is the only one that is set up. Levels can be added on top later without starting over." legend={false}>
    <ul className={s.three}>
      {three.map((version) => (
        <li key={version.name} data-first={version.go}>
          <span className={s.mockTag} data-tone={version.go && 'go'}>
            {version.mark}
          </span>
          <h2>{version.name}</h2>
          <dl>
            {version.rows.map(([what, text]) => (
              <div key={what}>
                <dt>{what}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p className={s.links}>
            {version.links.map(([label, name]) => (
              <a key={name} href={story(name)} target="_top">
                {label}
              </a>
            ))}
          </p>
        </li>
      ))}
    </ul>
  </Board>
);
