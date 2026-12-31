/** Small pieces for the customer profile: nails drawn from the client's answers, choices and fields. */
import { useId, type ReactNode } from 'react';
import { colors, looks, type Length, type Nailset, type Shape } from './profile';
import { Fit } from './kit';
import s from './ideas.module.css';
import p from './profile.module.css';

/** Where the tip sits: the longer the nail, the higher. The cuticle stays put. */
const tips: Record<Length, number> = { Short: 52, Medium: 34, Long: 10 };
const cuticle = 'C52 110 43 116 30 116S8 110 9 97Z';
const outline: Record<Shape, (t: number) => string> = {
  Square: (t) => `M9 97 10 ${t + 5}Q10 ${t} 15 ${t}H45Q50 ${t} 50 ${t + 5}L51 97${cuticle}`,
  Round: (t) => `M9 97 10 ${t + 18}C10 ${t + 5} 18 ${t} 30 ${t}S50 ${t + 5} 50 ${t + 18}L51 97${cuticle}`,
  Oval: (t) => `M9 97 11 ${t + 30}C12 ${t + 9} 20 ${t} 30 ${t}S48 ${t + 9} 49 ${t + 30}L51 97${cuticle}`,
  Almond: (t) => `M9 97 10 ${t + 48}C13 ${t + 20} 23 ${t} 30 ${t}S47 ${t + 20} 50 ${t + 48}L51 97${cuticle}`,
};
/** Thumb to little finger: how far along, how far down, and how big. */
const hand: [number, number, number][] = [
  [0, 26, 0.96],
  [62, 8, 0.88],
  [118, 0, 0.94],
  [178, 8, 0.88],
  [235, 34, 0.7],
];

/** One hand, drawn from the shape, length and colors picked. With nothing picked, the nails are bare. */
export function Hand({ shape = 'Oval', length = 'Medium', colors: picked = [], art, label }: Partial<Nailset> & { label?: string }) {
  const id = useId();
  const t = tips[length];
  const d = outline[shape](t);
  return (
    <svg viewBox="0 0 280 142" className={p.hand} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      {hand.map(([x, y, scale], i) => {
        const [base, shade] = colors[picked[i % picked.length]] ?? ['#fff', '#f1f6f6'];
        const special = art === 'dots' || i === 1 || i === 3;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${scale})`}>
            <g clipPath={`url(#${id})`}>
              <path d="M0 0H60V120H0Z" fill={base} />
              <path d="M30 0H60V120H30Z" fill={shade} />
              {art === 'french' && <path d={`M0 0H60V${t + 20}Q30 ${t + 4} 0 ${t + 20}Z`} fill="#fff" />}
              {art === 'hearts' && special && <path d="M30 92C18 82 17 72 24 71c4 0 6 4 6 6 0-2 2-6 6-6 7 1 6 11-6 21Z" fill="#c4262e" />}
              {art === 'flowers' && special && (
                <g fill="#fff">
                  {[0, 72, 144, 216, 288].map((turn) => (
                    <ellipse key={turn} cx="30" cy="72" rx="5.500" ry="7.500" transform={`rotate(${turn} 30 81)`} />
                  ))}
                  <circle cx="30" cy="81" r="4" fill="#f2b84b" />
                </g>
              )}
              {art === 'dots' &&
                [60, 76, 92, 108].flatMap((cy, row) => [16, 30, 44].map((cx) => <circle key={`${cx}-${cy}`} cx={cx + (row % 2) * 7 - 3} cy={cy} r="3" fill="#fff" />))}
            </g>
            <path d={d} fill="none" stroke="rgb(23 63 61 / 30%)" strokeWidth="1.5" />
          </g>
        );
      })}
    </svg>
  );
}

export const Look = ({ name }: { name: string }) => (
  <span className={p.look}>
    <Hand {...looks[name]} />
    <span>{name}</span>
  </span>
);

/** Tap to pick, tap again to undo. The tick says it too, so color is never the only sign. */
export function Choices({
  legend,
  options,
  value,
  onPick,
  many,
  render,
}: {
  legend: string;
  options: string[];
  value: string | string[];
  onPick: (value: string) => void;
  many?: boolean;
  render?: (option: string) => ReactNode;
}) {
  const on = (option: string) => (Array.isArray(value) ? value.includes(option) : value === option);
  return (
    <fieldset className={p.choices} data-tiles={render ? '' : undefined}>
      <legend>
        {legend} {many && <small>Pick any</small>}
      </legend>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={on(option)} onClick={() => onPick(option)}>
          {render ? render(option) : option}
        </button>
      ))}
    </fieldset>
  );
}

export function Field({
  label,
  value,
  onText,
  hint,
  type = 'text',
  numeric,
}: {
  label: string;
  value: string;
  onText: (value: string) => void;
  hint?: string;
  type?: string;
  numeric?: boolean;
}) {
  const id = useId();
  return (
    <p className={p.field}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete="off"
        inputMode={numeric ? 'numeric' : undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={(event) => onText(event.target.value)}
      />
      {hint && <small id={`${id}-hint`}>{hint}</small>}
    </p>
  );
}

export function Tick({ label, checked, onTick }: { label: ReactNode; checked: boolean; onTick: (value: boolean) => void }) {
  return (
    <label className={p.tick}>
      <input type="checkbox" checked={checked} onChange={(event) => onTick(event.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

/** Beside anything that can't be built, or can't be asked, yet. */
export const Tag = ({ children }: { children: string }) => <mark className={p.tag}>{children}</mark>;

/** The policy is a draft page in the same folder. */
export const PolicyLink = ({ children }: { children: string }) => (
  <p className={p.policy}>
    <a href="./?path=/story/dec-31-customer-profile--privacy-policy" target="_top">
      {children}
    </a>
  </p>
);

/** A phone screen as a picture: taps do nothing. */
export const Still = ({ children }: { children: ReactNode }) => (
  <div className={s.device}>
    <Fit width={375}>
      <div className={s.screen} inert>
        {children}
      </div>
    </Fit>
  </div>
);
