import {
  approvals,
  channelNames,
  channelPlan,
  format,
  addDays,
  photosBy,
  posts,
  promotions,
  promotionStatus,
  recommendations,
  replies,
  salonNames,
  statuses,
  weekOf,
  weeklyPhotos,
  weeks,
  yelpTasks,
  type Post,
  type Salon,
  type Verdict,
} from './calendar';
import { questions } from './questions';
import { AnswerPage, ChannelTag, Photo, Section, Shell, Wording, count, cx, pageLink, salonOf } from './Shell';
import s from './calendar.module.css';

const short = (date: string) => format(date, { month: 'short', day: 'numeric' });
const topicOn = (start: string, salon: Salon) => weekOf(start).find((p) => p.channel === 'google' && p.salon === salon)?.topic;

export function Overview() {
  return (
    <Shell
      page="Overview"
      title="Content calendar, January and February 2027"
      lead="What Meraki could post each week, and where. It’s a plan: nothing is posted until the owner OKs the wording and Justin says yes."
    >
      <Section title="How much, over eight weeks">
        <ul className={s.totals}>
          <li>
            <ChannelTag channel="google" /> <strong>{count('google')} posts</strong> <span>One a week for each salon</span>
          </li>
          <li>
            <ChannelTag channel="social" /> <strong>{count('social')} posts</strong> <span>Three a week, the same on both</span>
          </li>
          <li>
            <ChannelTag channel="nextdoor" /> <strong>{count('nextdoor')} notes</strong> <span>Two a month</span>
          </li>
          <li>
            <ChannelTag channel="journal" /> <strong>{count('journal')} articles</strong> <span>One a month</span>
          </li>
          <li>
            <ChannelTag channel="apple" /> <strong>{count('apple')} showcases</strong> <span>Three for each salon</span>
          </li>
          <li>
            <span className={s.tag} data-channel="yelp">
              Yelp
            </span>{' '}
            <strong>{yelpTasks.length} upkeep days</strong> <span>No posts</span>
          </li>
          <li>
            <span className={s.tag} data-channel="google">
              Google review replies
            </span>{' '}
            <strong>{replies.perDay} a day</strong>{' '}
            <span>
              Every day, {short(replies.from)} to {short(replies.until)}. No posts
            </span>
          </li>
        </ul>
      </Section>

      <Section title="A theme for each week" note="Every channel follows the week’s theme, with wording of its own.">
        <ol className={s.themes}>
          {weeks.map((w) => (
            <li key={w.start}>
              <a href={pageLink(w.start < '2027-02' ? 'January' : 'February')} target="_top">
                <span className={s.themeDate}>
                  {short(w.start)} to {w.start.slice(0, 7) === addDays(w.start, 6).slice(0, 7) ? format(addDays(w.start, 6), { day: 'numeric' }) : short(addDays(w.start, 6))}
                </span>
                <strong>{w.theme}</strong>
                <span className={s.season}>{w.season}</span>
              </a>
              <dl>
                <div>
                  <dt>Google, Newburyport</dt>
                  <dd>{topicOn(w.start, 'newburyport')}</dd>
                </div>
                <div>
                  <dt>Google, Lynnfield</dt>
                  <dd>{topicOn(w.start, 'lynnfield')}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        title="January’s top questions"
        note="What people ask in search. Each one is answered in a Story or a post, and the page has the full answer. The new Stories aren’t counted as posts. All of the wording is a draft until the owner OKs it."
      >
        {/* On a phone each row stacks, so the roles keep it a table for screen readers. */}
        <table className={s.questions} role="table">
          <thead role="rowgroup">
            <tr role="row">
              {['Week', 'Question', 'Where we answer it', 'Page'].map((name) => (
                <th key={name} role="columnheader" scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {questions.map((q) => (
              <tr key={q.question} role="row">
                <td role="cell">
                  {short(q.week)} to {format(addDays(q.week, 6), { day: 'numeric' })}
                  {q.extra && ', extra'}
                </td>
                <th role="rowheader" scope="row">
                  {q.question}
                </th>
                <td role="cell">{q.story ? `New Story, ${short(q.story)}` : q.posts.map((p) => `${channelNames[p.channel]}, ${short(p.date)}`).join('; ')}</td>
                <td role="cell">
                  <AnswerPage question={q} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="Where the promotions fall" note="Placeholders beside the planned posts. They aren’t counted above, and the details come after the owner’s OK.">
        <dl className={s.rows}>
          {promotions.map((p) => (
            <div key={p.name}>
              <dt>
                {short(p.date)}
                {p.until && ` to ${format(p.until, { day: 'numeric' })}`}
              </dt>
              <dd>
                {p.name.replace(/\.$/, '')}. <span className={s.note}>{p.inSalons ? 'In the salons only, not a post.' : `${p.where}. ${promotionStatus(p)}.`}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Dates to approve by">
        <dl className={s.rows}>
          {approvals.map(([when, what]) => (
            <div key={when}>
              <dt>{when}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        title="Where each post stands"
        note={`${counted.filter((p) => p.text).length} of the ${counted.length} have draft wording, checked for search. None is approved, and nothing is posted. The ${count('apple')} Apple Maps showcases have draft wording too, and aren’t counted here.`}
      >
        <dl className={s.rows}>
          {statuses.map((x) => (
            <div key={x.key}>
              <dt>
                {x.name} <span className={s.n}>{counted.filter((p) => p.status === x.key).length}</span>
              </dt>
              <dd>{x.means}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </Shell>
  );
}

/** The Apple Maps showcases have their own count. */
const counted = posts.filter((p) => p.channel !== 'apple');

const groups: [string, Verdict][] = [
  ['Yes', 'Yes'],
  ['Yes, light', 'Light'],
  ['Upkeep only', 'Upkeep only'],
  ['Not yet', 'Not yet'],
];

export function Channels() {
  return (
    <Shell page="Channels" title="Where to post" lead="Start with the two Google profiles, then Instagram. Facebook comes free with it.">
      {groups.map(([title, verdict]) => (
        <Section key={verdict} title={title}>
          <ul className={s.channels}>
            {channelPlan
              .filter((c) => c.verdict === verdict)
              .map((c) => (
                <li key={c.name}>
                  <h3>{c.name}</h3>
                  <p className={cx(s.verdict, verdict === 'Not yet' && s.no)}>{c.first ? 'Yes, start here' : c.verdict === 'Light' ? 'Yes, light' : c.verdict}</p>
                  <dl>
                    <div>
                      <dt>How often</dt>
                      <dd>{c.often}</dd>
                    </div>
                    <div>
                      <dt>What for</dt>
                      <dd>{c.job}</dd>
                    </div>
                    <div>
                      <dt>Why</dt>
                      <dd>{c.why}</dd>
                    </div>
                  </dl>
                </li>
              ))}
          </ul>
        </Section>
      ))}
    </Shell>
  );
}

const photoList = (start: string, at: Salon) => [
  ...new Set(
    weekOf(start).flatMap((p) => {
      const needed = p.image ? p.better : p.photo;
      return needed && p.photoAt === at && p.channel !== 'journal' ? [needed] : [];
    }),
  ),
];

export function Recommendations() {
  return (
    <Shell page="Recommendations" title="Recommendations" lead="Seven habits that keep this manageable, and the photos each week needs.">
      <ol className={s.recs}>
        {recommendations.map(([title, body]) => (
          <li key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      <Section title="Photos to take" note="Real Meraki work and real salon photos only, with the client’s OK. Take them before the week starts.">
        <div className={s.always}>
          <h3>Every week, at each salon</h3>
          <ul>
            {weeklyPhotos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        {weeks.map((w) => (
          <section key={w.start} className={s.photoWeek}>
            <h3>
              {w.theme} <span>By {format(photosBy(w.start), { weekday: 'long', month: 'long', day: 'numeric' })}</span>
            </h3>
            <div>
              {(['lynnfield', 'newburyport', 'both'] as const).map((at) => {
                const list = photoList(w.start, at);
                return (
                  list.length > 0 && (
                    <div key={at}>
                      <h4>{at === 'both' ? 'At either salon' : salonNames[at]}</h4>
                      <ul>
                        {list.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  )
                );
              })}
            </div>
          </section>
        ))}
      </Section>
    </Shell>
  );
}

const find = (date: string, channel: Post['channel']) => posts.find((p) => p.date === date && p.channel === channel)!;

const GooglePost = ({ post }: { post: Post }) => (
  <Preview title={`Google, ${salonOf(post)}`} when={post.date}>
    <div className={s.mock}>
      <p className={s.who}>
        <span className={s.avatar} aria-hidden="true">
          M
        </span>
        <span>
          <strong>Meraki Spa</strong>
          <small>{salonOf(post)}, MA</small>
        </span>
      </p>
      <Photo post={post} />
      <Wording post={post} />
      <span className={s.gButton}>{post.button}</span>
    </div>
  </Preview>
);

const Preview = ({ title, when, note, children }: { title: string; when: string; note?: string; children: React.ReactNode }) => (
  <figure className={s.preview}>
    <figcaption>
      <strong>{title}</strong>
      <span>
        <b className={s.draft}>Draft</b> {note ?? format(when, { weekday: 'long', month: 'long', day: 'numeric' })}
      </span>
    </figcaption>
    {children}
  </figure>
);

export function Previews() {
  const area = posts.find((p) => p.date === '2027-01-09')!;
  const reel = find('2027-01-05', 'social');
  const note = find('2027-01-06', 'nextdoor');
  return (
    <Shell
      page="Post previews"
      title="How one week looks"
      lead="The week of January 4, theme: pedicures. These are sketches of draft wording, so the real apps will look a little different."
    >
      <div className={s.previews}>
        <GooglePost post={find('2027-01-04', 'google')} />
        <GooglePost post={find('2027-01-05', 'google')} />
        <Preview title="Instagram reel" when={reel.date}>
          <div className={s.mock}>
            <p className={s.who}>
              <span className={s.avatar} aria-hidden="true">
                M
              </span>
              <strong>Meraki Spa</strong>
            </p>
            <Photo post={reel} ratio="4 / 5" />
            <Wording post={reel} />
          </div>
        </Preview>
        <Preview title="Instagram photo" when={area.date}>
          <div className={s.mock}>
            <p className={s.who}>
              <span className={s.avatar} aria-hidden="true">
                M
              </span>
              <strong>Meraki Spa</strong>
            </p>
            <Photo post={area} ratio="4 / 5" />
            <Wording post={area} />
          </div>
        </Preview>
        <Preview title="Facebook" when={area.date} note="Saturday, January 9. The Instagram post again.">
          <div className={s.mock}>
            <p className={s.who}>
              <span className={s.avatar} aria-hidden="true">
                M
              </span>
              <strong>Meraki Spa</strong>
            </p>
            <Wording post={area} />
            <Photo post={area} ratio="1.91 / 1" />
          </div>
        </Preview>
        <Preview title="Nextdoor, Newburyport" when={note.date} note="Any day this week">
          <div className={s.mock}>
            <p className={s.who}>
              <span className={s.avatar} aria-hidden="true">
                M
              </span>
              <span>
                <strong>Meraki Spa</strong>
                <small>{note.topic}</small>
              </span>
            </p>
            <Wording post={note} />
            <Photo post={note} />
          </div>
        </Preview>
      </div>
    </Shell>
  );
}
