import { useEffect, useId, useRef, useState } from 'react';
import {
  addDays,
  channelFilters,
  channelNames,
  dayNotes,
  format,
  longDate,
  posts,
  promotions,
  promotionStatus,
  salonFilters,
  weeks,
  yelpTasks,
  yelpText,
  type Post,
  type Promotion,
  type YelpTask,
} from './calendar';
import { questionFor, storyOn, type Question } from './questions';
import { AnswerPage, ChannelTag, Photo, Placeholder, Shell, StatusTag, Wording, cx, salonOf } from './Shell';
import s from './calendar.module.css';

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** A month in weeks that start on Monday, because the plan runs Monday to Sunday. Days outside the month are left blank. */
const monthWeeks = (month: string) => {
  const first = `${month}-01`;
  const offset = (new Date(`${first}T00:00:00Z`).getUTCDay() + 6) % 7;
  const rows: { start: string; days: (string | null)[] }[] = [];
  for (let start = addDays(first, -offset); start.slice(0, 7) <= month; start = addDays(start, 7)) {
    rows.push({ start, days: weekdays.map((_, i) => addDays(start, i)).map((d) => (d.startsWith(month) ? d : null)) });
  }
  return rows;
};

/** `day` opens that day's posts, for a link from the January checklist. */
export function Month({ month, name, day }: { month: string; name: 'January' | 'February'; day?: string }) {
  const [channel, setChannel] = useState<(typeof channelFilters)[number]['key']>('all');
  const [salon, setSalon] = useState<(typeof salonFilters)[number]['key']>('all');
  const [open, setOpen] = useState<string | null>(day && [...posts, ...promotions, ...yelpTasks].some((p) => p.date === day && p.date.startsWith(month)) ? day : null);
  const channels: string[] = channelFilters.find((f) => f.key === channel)!.channels;
  const shown = posts.filter((p) => p.date.startsWith(month) && channels.includes(p.channel) && (salon === 'all' || p.salon === 'both' || p.salon === salon));
  const on = (date: string) => shown.filter((p) => p.date === date);
  // The Apple Maps showcases have their own count, so the number of posts matches the overview.
  const counted = shown.filter((p) => p.channel !== 'apple').length;
  const promos = promotions.filter((p) => p.date.startsWith(month) && (channel === 'all' || channel === 'promotions' || p.channels.some((c) => c === channel)));
  const promosOn = (date: string) => promos.filter((p) => p.date === date && !p.until);
  const yelp = yelpTasks.filter((t) => t.date.startsWith(month) && (channel === 'all' || channel === 'yelp'));
  const yelpOn = (date: string) => yelp.filter((t) => t.date === date);
  const busyDays = [...new Set([...shown, ...yelp, ...promos.filter((p) => !p.until)].map((p) => p.date))].sort();

  return (
    <Shell page={name} title={`${name} 2027`} lead="Tap a day to see its posts: the wording, the photo and where it stands.">
      <div className={s.filters}>
        <div role="group" aria-label="Channel">
          {channelFilters.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={channel === f.key}
              data-channel={f.key === 'promotions' || f.key === 'yelp' ? f.key : f.key === 'all' ? undefined : f.channels[0]}
              onClick={() => setChannel(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Salon">
          {salonFilters.map((f) => (
            <button key={f.key} type="button" aria-pressed={salon === f.key} onClick={() => setSalon(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
        <p role="status">
          {channel === 'promotions'
            ? `${promos.length} placeholders. They aren’t counted as posts.`
            : channel === 'yelp'
              ? `${yelp.length} upkeep tasks, no posts.`
              : channel === 'apple'
                ? `${shown.length} ${shown.length === 1 ? 'showcase' : 'showcases'}. Each one starts on the day shown.`
                : `${counted} ${counted === 1 ? 'post' : 'posts'}. Each Instagram post is used on Facebook too.${channel === 'all' ? ' Apple Maps, Yelp and promotions aren’t counted.' : promos.length ? ' Promotions aren’t counted.' : ''}`}
        </p>
      </div>

      <div className={s.month}>
        <div className={s.weekdays} aria-hidden="true">
          {weekdays.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        {monthWeeks(month).map(({ start, days }) => {
          const week = weeks.find((w) => w.start === start);
          const inMonth = days.filter((d) => d !== null);
          const question = questionFor(start);
          return (
            <section key={start} className={s.week} aria-label={`${longDate(inMonth[0])} to ${longDate(inMonth.at(-1)!)}`}>
              <h2 className={s.weekHead}>
                <strong>{week ? week.theme : 'No posts planned'}</strong>
                <span>
                  {format(inMonth[0], { month: 'short', day: 'numeric' })} to {format(inMonth.at(-1)!, { day: 'numeric' })}
                  {week && ` · ${week.season}`}
                </span>
              </h2>
              {question && shown.includes(question.post) && <QuestionOfTheWeek question={question} open={() => setOpen(question.post.date)} />}
              {promos
                .filter((p) => p.until && p.date <= inMonth.at(-1)! && p.until >= inMonth[0])
                .map((p) => (
                  <p key={p.name} className={s.running}>
                    <strong>{p.name}</strong> {format(p.date, { month: 'short', day: 'numeric' })} to {format(p.until!, { day: 'numeric' })} · {promotionStatus(p)}
                  </p>
                ))}
              <ol className={s.days}>
                {days.map((date, i) => {
                  if (!date) return <li key={i} className={s.blank} aria-hidden="true" />;
                  const list = on(date);
                  const promoList = promosOn(date);
                  const yelpList = yelpOn(date);
                  const note = dayNotes[date];
                  const top = (
                    <span className={s.date}>
                      <span className={s.dow}>{format(date, { weekday: 'short' })}</span> <b>{format(date, { day: 'numeric' })}</b>
                    </span>
                  );
                  const noteTag = note && <span className={cx(s.dayNote, note.due && s.due)}>{note.label}</span>;
                  if (!list.length && !promoList.length && !yelpList.length)
                    return (
                      <li key={date} className={cx(s.day, !note && s.quiet)}>
                        {top}
                        <span className={s.items}>{noteTag}</span>
                      </li>
                    );
                  return (
                    <li key={date} className={s.day}>
                      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(date)}>
                        {top}
                        <span className={s.items}>
                          {noteTag}
                          {list.map((p) => (
                            <span key={p.channel + p.salon + p.topic} className={s.chip} data-channel={p.channel}>
                              <span className={s.chipChannel}>
                                {channelNames[p.channel]}
                                {p.salon !== 'both' && `, ${salonOf(p)}`}
                              </span>{' '}
                              <span>{p.topic}</span>
                              {p.when && <span className={s.any}>{p.when}</span>}
                            </span>
                          ))}
                          {yelpList.map((t) => (
                            <span key={t.text} className={s.chore} data-channel="yelp">
                              <span className={s.chipChannel}>Yelp task</span> <span>{t.text}</span>
                            </span>
                          ))}
                          {promoList.map((p) => (
                            <span key={p.name} className={s.promo}>
                              <span>{p.name}</span>
                              <span className={s.promoStatus}>{promotionStatus(p)}</span>
                            </span>
                          ))}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
      {open && <DayDialog date={open} list={on(open)} promos={promosOn(open)} yelp={yelpOn(open)} days={busyDays} go={setOpen} close={() => setOpen(null)} />}
    </Shell>
  );
}

function QuestionOfTheWeek({ question, open }: { question: Question; open: () => void }) {
  return (
    <div className={s.question}>
      <h3>
        Question of the week {question.placeholder && <Placeholder />}
        <strong>{question.question}</strong>
      </h3>
      <dl>
        <div>
          <dt>The post that answers it</dt>
          <dd>
            <button type="button" aria-haspopup="dialog" onClick={open}>
              {question.post.topic}
            </button>
            , {longDate(question.post.date).replace(/ (\d+)$/, '\u00a0$1')}
          </dd>
        </div>
        <div>
          <dt>The full answer</dt>
          <dd>
            <AnswerPage question={question} />
          </dd>
        </div>
      </dl>
    </div>
  );
}

function DayDialog({
  date,
  list,
  promos,
  yelp,
  days,
  go,
  close,
}: {
  date: string;
  list: Post[];
  promos: Promotion[];
  yelp: YelpTask[];
  days: string[];
  go: (date: string) => void;
  close: () => void;
}) {
  const box = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = box.current!;
    if (!dialog.open) dialog.showModal();
    // The page behind stays where it is while a day is open.
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = before;
    };
  }, []);
  useEffect(() => {
    // Braces matter: in newer browsers scrollTo returns a promise, which React would take for a clean-up function.
    body.current?.scrollTo(0, 0);
  }, [date]);
  const at = days.indexOf(date);
  const question = storyOn(date);
  return (
    <dialog ref={box} className={s.dialog} aria-labelledby={id} onClose={close} onClick={(e) => e.target === box.current && box.current.close()}>
      <div className={s.sheet}>
        <header>
          <h2 id={id}>{longDate(date)}</h2>
          <button type="button" onClick={() => box.current?.close()}>
            Close
          </button>
        </header>
        <div className={s.sheetBody} ref={body} tabIndex={0} role="group" aria-label="What’s planned">
          {list.map((p) => (
            <PostCard key={p.channel + p.salon + p.topic} post={p} />
          ))}
          {question && (
            <article className={s.storyCard}>
              <h3>Story: question of the week {question.placeholder && <Placeholder />}</h3>
              <p className={s.storyQuestion}>{question.question}</p>
              <p className={s.meta}>
                Instagram and Facebook Stories · Links to <AnswerPage question={question} />
              </p>
            </article>
          )}
          {yelp.map((t) => (
            <article key={t.text} className={s.choreCard}>
              <h3>{yelpText(t)}</h3>
              <p className={s.meta}>Both salons · Upkeep task, not a post</p>
              {t.then && <p>{t.then}</p>}
              {t.okFirst && <p>The photos need the owner’s OK first.</p>}
            </article>
          ))}
          {promos.map((p) => (
            <article key={p.name} className={s.promoCard}>
              <h3>{p.name}</h3>
              {!p.inSalons && <p className={s.meta}>{p.where}</p>}
              <p className={s.promoStatus}>{promotionStatus(p)}</p>
              <p>{p.inSalons ? 'This happens at both front desks. It isn’t a post.' : 'A placeholder. The details come after the owner’s OK, and it replaces nothing for now.'}</p>
            </article>
          ))}
        </div>
        <footer>
          <button type="button" disabled={at <= 0} onClick={() => go(days[at - 1])}>
            Previous
          </button>
          <button type="button" disabled={at >= days.length - 1} onClick={() => go(days[at + 1])}>
            Next
          </button>
        </footer>
      </div>
    </dialog>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className={s.post}>
      <p className={s.tags}>
        <ChannelTag channel={post.channel} />
        <StatusTag status={post.status} />
      </p>
      <h3>{post.topic}</h3>
      <p className={s.meta}>
        {salonOf(post)} · {post.format}
        {post.when && ` · ${post.when}`}
        {post.button && ` · ${post.button} button`}
      </p>
      {post.text && <p className={s.draft}>Draft wording, not approved</p>}
      <Wording post={post} />
      {post.link && (
        <p className={s.link}>
          <span>Where the {post.button} button goes</span> {post.link}
        </p>
      )}
      {post.checks && (
        <ul className={s.checks}>
          {post.checks.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      )}
      <Photo post={post} ratio="16 / 9" />
      {post.alt && <p className={s.caption}>Photo description: {post.alt}</p>}
      {post.image && (
        <p className={s.caption}>
          {post.photo}
          {post.better && ` Better, if there’s time: ${post.better[0].toLowerCase()}${post.better.slice(1)}`}
        </p>
      )}
    </article>
  );
}
