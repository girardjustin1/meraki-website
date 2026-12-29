/**
 * "Book and call clicks": where every Book and Call button sits, and how visits
 * turn into taps, from the bookAndCall and conversions keys of the local data file.
 *
 * Rates and shares, with the counts in the file's sentences since Justin cleared
 * them on Dec 16, 2026 (PRIVATE_COUNTS_CLEARED). Every sentence from the file goes
 * through scrub(): plain(), curly quotes, no internal hand-offs or lock marks, and,
 * only while counts are not cleared, no sentence that carries a count.
 *
 * The button screenshots in ./shots hold no numbers. They are made from a local
 * build of the site by a screenshot script, with the buttons' positions in
 * shots/buttons.json.
 */
import { useState, type ReactNode } from 'react';
import { NoData } from './charts';
import { PRIVATE_COUNTS_CLEARED, plain, report as defaultReport, type BookAndCall, type Conversions, type SeoReport } from './data';
import s from './report.module.css';
import b from './bookcall.module.css';
import shotList from './shots/buttons.json';

type Props = { data?: SeoReport | null };
const useData = (data: SeoReport | null | undefined) => (data === undefined ? defaultReport : data);

/* ——— Text from the file ——— */

/** A count of something private: "13–14 calls", "93 vs 31". Not "per 100 visits", a rate. */
const PRIVATE_COUNT = /(?<!per\s|in\s|of\s)\b\d[\d,.]*(\s*[–-]\s*\d[\d,.]*)?\s+(calls|phone taps|book taps|taps|visits|visitors|bookings|clicks)\b|\b\d[\d,]*\s*vs\.?\s*\d/i;

