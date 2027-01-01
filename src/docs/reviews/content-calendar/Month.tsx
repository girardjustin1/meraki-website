import { useEffect, useId, useRef, useState } from 'react';
import {
  addDays,
  channelFilters,
  channelNames,
  dayNotes,
  format,
  longDate,
  newReviewRule,
  posts,
  promotions,
  promotionStatus,
  repliesOn,
  replyText,
  salonFilters,
  weeks,
  yelpTasks,
  yelpText,
  type Post,
  type Promotion,
  type YelpTask,
} from './calendar';
import { monthNotes, noteKinds, notesIn, type FeedbackNote } from './feedback';
import { questionFor, sharedOn, storiesOn, storyDays, type Question } from './questions';
import { AnswerPage, ChannelTag, Photo, Shell, StatusTag, Wording, cx, salonOf } from './Shell';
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
  const [withNotes, setWithNotes] = useState(true);
  const allNotes = notesIn(month);
  const planned = [...posts, ...promotions, ...yelpTasks, ...allNotes].map((p) => p.date).concat(storyDays);
  const [open, setOpen] = useState<string | null>(day && day.startsWith(month) && planned.includes(day) ? day : null);
  const channels: string[] = channelFilters.find((f) => f.key === channel)!.channels;
  const shown = posts.filter((p) => p.date.startsWith(month) && channels.includes(p.channel) && (salon === 'all' || p.salon === 'both' || p.salon === salon));
  const on = (date: string) => shown.filter((p) => p.date === date);
  // The Apple Maps showcases have their own count, so the number of posts matches the overview.
  const counted = shown.filter((p) => p.channel !== 'apple').length;
  const promos = promotions.filter((p) => p.date.startsWith(month) && (channel === 'all' || channel === 'promotions' || p.channels.some((c) => c === channel)));
  const promosOn = (date: string) => promos.filter((p) => p.date === date && !p.until);
  const yelp = yelpTasks.filter((t) => t.date.startsWith(month) && (channel === 'all' || channel === 'yelp'));
  const yelpOn = (date: string) => yelp.filter((t) => t.date === date);
  // A Story goes up on Instagram and Facebook, for both salons.
  const withStories = ['all', 'instagram', 'facebook'].includes(channel);
  const storyDaysShown = withStories ? storyDays.filter((d) => d.startsWith(month)) : [];
  const newStoriesOn = (date: string) => (withStories ? storiesOn(date) : []);
  const notes = withNotes
    ? allNotes.filter((n) => (channel === 'all' || channels.includes(n.channel)) && (salon === 'all' || n.salon === 'both' || n.salon === salon))
    : [];
  const notesOn = (date: string) => notes.filter((n) => n.date === date);
  const withReplies = channel === 'all' || channel === 'google';
  const busyDays = [...new Set([...shown, ...yelp, ...notes, ...promos.filter((p) => !p.until)].map((p) => p.date).concat(storyDaysShown))].sort();
  const notCounted = [
    storyDaysShown.length && 'Stories',
    channel === 'all' && 'Apple Maps',
    channel === 'all' && 'Yelp',
    withReplies && 'review replies',
    (channel === 'all' || promos.length) && 'promotions',
  ].filter((x) => typeof x === 'string');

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
        {allNotes.length > 0 && (
          <div>
            <button type="button" className={s.noteToggle} aria-pressed={withNotes} onClick={() => setWithNotes(!withNotes)}>
              Yellow notes ({allNotes.length})
            </button>
          </div>
        )}
        <p role="status">
          {channel === 'promotions'
            ? `${promos.length} placeholders. They aren’t counted as posts.`
            : channel === 'yelp'
              ? `${yelp.length} upkeep tasks, no posts.`
              : channel === 'apple'
                ? `${shown.length} ${shown.length === 1 ? 'showcase' : 'showcases'}. Each one starts on the day shown.`
                : `${counted} ${counted === 1 ? 'post' : 'posts'}. Each Instagram post is used on Facebook too.${notCounted.length ? ` ${sentence(notCounted)} aren’t counted.` : ''}`}
        </p>
      </div>

      {withNotes && allNotes.length > 0 && <NotesKey month={name} notes={allNotes} />}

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
              {question && ((question.story && withStories) || question.posts.some((p) => shown.includes(p))) && (
                <QuestionOfTheWeek question={question} shown={shown} open={setOpen} />
              )}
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
                  const stories = newStoriesOn(date);
                  const note = dayNotes[date];
                  const yellow = notesOn(date);
                  const reply = withReplies && repliesOn(date) && <span className={s.daily}>{replyText}</span>;
                  const top = (
                    <span className={s.date}>
                      <span className={s.dow}>{format(date, { weekday: 'short' })}</span> <b>{format(date, { day: 'numeric' })}</b>
                    </span>
                  );
                  const noteTag = note && <span className={cx(s.dayNote, note.due && s.due)}>{note.label}</span>;
                  if (!list.length && !promoList.length && !yelpList.length && !stories.length && !yellow.length)
                    return (
                      <li key={date} className={cx(s.day, !note && !reply && s.quiet)}>
                        {top}
                        <span className={s.items}>
                          {noteTag}
                          {reply}
                        </span>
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
                          {stories.map((q) => (
                            <span key={q.question} className={s.chip} data-channel="social">
                              <span className={s.chipChannel}>Story</span> <span>{q.question}</span>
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
                          {yellow.map((n) => (
                            <span key={n.title} className={s.sticky}>
                              <span className={s.stickyKind}>{noteKinds[n.kind]}</span> <span>{n.title}</span>
                            </span>
                          ))}
                          {reply}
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
      {open && (
        <DayDialog
          date={open}
          list={on(open)}
          stories={newStoriesOn(open)}
          promos={promosOn(open)}
          yelp={yelpOn(open)}
          notes={notesOn(open)}
          replies={withReplies && repliesOn(open)}
          days={busyDays}
          go={setOpen}
          close={() => setOpen(null)}
        />
      )}
    </Shell>
  );
}

/** “Stories, Yelp and promotions”, with a capital first. */
const sentence = (names: string[]) => {
  const text = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
  return text[0].toUpperCase() + text.slice(1);
};

/** The day, with its number kept beside the month. */
const dayText = (date: string) => longDate(date).replace(/ (\d+)$/, '\u00a0$1');

function QuestionOfTheWeek({ question, shown, open }: { question: Question; shown: Post[]; open: (date: string) => void }) {
  const { story } = question;
  return (
    <div className={s.question}>
      <h3>
        Question of the week <StatusTag status={question.status} />
        <strong>{question.question}</strong>
      </h3>
      <dl>
        <div>
          <dt>Where we answer it</dt>
          {story && (
            <dd>
              <button type="button" aria-haspopup="dialog" onClick={() => open(story)}>
                New Story
              </button>
              , {dayText(story)}
            </dd>
          )}
          {question.posts
            .filter((p) => shown.includes(p))
            .map((p) => (
              <dd key={p.date + p.channel}>
                {channelNames[p.channel]}
                {p.salon !== 'both' && `, ${salonOf(p)}`}:{' '}
                <button type="button" aria-haspopup="dialog" onClick={() => open(p.date)}>
                  {p.topic}
                </button>
                , {dayText(p.date)}
              </dd>
            ))}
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
  stories,
  promos,
  yelp,
  notes,
  replies,
  days,
  go,
  close,
}: {
  date: string;
  list: Post[];
  stories: Question[];
  promos: Promotion[];
  yelp: YelpTask[];
  notes: FeedbackNote[];
  replies: boolean;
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
  const shared = sharedOn(date);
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
          {notes.map((n) => (
            <NoteCard key={n.title} note={n} />
          ))}
          {list.map((p) => (
            <PostCard key={p.channel + p.salon + p.topic} post={p} />
          ))}
          {shared && list.includes(shared.posts[0]) && <StoryCard question={shared} />}
          {stories.map((q) => (
            <StoryCard key={q.question} question={q} />
          ))}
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
          {replies && (
            <article className={s.choreCard}>
              <h3>{replyText}</h3>
              <p className={s.meta}>Both salons · Every day, not a post</p>
              <p>{newReviewRule} The owner approves each reply first.</p>
            </article>
          )}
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

/** What the yellow notes are, how many there are, and the ones about the whole month. */
function NotesKey({ month, notes }: { month: 'January' | 'February'; notes: FeedbackNote[] }) {
  const n = (kind: FeedbackNote['kind']) => notes.filter((x) => x.kind === kind).length;
  return (
    <aside className={s.notesKey} aria-label="Yellow notes">
      <h2>Yellow notes: the owner’s calendar beside ours</h2>
      <p>
        {month === 'January'
          ? `All 15 of our Instagram posts and Stories are in the owner’s calendar, with the same wording on the same days. It adds 14 more. The notes mark what’s different: ${n('add')} to add, ${n('change')} to change and ${n('hold')} on hold.`
          : 'The owner’s team paused the February offers. The other February posts haven’t been compared yet, because their calendar only covers January.'}{' '}
        Tap a day to read its note.
      </p>
      {month === 'January' && (
        <dl>
          {monthNotes.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      )}
    </aside>
  );
}

function NoteCard({ note }: { note: FeedbackNote }) {
  return (
    <article className={s.noteCard}>
      <p className={s.stickyKind}>{noteKinds[note.kind]}</p>
      <h3>{note.title}</h3>
      <dl>
        <div>
          <dt>The owner’s calendar</dt>
          <dd>{note.theirs}</dd>
        </div>
        <div>
          <dt>Our suggestion</dt>
          <dd>{note.ours}</dd>
        </div>
      </dl>
    </article>
  );
}

/** A new Story, or the Instagram post that is shared to Stories because it answers the question. */
function StoryCard({ question: q }: { question: Question }) {
  return (
    <article className={s.storyCard}>
      <p className={s.tags}>
        <span className={s.tag} data-channel="social">
          Instagram + Facebook Stories
        </span>
        <StatusTag status={q.status} />
      </p>
      <h3>{q.story ? 'New Story' : 'Share the Instagram post to Stories'}</h3>
      <p className={s.meta}>{q.extra ? 'One extra question this week' : 'The question of the week'}</p>
      <p className={s.draft}>Draft wording, not approved</p>
      <p className={s.storyQuestion}>{q.question}</p>
      {q.text && <p className={s.wording}>{q.text}</p>}
      <p className={s.link}>
        <span>Link sticker: {q.sticker.text}</span> {q.sticker.link}
      </p>
      <p className={s.meta}>
        Opens <AnswerPage question={q} />
      </p>
      {q.photo && <p className={s.caption}>Photo: {q.photo}</p>}
    </article>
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
      {post.backup && (
        <>
          <p className={s.draft}>Backup, only if Google turns the first one down</p>
          <p className={s.wording}>{post.backup}</p>
        </>
      )}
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
