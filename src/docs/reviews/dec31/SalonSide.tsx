/** An idea: what the salon sees. Made-up first names and round sample numbers. No dollar totals. */
import type { ReactNode } from 'react';
import { BrandLogo } from '../../../marketing/components/brand';
import { EarnPicture } from './EarnTabs';
import type { EarnArt } from './ideas';
import { Button, Notes, type Note } from './Journey';
import { Board, Fit, Frame, Nails, Section } from './kit';
import { program } from './rewards';
import s from './ideas.module.css';
import a from './account.module.css';

interface Client {
  name: string;
  phone: string;
  points: number;
  last: string;
  next: string;
}
const sam: Client = { name: 'Sam', phone: '0142', points: 340, last: 'Gel Manicure, December 7, Lynnfield', next: 'Nothing booked yet' };
const sasha: Client = { name: 'Sasha', phone: '0187', points: 285, last: 'Signature Pedicure, December 4, Newburyport', next: 'Tuesday, December 28, 11:00 AM' };
const found = [sam, sasha, { ...sam, name: 'Sage', phone: '0115', points: 90 }];
const open: [EarnArt, string, number][] = [
  ['50-try-new', 'Lashes or a facial, first time', 50],
  ['50-refer', 'Refer a friend', 50],
  ['5-rebook-next', 'Book the next visit today', 5],
];

const pages = ['Front desk', 'Overview', 'Rules'];
const Tool = ({ on, children }: { on: string; children: ReactNode }) => (
  <div className={`${s.screen} ${a.tool}`}>
    <header>
      <BrandLogo />
      <p className={a.tabs}>
        {pages.map((name) => (
          <span key={name} data-on={name === on || undefined}>
            {name}
          </span>
        ))}
      </p>
    </header>
    {children}
  </div>
);
const Search = () => (
  <div className={s.field}>
    Find a client <span>Sa</span>
    <small>Name, email or phone</small>
  </div>
);

