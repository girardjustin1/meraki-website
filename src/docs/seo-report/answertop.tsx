import { day, plain } from './data';
import t from './template.module.css';
import s from './report.module.css';

/** The top of a page without its own pageSolutions entry (What people ask, Competitor websites): the same crumb, big answer and date line. */
export function AnswerTop({ name, headline, checkedOn, from }: { name: string; headline: string; checkedOn: string; from: string }) {
  return (
    <div className={`${s.root} ${t.root}`}>
      <p className={t.crumb}>
        SEO progress · {name} · {day(checkedOn)}
      </p>
      <p className={t.headline}>{plain(headline)}</p>
      <p className={t.meta}>
        Checked {day(checkedOn)} · from {from}
      </p>
    </div>
  );
}
