/** The ways to earn, as tabs: the tabs are the points, and the pictures show what earns them. */
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Accent } from '../../../lib/Accent';
import { painted } from '../../../data/painted';
import { earnNotReady, earnTabs, type EarnArt } from './ideas';
import { NAIL } from './kit';
import s from './ideas.module.css';

/** The new pictures are drafts, like the wording. Each names a picture from the library to fall back to. */
const files = import.meta.glob<string>('./art/earn/*.webp', { eager: true, query: '?url', import: 'default' });
const fallback: Record<EarnArt, string> = {
  '5-rebook-next': 'elements/book',
  '5-gift-card': 'elements/gift-card',
  '10-rebook-first': 'elements/clock',
  '30-spend': 'elements/polish-trio',
  '50-first-visit': 'elements/towel-stack',
  '50-refer': 'elements/swatch-row',
  '50-birthday': 'elements/ribbon-bow',
  '50-try-new': 'elements/hand-mirror',
};
export const EarnPicture = ({ art }: { art: EarnArt }) => <img src={files[`./art/earn/${art}.webp`] ?? painted(fallback[art]).src} alt="" />;

/** One painted nail, in the place of a point. */
export const NailMark = ({ base = '#5bbdb9', shade = '#2f7e78', className }: { base?: string; shade?: string; className?: string }) => (
  <svg viewBox="1 1 28 46" aria-hidden="true" className={className ?? s.nailMark}>
    <path d={NAIL} fill={base} />
    <path d={NAIL} fill={shade} style={{ clipPath: 'inset(0 0 0 50%)' }} />
  </svg>
);

export function EarnTabs({ initial = 30 }: { initial?: number }) {
  const id = useId();
  const [open, setOpen] = useState(initial);
  const tabs = useRef<Record<number, HTMLButtonElement | null>>({});
  const move = (event: KeyboardEvent, at: number) => {
    const last = earnTabs.length - 1;
    const to = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const { points } = earnTabs[to];
    setOpen(points);
    tabs.current[points]?.focus();
  };
  return (
    <section className={s.earnPanel} aria-labelledby={`${id}-title`}>
      <div className={s.earnTop}>
        <h2 id={`${id}-title`}>
          <Accent text="It all *adds up*" />
        </h2>
        <p>Choose a number to see how to earn those points.</p>
        <div role="tablist" aria-labelledby={`${id}-title`} className={s.tabs}>
          {earnTabs.map(({ points }, at) => (
            <button
              key={points}
              ref={(el) => {
                tabs.current[points] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${points}`}
              aria-controls={`${id}-${points}`}
              aria-selected={open === points}
              tabIndex={open === points ? 0 : -1}
              onClick={() => setOpen(points)}
              onKeyDown={(event) => move(event, at)}
            >
              <small>Earn</small>
              <span>
                {points}
                <NailMark />
              </span>
            </button>
          ))}
        </div>
      </div>
      {/* All four sit in one grid cell, so the panel is as tall as the tallest and never jumps. */}
      <div className={s.earnBody}>
        {earnTabs.map(({ points, items }) => (
          <div key={points} role="tabpanel" id={`${id}-${points}`} aria-labelledby={`${id}-tab-${points}`} data-open={open === points || undefined} data-items={items.length}>
            <ul>
              {items.map((item) => (
                <li key={item.art}>
                  <EarnPicture art={item.art} />
                  <span>{item.line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── The frame around a mock-up: marks and open questions stay out of the page itself ── */

export const Stage = ({ mark, tone, name, note, children }: { mark: string; tone?: 'go' | 'wait'; name: string; note?: ReactNode; children: ReactNode }) => (
  <>
    <header className={`v2 ${s.stage}`} data-tone={tone}>
      <span>{mark}</span>
      <p>
        <strong>{name}</strong> {note}
      </p>
    </header>
    {children}
  </>
);
export const NotReady = ({ title = 'Not ready to publish', items }: { title?: string; items: [string, string][] }) => (
  <aside className={`v2 ${s.notReady}`} aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {items.map(([what, why]) => (
        <li key={what}>
          <strong>{what}</strong> {why}
        </li>
      ))}
    </ul>
  </aside>
);
/** The tabs with their mark just above them, for use inside a page. */
export const EarnOnPage = () => (
  <div className={`container ${s.earnOnPage}`}>
    <p className={s.mockTag}>Mock-up only</p>
    <EarnTabs />
  </div>
);
export { earnNotReady };