/** Straight quotes to curly ones, as the public copy uses. */
const curly = (text: string) =>
  text
    .replace(/(^|[\s(\[])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s(\[])'/g, '$1‘')
    .replace(/'/g, '’');

/** Counts in brackets and sentences that give a count: taken out only while counts are not cleared. */
const withoutCounts = (text: string) =>
  text
    .replace(/\s*\([^)]*\b\d[\d,]*\s*vs\.?\s*\d[^)]*\)/g, '')
    .replace(/;?\s*about \d+(\s*[–-]\s*\d+)? a day( now)?/gi, '')
    .split(/(?<=[.!?])\s+(?=[A-Z“"])/)
    .filter((sentence) => !PRIVATE_COUNT.test(sentence))
    .join(' ');

/** plain(), without internal hand-offs or lock marks (and, before counts were cleared, without counts). */
export const scrub = (text: string | null | undefined) => {
  const t = plain(text)
    .replace(/\s*\([^)]*\bJustin\b[^)]*\)/g, '')
    .replace(/\bJustin['’]s own\b/g, 'our own')
    .replace(/\s*🔒/gu, '');
  return curly(PRIVATE_COUNTS_CLEARED ? t : withoutCounts(t)).trim();
};

/* ——— Shared pieces ——— */

function Figure({ title, takeaway, children, caption }: { title: string; takeaway?: ReactNode; children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className={`${s.root} ${s.figure}`}>
      <h3 className={s.title}>{title}</h3>
      {takeaway && <p className={s.takeaway}>{takeaway}</p>}
      {children}
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}

function Numbers({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <details className={s.details}>
      <summary>See the numbers</summary>
      <table className={s.table}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={String(r[0])}>
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    {c}
                  </th>
                ) : (
                  <td key={i}>{c}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

/** A horizontal bar row with a hover (or focus) tooltip. */
function BarRow({ label, pct, value, tip, color = 'var(--series-1)' }: { label: string; pct: number; value: string; tip: ReactNode; color?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={b.barRow} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} tabIndex={0}>
      <span className={b.barLabel}>{label}</span>
      <span className={b.barTrack}>
        <span className={b.barFill} style={{ width: `${Math.max(pct, 0.5)}%`, background: color }} />
      </span>
      <span className={b.barValue}>{value}</span>
      {open && (
        <span className={`${s.tooltip} ${b.tip}`} role="tooltip">
          {tip}
        </span>
      )}
    </li>
  );
}

/* ——— 1. Every Book and Call button ——— */

interface Marker {
  n: number;
  label: string;
  kind: 'book' | 'call';
  x: number;
  y: number;
  w: number;
  h: number;
}
interface Shot {
  shot: string;
  title: string;
  device: 'phone' | 'computer';
  width: number;
  height: number;
  file: string;
  markers: Marker[];
}

const images = import.meta.glob<string>('./shots/*.{webp,jpg,png}', { eager: true, import: 'default' });
const imageFor = (file: string) => images[`./shots/${file}`];

function ShotWithMarkers({ shot }: { shot: Shot }) {
  const src = imageFor(shot.file);
  return (
    <figure className={b.shot} style={{ maxWidth: shot.width }}>
      <figcaption className={b.shotTitle}>{shot.title}</figcaption>
      <div className={b.shotFrame} style={{ aspectRatio: `${shot.width} / ${shot.height}` }}>
        {src && <img src={src} alt={`${shot.title}, with each Book and Call button numbered`} width={shot.width} height={shot.height} loading="lazy" />}
        {shot.markers.map((m) => (
          <span
            key={m.n}
            className={`${b.box} ${m.kind === 'call' ? b.boxCall : ''}`}
            style={{ left: `${(m.x / shot.width) * 100}%`, top: `${(m.y / shot.height) * 100}%`, width: `${(m.w / shot.width) * 100}%`, height: `${(m.h / shot.height) * 100}%` }}
            aria-hidden="true"
          >
            <span className={`${b.pin} ${m.kind === 'call' ? b.pinCall : ''}`}>{m.n}</span>
          </span>
        ))}
      </div>
      <ol className={`sb-unstyled ${b.key}`}>
        {shot.markers.map((m) => {
          const [name, ...where] = m.label.split(', ');
          return (
            <li key={m.n}>
              <span className={`${b.keyPin} ${m.kind === 'call' ? b.pinCall : ''}`}>{m.n}</span>
              <span>
                <strong>{name}</strong>
                {where.length > 0 && ` · ${where.join(', ')}`}
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/** The site's Book and Call buttons on a phone and a computer, numbered. Made from a local build; no numbers in them. */
export function ButtonMap() {
  const shots = shotList as Shot[];
  const phone = shots.filter((x) => x.device === 'phone');
  const computer = shots.filter((x) => x.device === 'computer');
  const total = shots.reduce((n, x) => n + x.markers.length, 0);
  return (
    <Figure
      title="Every Book and Call button"
      takeaway={`Where a visitor can book or call: ${total} buttons across ${shots.length} screens, numbered. On a phone the Book now and Call bar stays at the bottom of every page.`}
      caption="Blue numbers are Book buttons, orange numbers are Call buttons. Screens from the site as built, before any visitor data."
    >
      <h4 className={b.group}>On a phone (390 px wide)</h4>
      <div className={b.phones}>
        {phone.map((x) => (
          <ShotWithMarkers key={x.shot} shot={x} />
        ))}
      </div>
      <h4 className={b.group}>On a computer (1440 px wide)</h4>
      <div className={b.computers}>
        {computer.map((x) => (
          <ShotWithMarkers key={x.shot} shot={x} />
        ))}
      </div>
    </Figure>
  );
}

/* ——— 2. From visit to booking ——— */

export function BookFunnel({ data }: { data: BookAndCall }) {
  const steps = data.funnel.steps;
  return (
    <Figure
      title="From visit to the booking page"
      takeaway={scrub(data.funnel.note)}
      caption={`Share of visits, ${dateWords(data.funnel.window)}. The booking page is Meevo, Meraki’s booking system.`}
    >
      <ul className={`sb-unstyled ${b.bars}`}>
        {steps.map((st, i) => {
          const prev = i ? steps[i - 1].pctOfVisits : null;
          const kept = prev ? Math.round((st.pctOfVisits / prev) * 100) : null;
          return (
            <BarRow
              key={st.step}
              label={`${i + 1}. ${st.step}`}
              pct={st.pctOfVisits}
              value={`${st.pctOfVisits}%`}
              tip={
                <>
                  <strong>{st.step}</strong>
                  {st.pctOfVisits} of every 100 visits.
                  {kept !== null && ` ${kept}% of the step before.`}
                </>
              }
            />
          );
        })}
      </ul>
      <Numbers
        head={['Step', 'Share of visits', 'Share of the step before']}
        rows={steps.map((st, i) => [st.step, `${st.pctOfVisits}%`, i ? `${Math.round((st.pctOfVisits / steps[i - 1].pctOfVisits) * 100)}%` : '–'])}
      />
    </Figure>
  );
}

/* ——— 3. Phones and computers ——— */

export function DeviceSplit({ data }: { data: BookAndCall }) {
  const d = data.deviceShare;
  const r = data.ratesPer100Sessions;
  const rows = [
    { label: 'Visits', phone: d.sessionsMobilePct },
    { label: 'Book taps', phone: d.bookTapsMobilePct },
    { label: 'Call taps', phone: d.callTapsMobilePct },
  ];
  return (
    <Figure title="Phones and computers" takeaway={scrub(r.note)} caption="Computers include the few tablets (under 1% of visits).">
      <ul className={`sb-unstyled ${s.legend}`}>
        <li>
          <span className={s.keyDot} style={{ background: 'var(--series-1)' }} /> Phones
        </li>
        <li>
          <span className={s.keyDot} style={{ background: 'var(--series-2)' }} /> Computers
        </li>
      </ul>
      <ul className={`sb-unstyled ${b.stacks}`}>
        {rows.map((row) => (
          <Stack
            key={row.label}
            label={row.label}
            parts={[
              { name: 'Phones', pct: row.phone, color: 'var(--series-1)' },
              { name: 'Computers', pct: 100 - row.phone, color: 'var(--series-2)' },
            ]}
          />
        ))}
      </ul>
      <div className={b.rates}>
        {(
          [
            ['Phones', r.mobile],
            ['Computers', r.desktop],
          ] as const
        ).map(([name, v]) => (
          <div key={name} className={b.rate}>
            <p className={b.rateName}>{name}, per 100 visits</p>
            <p>
              <strong>{v.book}</strong> Book taps · <strong>{v.call}</strong> Call taps
            </p>
          </div>
        ))}
      </div>
      <Numbers
        head={['', 'Phones', 'Computers']}
        rows={[
          ...rows.map((row) => [`Share of ${row.label.toLowerCase()}`, `${row.phone}%`, `${100 - row.phone}%`]),
          ['Book taps per 100 visits', r.mobile.book, r.desktop.book],
          ['Call taps per 100 visits', r.mobile.call, r.desktop.call],
        ]}
      />
    </Figure>
  );
}

/** One 100% bar split into parts, labelled on the bar when there is room and always in the tooltip. */
function Stack({ label, parts }: { label: string; parts: { name: string; pct: number; color: string }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <li className={b.stackRow}>
      <span className={b.barLabel}>{label}</span>
      <span className={b.stack}>
        {parts.map((p, i) => (
          <span
            key={p.name}
            className={b.segment}
            style={{ width: `${p.pct}%`, background: p.color }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            tabIndex={0}
            aria-label={`${label}: ${p.name} ${p.pct}%`}
          >
            {p.pct >= 14 ? `${p.name} ${p.pct}%` : `${p.pct}%`}
          </span>
        ))}
      </span>
      {hover !== null && (
        <span className={`${s.tooltip} ${b.tip}`} role="tooltip">
          <strong>{label}</strong>
          {parts[hover].name}: {parts[hover].pct}%
        </span>
      )}
    </li>
  );
}

/* ——— 4. Which salon ——— */

export function SalonSplit({ data, conversions }: { data: BookAndCall; conversions?: Conversions }) {
  const sh = data.salonShare;
  const tenths = Math.round(sh.newburyportPct / 10);
  return (
    <Figure title="Which salon the Book taps are for" takeaway={`Newburyport gets about ${tenths} in 10 Book taps, Lynnfield about ${10 - tenths} in 10.`}>
      <ul className={`sb-unstyled ${b.stacks}`}>
        <Stack
          label="Book taps"
          parts={[
            { name: 'Newburyport', pct: sh.newburyportPct, color: 'var(--series-1)' },
            { name: 'Lynnfield', pct: sh.lynnfieldPct, color: 'var(--series-2)' },
          ]}
        />
      </ul>
      <div className={b.explain}>
        <p>
          <strong>Why Newburyport leads.</strong> {scrub(data.explain.newburyportVsLynnfield)}
        </p>
        {conversions?.bySalon.note && (
          <p>
            {dateWords(conversions.bySalon.window)}: {scrub(conversions.bySalon.note)}
          </p>
        )}
        <p>
          <strong>Why there are few phone taps.</strong> {scrub(data.explain.phoneTapsLow)}
        </p>
      </div>
      <Numbers
        head={['Salon', 'Share of Book taps']}
        rows={[
          ['Newburyport', `${sh.newburyportPct}%`],
          ['Lynnfield', `${sh.lynnfieldPct}%`],
        ]}
      />
    </Figure>
  );
}

/* ——— 5. Where booking and calls start ——— */

export function EntryPages({ data }: { data: BookAndCall }) {
  const lists = [
    { title: 'Where visits to /book/ come from', rows: data.entryPagesToBook.rows, color: 'var(--series-1)', what: 'visits to /book/' },
    { title: 'Where phone taps start', rows: data.callStartPages.rows, color: 'var(--series-2)', what: 'phone taps' },
  ];
  const book = data.entryPagesToBook.rows[0];
  const call = data.callStartPages.rows[0];
  return (
    <Figure
      title="Where booking and calls start"
      takeaway={`Visits to /book/ come most often from ${pageWords(book.page, false)} (${book.sharePct}%); phone taps start most often on ${pageWords(call.page, false)} (${call.sharePct}%).`}
    >
      <div className={b.twoLists}>
        {lists.map((list) => (
          <div key={list.title}>
            <h4 className={b.group}>{list.title}</h4>
            <ul className={`sb-unstyled ${b.bars}`}>
              {list.rows.map((row) => (
                <BarRow
                  key={row.page}
                  label={pageWords(row.page)}
                  pct={row.sharePct}
                  value={`${row.sharePct}%`}
                  color={list.color}
                  tip={
                    <>
                      <strong>{pageWords(row.page)}</strong>
                      {row.sharePct}% of {list.what}.{row.note ? ` ${scrub(row.note)}.` : ''}
                    </>
                  }
                />
              ))}
            </ul>
            <Numbers head={['Page', `Share of ${list.what}`]} rows={list.rows.map((r) => [pageWords(r.page), `${r.sharePct}%`])} />
          </div>
        ))}
      </div>
    </Figure>
  );
}

/** "/locations/newburyport/" → "the Newburyport page". Names already in words are kept. */
function pageWords(page: string, capital = true) {
  const known: Record<string, string> = {
    Home: 'the home page',
    '/': 'the home page',
    '/ (home)': 'the home page',
    '/book/': 'the booking chooser (/book/)',
    '/services/': 'the services page',
    '/locations/lynnfield/': 'the Lynnfield page',
    '/locations/newburyport/': 'the Newburyport page',
    '/services/nails-and-pedicures/': 'the nails and pedicures page',
    'Newburyport page': 'the Newburyport page',
    'Lynnfield page': 'the Lynnfield page',
    'Nails and pedicures page': 'the nails and pedicures page',
  };
  const words = known[page] ?? (capital ? page : page.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase()));
  return capital ? words.charAt(0).toUpperCase() + words.slice(1) : words;
}

/* ——— 6. Changes since the new site ——— */

const arrow = { up: '▲', down: '▼', other: '●' } as const;

export function ConversionChanges({ data }: { data: Conversions }) {
  return (
    <Figure title="Changes since the new site" takeaway={scrub(data.likelyCause)} caption="Each card names the dates it compares.">
      <div className={s.cards}>
        {data.pctChange.map((c) => {
          const kind = /^\+/.test(c.change) ? 'up' : /^[-−]/.test(c.change) ? 'down' : 'other';
          const cls = kind === 'up' ? s.better : kind === 'down' ? s.worse : s.same;
          const words = kind === 'up' ? 'Up' : kind === 'down' ? 'Down' : c.change === 'new' ? 'New measure' : 'Not measured';
          return (
            <article key={c.metric} className={s.card}>
              <p className={s.cardMetric}>{c.metric}</p>
              <div className={s.cardValues}>
                <span className={s.cardAfter}>{kind === 'other' ? words : c.change.replace('-', '−')}</span>
              </div>
              {kind !== 'other' && (
                <span className={`${s.badge} ${cls}`}>
                  <span aria-hidden="true">{arrow[kind]}</span>
                  {words}
                </span>
              )}
              <p className={s.cardNote}>{scrub(c.compare)}</p>
            </article>
          );
        })}
      </div>
      <div className={b.explain}>
        <p>
          <strong>Which count we use.</strong> {scrub(data.reconciliation.verdict)}
        </p>
        <p>
          <strong>Next step.</strong> {scrub(data.nextStep)}
        </p>
      </div>
      {data.caveats.length > 0 && (
        <ul className={b.caveats}>
          {data.caveats.map((c) => (
            <li key={c}>{scrub(c)}</li>
          ))}
        </ul>
      )}
    </Figure>
  );
}

/* ——— All of it ——— */

/** "2026-12-11/2026-12-13" → "Dec 11–13". */
function dateWords(value: string) {
  const [a, z] = value.split(/[/ ]/);
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const p = (d: string) => d.split('-').map(Number);
  const [, m1, d1] = p(a);
  if (!z || !/^\d{4}-/.test(z)) return `${M[m1 - 1]} ${d1}`;
  const [, m2, d2] = p(z);
  return m1 === m2 ? `${M[m1 - 1]} ${d1}–${d2}` : `${M[m1 - 1]} ${d1}–${M[m2 - 1]} ${d2}`;
}

/** The whole "Book and call clicks" section. */
export function BookAndCallSection({ data }: Props) {
  const r = useData(data);
  return (
    <div className={s.root}>
      <ButtonMap />
      {!r?.bookAndCall ? (
        <NoData what="Book and call clicks" />
      ) : (
        <>
          <BookFunnel data={r.bookAndCall} />
          <DeviceSplit data={r.bookAndCall} />
          <SalonSplit data={r.bookAndCall} conversions={r.conversions} />
          <EntryPages data={r.bookAndCall} />
          {r.conversions && <ConversionChanges data={r.conversions} />}
          <p className={s.caption}>
            {!r.conversions && `${scrub(r.bookAndCall.nextStep)} `}Rates and shares, {dateWords(r.bookAndCall.window)}.
          </p>
        </>
      )}
    </div>
  );
}