const ClientPanel = ({ client }: { client: Client }) => {
  const left = program.goal - client.points;
  return (
    <section className={a.client}>
      <h3>{client.name}</h3>
      <div className={a.balance}>
        <p className={a.cardPoints}>
          <b>{client.points}</b> points
        </p>
        <Nails points={client.points} row />
      </div>
      <div className={a.ready} data-ready={left <= 0 || undefined}>
        <strong>{left > 0 ? `${left} points to go` : 'Ready for $30 off'}</strong>
        {left <= 0 && (
          <>
            <p>“You have $30 off ready. Would you like to use it today?”</p>
            <ul className={a.checks}>
              <li>Services only</li>
              <li>No other offer</li>
              <li>300 points for $30 off</li>
            </ul>
          </>
        )}
        <Button>Open Meevo</Button>
        <span>Points change in Meevo, not here.</span>
      </div>
      <dl className={a.facts}>
        <div>
          <dt>Last visit</dt>
          <dd>{client.last}</dd>
        </div>
        <div>
          <dt>Next visit</dt>
          <dd>{client.next}</dd>
        </div>
      </dl>
      <div>
        <h4>Ways still open</h4>
        <ul className={a.openWays}>
          {open.map(([art, line, points]) => (
            <li key={art}>
              <EarnPicture art={art} />
              <span>{line}</span>
              <b>{points}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

/**
 * Each measure has its own scale: the bars compare the two salons, not one measure with another.
 * A client has one balance for both salons, so the last two are one number.
 */
const salons = ['Lynnfield', 'Newburyport'];
const measures: { name: string; note: string; values: [number, number] | number }[] = [
  { name: 'Clients earning', note: 'Had points added in this period', values: [80, 120] },
  { name: 'Points given', note: 'All points added', values: [4000, 6000] },
  { name: 'Rewards used', note: 'Times $30 off was used', values: [5, 10] },
  { name: 'Close to 300', note: 'Clients with 240 to 299 points', values: 35 },
  { name: 'Ready for $30 off', note: 'Clients with 300 points or more', values: 25 },
];

/** The flyer line, and what to know before relying on it. */
const rules: [number, string, string?][] = [
  [30, 'Spend $30 or more per transaction', 'Services only. To confirm: if exactly $30 counts'],
  [50, 'Complete your first visit'],
  [50, 'Refer a new client'],
  [50, 'Visit during your birthday month', 'On hold. To confirm: if a visit is needed'],
  [50, 'Try lashes, massage or a facial for the first time', 'Massage can’t be booked yet. Facials in Lynnfield only. To confirm: if the points come once, or once for each'],
  [10, 'Rebook after your first visit', 'Same day only. Points arrive after the visit'],
  [5, 'Rebook your next appointment', 'Same day only. Points arrive after the visit'],
  [5, 'Purchase a gift card', 'Not set up yet'],
  [300, '$30 off', 'To confirm: what it can be used on'],
];

const Piece = ({ name, note, notes, children }: { name: string; note: string; notes: Note[]; children: ReactNode }) => (
  <div className={a.piece}>
    <Frame mark="Sample" name={name} note={note}>
      {children}
    </Frame>
    <Notes items={notes} />
  </div>
);

export const SalonSide = () => (
  <Board
    title="Salon side"
    lead="An idea: one place for the desk and the owner to see points. It only shows them. Points are added, used and corrected in Meevo. Made-up names, with sample numbers."
    legend={false}
  >
    <Section title="Front desk" note="Find a client, and see at a glance if $30 off is ready.">
      <div className={a.desk}>
        <Piece
          name="On a tablet"
          note="Sam has passed 300."
          notes={[
            ['today', 'Points, visits and taking the $30 off, all in Meevo itself.'],
            ['possible', 'Finding a client and reading their points and visits here.'],
            ['work', 'How many friends a client has sent.'],
          ]}
        >
          <Fit width={1024}>
            <Tool on="Front desk">
              <div className={a.split}>
                <div className={a.find}>
                  <Search />
                  <Button>Search</Button>
                  <ul className={a.found}>
                    {found.map((client) => (
                      <li key={client.name} data-on={client === sam || undefined}>
                        <strong>{client.name}</strong>
                        <b>{client.points} points</b>
                        <span>Phone ends in {client.phone}</span>
                        {client.points >= program.goal && <mark>Ready for $30 off</mark>}
                      </li>
                    ))}
                  </ul>
                </div>
                <ClientPanel client={sam} />
              </div>
            </Tool>
          </Fit>
        </Piece>
        <Piece name="On a phone" note="Sasha is almost there." notes={[['possible', 'The same as on a tablet.']]}>
          <div className={s.device}>
            <Fit width={375}>
              <Tool on="Front desk">
                <Search />
                <ClientPanel client={sasha} />
              </Tool>
            </Fit>
          </div>
        </Piece>
      </div>
    </Section>
    <Section title="Owner overview" note="Clients earning, points given and rewards used are counted by salon. The other two are one number for both salons.">
      <Piece name="This month" note="Every number is made up." notes={[['confirm', 'All of these numbers: which ones can be read, and how quickly.']]}>
        <Tool on="Overview">
          <h3>Client Rewards overview</h3>
          <p className={a.filters}>
            <span data-on>This month</span> <span>Last month</span> <span>This year</span>
          </p>
          <ul className={a.measures}>
            {measures.map(({ name, note, values }) => (
              <li key={name}>
                <h4>{name}</h4>
                <p>{note}</p>
                {typeof values === 'number' ? (
                  <p className={a.oneNumber}>
                    <b>{values}</b> Both salons
                  </p>
                ) : (
                  <dl>
                    {values.map((value, i) => (
                      <div key={salons[i]}>
                        <dt>{salons[i]}</dt>
                        <dd>
                          {value.toLocaleString('en-US')}
                          <span aria-hidden="true">
                            <i style={{ width: `${(value / Math.max(...values)) * 100}%` }} />
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </li>
            ))}
          </ul>
        </Tool>
      </Piece>
    </Section>
    <Section title="Rules" note="One list, so everyone gives the same answer.">
      <Piece
        name="Points rules"
        note="The flyer’s lines, and what to know about each."
        notes={[
          ['today', 'The points are set up in Meevo, and changes are made there.'],
          ['confirm', 'The lines that say so in the last column.'],
        ]}
      >
        <Tool on="Rules">
          <h3>Rules</h3>
          <p>Read only. Rules are changed in Meevo.</p>
          <table className={a.rules}>
            <thead>
              <tr>
                <th scope="col">Points</th>
                <th scope="col">Rule</th>
                <th scope="col">Before you rely on it</th>
              </tr>
            </thead>
            <tbody>
              {rules.map(([points, rule, know]) => (
                <tr key={rule}>
                  <td>{points}</td>
                  <th scope="row">{rule}</th>
                  <td>{know}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Tool>
      </Piece>
    </Section>
    <Section title="Before anyone builds this">
      <ul className={s.beforeList}>
        <li>
          <strong>Meevo’s connection.</strong> It needs approval and setup, and nothing has been tried yet.
        </li>
        <li>
          <strong>Who can sign in.</strong> It shows clients’ contact details and visits, so decide what each person can see.
        </li>
        <li>
          <strong>Privacy.</strong> The privacy policy would have to cover it, and these pages stay out of Google.
        </li>
      </ul>
    </Section>
  </Board>
);
