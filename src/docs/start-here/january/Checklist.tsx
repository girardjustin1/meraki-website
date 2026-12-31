import { useEffect, useState } from 'react';
import '../../../v2/v2.css';
import { story } from '../../components/links';
import { format, longDate } from '../../reviews/content-calendar/calendar';
import { dailyFor, everyWeek, firstDay, lastDay, month, notes, objectives, tasksFor, type Task, type Where, type Who } from './plan';
import s from './checklist.module.css';

const wheres: [Where, string][] = [
  ['both', 'Both salons'],
  ['newburyport', 'Newburyport'],
  ['lynnfield', 'Lynnfield'],
];
const people: ('Everyone' | Who)[] = ['Everyone', 'Owner', 'Justin', 'Salons', 'Marketing'];
const calendarDay = (date: string) => `${story('Content calendar Jan–Feb 2027', date < '2027-02' ? 'January' : 'February')}&args=day:${date}`;

/** Today on this device, kept inside January 2027. */
const today = () => {
  const now = new Date();
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  return date < firstDay ? firstDay : date > lastDay ? lastDay : date;
};

const KEY = 'meraki-checklist-2027-01';
const read = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
};

export function Checklist() {
  const [date, setDate] = useState(today);
  const [where, setWhere] = useState<Where>('both');
  const [who, setWho] = useState<(typeof people)[number]>('Everyone');
  const [done, setDone] = useState(read);

  // A page left open overnight, or in a second tab, catches up when it is looked at again.
  useEffect(() => {
    const refresh = () => {
      setDate(today());
      setDone(read());
    };
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const toggle = (id: string) => {
    const saved = read();
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setDone(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Private browsing can refuse to save. The tick still shows until the page closes.
    }
  };
  const shown = (list: Task[]) => list.filter((t) => (where === 'both' || t.where === 'both' || t.where === where) && (who === 'Everyone' || t.who.includes(who)));
  const list = (tasks: Task[]) => (
    <ul className={s.tasks}>
      {tasks.map((t) => (
        <Row key={t.id} task={t} done={done.includes(t.id)} toggle={toggle} />
      ))}
    </ul>
  );

  const todays = shown(tasksFor(date));
  const daily = shown(dailyFor(date));
  return (
    <main className={`v2 ${s.page}`}>
      <header className={s.head}>
        <h1>January 2027</h1>
        <p>What to do each day, and the five things that matter most.</p>
        <p className={s.jumps}>
          <a href="#today">Today</a>
          <a href="#month">The month</a>
        </p>
      </header>

      <section aria-labelledby="objectives">
        <h2 id="objectives">Top objectives</h2>
        <p className={s.note}>In order of impact. Targets are proposals.</p>
        <ol className={s.objectives}>
          {objectives.map((o) => (
            <li key={o.title}>
              <h3>{o.title}</h3>
              <p>
                <strong>Target:</strong> {o.target}
              </p>
              <details>
                <summary>{o.why ? 'Why, and what to do' : 'What to do'}</summary>
                {o.why && <p>{o.why}</p>}
                <p>{o.how}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <div className={s.filters}>
        <div role="group" aria-label="Salon">
          {wheres.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={where === key} onClick={() => setWhere(key)}>
              {label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Who">
          {people.map((p) => (
            <button key={p} type="button" aria-pressed={who === p} onClick={() => setWho(p)}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <section className={s.today} aria-labelledby="today">
        <h2 id="today">Today, {longDate(date)}</h2>
        <p className={s.note}>{notes[date] && `${notes[date]}. `}Ticks are saved on this device only.</p>
        {todays.length > 0 ? list(todays) : <p className={s.none}>{who === 'Everyone' ? 'Only the daily list today.' : 'Nothing else today.'}</p>}
        <h3>Every day</h3>
        <p className={s.note}>This part starts fresh each day.</p>
        {daily.length > 0 ? list(daily) : <p className={s.none}>Nothing for {who === 'Everyone' ? 'today' : who} here.</p>}
      </section>

      <section aria-labelledby="month">
        <h2 id="month">The month, week by week</h2>
        <p className={s.note}>
          <span className={s.ok}>OK first</span> means it can’t go out until the owner has approved the wording and Justin has said yes.
        </p>
        {month.map((week) => {
          const all = week.days.flatMap((d) => shown(tasksFor(d)));
          return (
            <details key={week.theme} className={s.week} open={week.days.includes(date) || undefined}>
              <summary>
                <strong>{week.theme}</strong>
                <span>
                  {format(week.days[0], { month: 'short', day: 'numeric' })} to {format(week.days.at(-1)!, { day: 'numeric' })}
                </span>
                <span>
                  {all.filter((t) => done.includes(t.id)).length} of {all.length} done
                </span>
              </summary>
              {week.days.map((d) => {
                const tasks = shown(tasksFor(d));
                return (
                  <section key={d} className={s.day}>
                    <h3>
                      {longDate(d)}
                      {d === date && <span className={s.now}>Today</span>}
                    </h3>
                    {notes[d] && <p className={s.note}>{notes[d]}</p>}
                    {tasks.length > 0 ? list(tasks) : <p className={s.none}>{who === 'Everyone' ? 'The daily list only' : 'Nothing on this day'}</p>}
                  </section>
                );
              })}
            </details>
          );
        })}
      </section>

      <section aria-labelledby="rhythm">
        <h2 id="rhythm">The same shape each week</h2>
        <dl className={s.rhythm}>
          {everyWeek.map(([day, what]) => (
            <div key={day}>
              <dt>{day}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}

function Row({ task, done, toggle }: { task: Task; done: boolean; toggle: (id: string) => void }) {
  return (
    <li className={s.task}>
      <label>
        <input type="checkbox" checked={done} onChange={() => toggle(task.id)} />
        <span>
          <span className={s.text}>{task.text}</span>
          <span className={s.meta}>
            {task.by ?? task.who.join(' and ')} · {wheres.find(([key]) => key === task.where)![1]}
            {task.okFirst && <span className={s.ok}>OK first</span>}
          </span>
        </span>
      </label>
      {task.day && (
        <a href={calendarDay(task.day)} target="_top">
          {task.see}
        </a>
      )}
    </li>
  );
}
