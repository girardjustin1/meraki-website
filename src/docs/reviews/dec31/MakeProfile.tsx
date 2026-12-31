/** Making a profile, one short step at a time. It works, but nothing typed here is saved or sent. */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BrandLogo } from '../../../marketing/components/brand';
import { PointsCard, sam } from './Account';
import { Board, Ph } from './kit';
import { FinishedProfile } from './FinishedProfile';
import { AskCard, ChangeNumber, connection, EmailScreen, Gone, Out, SignIn } from './PhoneAccount';
import { Choices, Field, Hand, Look, PolicyLink, Still, Tag, Tick } from './ProfileParts';
import {
  adds,
  allPoints,
  blank,
  bonus,
  colors,
  comings,
  coupon,
  each,
  earned,
  founds,
  instead,
  isFinished,
  left,
  lengths,
  list,
  looks,
  samAnswers,
  services,
  shapes,
  steps,
  towns,
  type Answers,
  type ProfileStep,
  type StepKey,
} from './profile';
import s from './ideas.module.css';
import p from './profile.module.css';

/** Points for each step, one coupon for finishing, or one points bonus for finishing. */
export type Reward = 'points' | 'coupon' | 'bonus';
const prize = (reward: Reward) => (reward === 'coupon' ? coupon : `${bonus} points`);
/** What has been earned so far, in points. */
export const pointsFor = (reward: Reward, a: Answers) => (reward === 'points' ? earned(a) : reward === 'bonus' && !left(a).length ? bonus : 0);
export type View = 'start' | 'login' | StepKey | 'end' | 'profile' | 'number' | 'email' | 'out' | 'gone';
type Set = (change: Partial<Answers>) => void;

const flip = (items: string[], item: string) => (items.includes(item) ? items.filter((one) => one !== item) : [...items, item]);

/* ── What each step asks ───────────────────────────────── */

/** Finishes the step without a detail. Tap again to undo. */
const Instead = ({ step, a, onPick }: { step: StepKey; a: Answers; onPick: (none: StepKey[]) => void }) => (
  <p className={p.choices}>
    <button type="button" aria-pressed={a.none.includes(step)} onClick={() => onPick(flip(a.none, step) as StepKey[])}>
      {instead[step]}
    </button>
  </p>
);

function Inspires({ a, set }: { a: Answers; set: Set }) {
  const [typed, setTyped] = useState('');
  const add = () => {
    const name = typed.trim();
    if (name && !a.inspires.includes(name)) set({ inspires: [...a.inspires, name] });
    setTyped('');
  };
  return (
    <>
      <form
        className={p.add}
        onSubmit={(event) => {
          event.preventDefault();
          add();
        }}
      >
        <Field
          label="Type a name or @handle"
          value={typed}
          onText={(text) => {
            setTyped(text);
            if (text) set({});
          }}
        />
        <button type="submit" className={p.quiet}>
          Add
        </button>
      </form>
      {a.inspires.length > 0 && (
        <ul className={p.typed}>
          {a.inspires.map((name) => (
            <li key={name}>
              {name}
              <button type="button" className={p.back} onClick={() => set({ inspires: flip(a.inspires, name) })}>
                Remove<span className="visually-hidden"> {name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <Instead
        step="inspires"
        a={a}
        onPick={(none) => {
          setTyped('');
          set({ inspires: [], none });
        }}
      />
    </>
  );
}

const Ask = ({ step, a, set: change }: { step: StepKey; a: Answers; set: Set }): ReactNode => {
  /** Any detail takes back “I’d rather not”. */
  const set: Set = (more) => change(step in instead ? { none: a.none.filter((one) => one !== step), ...more } : more);
  switch (step) {
    case 'you':
      return (
        <>
          <Field label="First name" value={a.name} onText={(name) => set({ name })} />
          <Choices legend="Favorite salon" options={['Lynnfield', 'Newburyport']} value={a.salon} onPick={(salon) => set({ salon: a.salon === salon ? '' : salon })} />
          <p className={p.held}>
            <span>
              <strong>Birthday month</strong>
              <br />
              We don’t ask for this yet.
            </span>
            <Tag>Held</Tag>
          </p>
          <PolicyLink>How we use what you share</PolicyLink>
        </>
      );
    case 'town':
      return (
        <>
          <Field label="Town or ZIP" value={a.town} onText={(town) => set({ town })} />
          <Choices legend="Or pick a town" options={towns} value={a.town} onPick={(town) => set({ town: a.town === town ? '' : town })} />
          <Instead step="town" a={a} onPick={(none) => set({ town: '', none })} />
        </>
      );
    case 'nails':
      return (
        <>
          <div className={p.preview}>
            <Hand shape={a.shape || undefined} length={a.length || undefined} colors={a.colors} label={`Your nails: ${nailWords(a) || 'nothing picked yet'}`} />
          </div>
          <Choices legend="Shape" options={shapes} value={a.shape} onPick={(shape) => set({ shape: a.shape === shape ? '' : (shape as Answers['shape']) })} />
          <Choices legend="Length" options={lengths} value={a.length} onPick={(length) => set({ length: a.length === length ? '' : (length as Answers['length']) })} />
          <Choices
            legend="Colors"
            many
            options={Object.keys(colors)}
            value={a.colors}
            onPick={(color) => set({ colors: flip(a.colors, color) })}
            render={(color) => (
              <span className={p.color}>
                <i style={{ background: `linear-gradient(90deg, ${colors[color][0]} 50%, ${colors[color][1]} 50%)` }} />
                {color}
              </span>
            )}
          />
        </>
      );
    case 'love':
      return (
        <>
          <Choices
            legend="Looks"
            many
            options={Object.keys(looks)}
            value={a.looks}
            onPick={(look) => set({ looks: flip(a.looks, look) })}
            render={(look) => <Look name={look} />}
          />
          <Choices legend="Services" many options={services} value={a.services} onPick={(service) => set({ services: flip(a.services, service) })} />
          <p className={p.fine}>Facials in Lynnfield only.</p>
        </>
      );
    case 'social':
      return (
        <>
          <Field label="Instagram" value={a.instagram} onText={(instagram) => set({ instagram })} hint="Your @handle" />
          <Field label="Facebook" value={a.facebook} onText={(facebook) => set({ facebook })} hint="A link to your profile" />
          <Instead step="social" a={a} onPick={(none) => set({ instagram: '', facebook: '', none })} />
          <p className={p.fine}>We use only what you type. This doesn’t connect your account.</p>
          <PolicyLink>How we use these</PolicyLink>
        </>
      );
    case 'inspires':
      return <Inspires a={a} set={set} />;
    case 'story':
      return (
        <>
          <Choices legend="How did you find us?" options={founds} value={a.found} onPick={(found) => set({ found: a.found === found ? '' : found })} />
          <Choices legend="What’s coming up?" many options={comings} value={a.coming} onPick={(coming) => set({ coming: flip(a.coming, coming) })} />
          <p className={p.fine}>Please leave out health details. Tell us about allergies or health conditions in person, before your service.</p>
        </>
      );
    case 'contact':
      return (
        <>
          {a.email && <Tick label="Email me news and offers" checked={a.byEmail} onTick={(byEmail) => set({ byEmail })} />}
          <Tick label="Text me news and offers" checked={a.byText} onTick={(byText) => set({ byText })} />
          <p className={p.fine}>You can change this in your profile any time.</p>
          <PolicyLink>How we use your email and number</PolicyLink>
        </>
      );
  }
};

export const nailWords = (a: Answers) => {
  const look = [a.shape, a.length].filter(Boolean) as string[];
  return [look.length && list(look, ', '), a.colors.length && list(a.colors)].filter(Boolean).join('. ');
};

/* ── The frame around a step ───────────────────────────── */

type Tag = 'h1' | 'h2' | 'h3';

const Reached = ({ a, at, reward }: { a: Answers; at: number; reward: Reward }) => {
  const asked = steps.filter((step) => step.points);
  const count = asked.filter((step) => isFinished(step.key, a)).length;
  return (
    <div className={p.reached}>
      <p>
        <span>
          Step {at + 1} of {steps.length}
        </span>
        <b>{reward === 'points' ? <Ph>{`${earned(a)} of ${allPoints} points`}</Ph> : <Ph>{`${count} of ${asked.length} steps toward ${prize(reward)}`}</Ph>}</b>
      </p>
      <span className={p.bar} aria-hidden="true">
        {steps.map((step, i) => (
          <i key={step.key} data-state={i === at ? 'now' : i < at ? (isFinished(step.key, a) ? 'done' : 'skipped') : undefined} />
        ))}
      </span>
    </div>
  );
};

const StepScreen = ({
  step,
  a,
  set,
  reward,
  as: H = 'h3',
  onNext = () => {},
  onBack = () => {},
}: {
  step: ProfileStep;
  a: Answers;
  set: Set;
  reward: Reward;
  as?: Tag;
  onNext?: () => void;
  onBack?: () => void;
}) => {
  const at = steps.indexOf(step);
  const filled = isFinished(step.key, a);
  return (
    <>
      <p className={s.top}>
        <button type="button" className={p.back} onClick={onBack}>
          Back
        </button>
        <BrandLogo />
      </p>
      <Reached a={a} at={at} reward={reward} />
      <header className={p.head}>
        <H className={p.title} tabIndex={-1}>
          {step.title}
        </H>
        <p>{step.line}</p>
        <p className={p.why}>
          <strong>Why we ask</strong> {step.why}
        </p>
      </header>
      <div className={p.ask}>
        <Ask step={step.key} a={a} set={set} />
      </div>
      <footer className={p.foot}>
        <button type="button" className={p.main} onClick={onNext}>
          {step.key === 'contact' ? 'Finish' : 'Next'}
        </button>
        {step.points && !filled && step.key !== 'you' && (
          <button type="button" className={p.back} onClick={onNext}>
            Skip
          </button>
        )}
        <p aria-live="polite">
          {!step.points ? (
            reward !== 'coupon' ? (
              reward === 'points' ? (
                'This one doesn’t earn points, whatever you choose.'
              ) : (
                <Ph>{`This one doesn’t count toward your ${prize(reward)}, whatever you choose.`}</Ph>
              )
            ) : (
              'This one doesn’t count toward your coupon, whatever you choose.'
            )
          ) : reward === 'points' ? (
            <Ph>{filled ? `+${each} points` : `Worth ${each} points`}</Ph>
          ) : reward === 'coupon' ? (
            `${filled ? 'Counted' : 'Counts'} toward your coupon`
          ) : (
            <Ph>{`${filled ? 'Counted' : 'Counts'} toward your ${prize(reward)}`}</Ph>
          )}
        </p>
      </footer>
    </>
  );
};

const Start = ({ reward, as: H = 'h3', onStart = () => {}, onSignIn = () => {} }: { reward: Reward; as?: Tag; onStart?: () => void; onSignIn?: () => void }) => (
  <>
    <BrandLogo />
    <div className={p.preview}>
      <Hand shape="Almond" length="Medium" colors={['Teal', 'Milky white', 'Soft pink']} />
    </div>
    <header className={p.head}>
      <H className={p.title} tabIndex={-1}>
        Tell us what you love
      </H>
      <p>Make a profile, and your technician can see what you have in mind.</p>
    </header>
    <p className={p.offer}>{reward === 'points' ? <Ph>{`Earn up to ${allPoints} points`}</Ph> : <Ph>{`Fill in the first seven steps and get ${prize(reward)}`}</Ph>}</p>
    <ul className={p.promise}>
      <li>Eight short steps after you sign in, all optional</li>
      <li>Sign in with your mobile number, no password</li>
      <li>Change or delete it any time</li>
    </ul>
    <button type="button" className={p.main} onClick={onStart}>
      Start
    </button>
    <p>
      Already have a profile?{' '}
      <button type="button" className={p.back} onClick={onSignIn}>
        Sign in
      </button>
    </p>
    <PolicyLink>Read our privacy policy</PolicyLink>
  </>
);

export const Coupon = () => (
  <div className={p.coupon}>
    <Ph>Example, not decided</Ph>
    <strong>{coupon}</strong>
    <span>your next service</span>
    <small>One per client</small>
  </div>
);

/** The card counts what has been added. Profile points come later: the desk adds them by hand. Not tested yet. */
export const OnTheWay = ({ points }: { points: number }) => (
  <p className={p.onTheWay}>
    <Ph>{`+${points} points on the way. We’ll add them at your next visit.`}</Ph>
  </p>
);

const End = ({
  a,
  reward,
  connected,
  as: H = 'h3',
  onProfile = () => {},
  onStep = () => {},
}: {
  a: Answers;
  reward: Reward;
  connected?: boolean;
  as?: Tag;
  onProfile?: () => void;
  onStep?: (key: StepKey) => void;
}) => {
  const open = left(a);
  const points = pointsFor(reward, a);
  const got = reward === 'coupon' ? !open.length : points > 0;
  return (
    <>
      <BrandLogo />
      <header className={p.head}>
        <H className={p.title} tabIndex={-1}>
          {a.name ? `Thank you, ${a.name}` : 'Thank you'}
        </H>
        <p>
          {got ? (
            reward !== 'coupon' ? (
              'Your profile is ready.'
            ) : (
              'Here’s your coupon. Show it at the front desk.'
            )
          ) : reward === 'points' ? (
            'Your profile is ready. Add to it any time to earn points.'
          ) : reward === 'coupon' ? (
            'Your profile is ready. Fill in the rest to get your coupon.'
          ) : (
            <>
              Your profile is ready. <Ph>{`Fill in the rest to get ${prize(reward)}.`}</Ph>
            </>
          )}
        </p>
      </header>
      {reward !== 'coupon' ? (
        <>
          {connected ? <PointsCard points={sam.points} name={a.name || 'You'} /> : <AskCard />}
          {got && <OnTheWay points={points} />}
        </>
      ) : (
        got && <Coupon />
      )}
      {open.length > 0 && (
        <section className={p.still}>
          <h2>Not added yet</h2>
          <ul>
            {open.map((step) => (
              <li key={step.key}>
                <button type="button" onClick={() => onStep(step.key)}>
                  <span>{adds[step.key]}</span>
                  {reward === 'points' && <Ph>{`+${each}`}</Ph>}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <button type="button" className={p.main} onClick={onProfile}>
        See my profile
      </button>
    </>
  );
};

/* ── The working version ───────────────────────────────── */

export function MakeProfile({ from = 'start', filled, reward = 'points', later }: { from?: View; filled?: boolean; reward?: Reward; later?: boolean }) {
  const [view, setView] = useState<View>(from);
  const [a, setAll] = useState<Answers>(filled ? samAnswers : blank);
  /** Opened from the profile: Next goes back there. */
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState('');
  /** Points and visits show only once the booking system is connected. */
  const [connected, setConnected] = useState(Boolean(later));
  /** Who already has a profile, by number. */
  const [kept, setKept] = useState<Record<string, Answers>>({ [samAnswers.mobile]: samAnswers });
  const keep = (all: Answers | undefined, number: string) =>
    setKept((now) => {
      const { [number]: _, ...rest } = now;
      return all ? { ...rest, [all.mobile]: all } : rest;
    });
  const box = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const set: Set = (change) => setAll((now) => ({ ...now, ...change }));
  const go = (next: View) => {
    moved.current = true;
    setSaved('');
    setView(next);
  };
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    box.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [view]);
  const edit = (key: StepKey) => {
    setEditing(true);
    go(key);
  };

  const Switch = () => (
    <p className={p.mockSwitch} role="group" aria-label="Which version of the profile">
      {[false, true].map((on) => (
        <button key={String(on)} type="button" aria-pressed={connected === on} onClick={() => setConnected(on)}>
          {on ? 'Connected later' : 'Not connected'}
        </button>
      ))}
    </p>
  );
  if (view === 'profile') {
    return (
      <main className="v2" ref={box}>
        <FinishedProfile
          connected={connected}
          onOut={() => {
            keep(a, a.mobile);
            setAll(blank);
            setEditing(false);
            go('out');
          }}
          a={a}
          reward={reward}
          onEdit={edit}
          onContact={(change) => {
            setSaved('');
            set(change);
          }}
          onNumber={() => go('number')}
          onEmail={() => go('email')}
          saved={saved}
          onDelete={() => {
            keep(undefined, a.mobile);
            setAll(blank);
            setEditing(false);
            go('gone');
          }}
        />
        <div className={p.mock}>
          <p>A mock-up. Nothing you type is saved or sent.</p>
          <Switch />
          {connected && <Tag>{connection}</Tag>}
        </div>
      </main>
    );
  }
  const at = steps.findIndex((step) => step.key === view);
  const next = () => {
    /** An empty first name still counts, once they move on. */
    if (view === 'you' && !a.none.includes('you')) set({ none: [...a.none, 'you'] });
    if (editing) go('profile');
    else go(steps[at + 1]?.key ?? 'end');
  };
  const back = () => (editing ? go('profile') : go(steps[at - 1]?.key ?? 'start'));
  return (
    <main className={`v2 ${p.stage}`} ref={box}>
      <div className={`${s.screen} ${p.flow}`} key={view}>
        {view === 'start' && <Start as="h1" reward={reward} onStart={() => go('login')} onSignIn={() => go('login')} />}
        {view === 'login' && (
          <SignIn
            onBack={() => go('start')}
            known={(mobile) => kept[mobile]}
            onIn={(person) => {
              const mine = kept[person.mobile];
              setAll(mine ?? { ...blank, ...person });
              setEditing(false);
              go(mine ? 'profile' : 'you');
            }}
          />
        )}
        {at >= 0 && <StepScreen as="h1" step={steps[at]} a={a} set={set} reward={reward} onNext={next} onBack={back} />}
        {view === 'number' && (
          <ChangeNumber
            number={a.mobile}
            onChange={(mobile) => {
              keep({ ...a, mobile }, a.mobile);
              set({ mobile });
            }}
            onBack={() => go('profile')}
          />
        )}
        {view === 'email' && (
          <EmailScreen
            as="h1"
            email={a.email}
            onSkip={() => go('profile')}
            onSave={(email) => {
              set({ email });
              go('profile');
              setSaved('Your email is saved.');
            }}
          />
        )}
        {view === 'out' && <Out as="h1" onAgain={() => go('login')} />}
        {view === 'gone' && <Gone as="h1" title="Your profile is deleted." />}
        {view === 'end' && <End as="h1" a={a} reward={reward} connected={connected} onProfile={() => go('profile')} onStep={edit} />}
      </div>
      <div className={p.mock}>
        <p>
          {view === 'login'
            ? 'A mock-up. No text is sent: type any six digits. Sam’s number, (555)\u00a0555-0142, already has a profile. Any other number is new.'
            : view === 'number'
              ? 'A mock-up. No text is sent: type any six digits.'
              : 'A mock-up. Nothing you type is saved or sent.'}
        </p>
        {view === 'end' && reward !== 'coupon' && <Switch />}
        {view === 'end' && reward !== 'coupon' && connected && <Tag>{connection}</Tag>}
        {view === 'gone' && (
          <p className={p.mockSwitch}>
            <button type="button" onClick={() => go('start')}>
              Start again
            </button>
          </p>
        )}
      </div>
    </main>
  );
}

/* ── Every step, side by side ──────────────────────────── */

const nothing = () => {};
const upTo = (at: number): Answers => steps.slice(0, at + 1).reduce((all, step) => ({ ...all, ...part(step.key) }), blank);
const part = (key: StepKey): Partial<Answers> => {
  const { name, email, mobile, salon, town, shape, length, colors: picked, looks: loved, services: likes, instagram, inspires, found, coming } = samAnswers;
  return {
    you: { name, email, mobile, salon },
    town: { town },
    nails: { shape, length, colors: picked },
    love: { looks: loved, services: likes },
    social: { instagram },
    inspires: { inspires },
    story: { found, coming },
    contact: {},
  }[key];
};

export const StillStep = ({ step, reward = 'points' }: { step: StepKey; reward?: Reward }) => {
  const at = steps.findIndex((one) => one.key === step);
  return (
    <Still>
      <StepScreen step={steps[at]} a={upTo(at)} set={nothing} reward={reward} />
    </Still>
  );
};
export const StillStart = ({ reward = 'points' }: { reward?: Reward }) => (
  <Still>
    <Start reward={reward} />
  </Still>
);
export const StillEnd = ({ reward = 'points' }: { reward?: Reward }) => (
  <Still>
    <End a={upTo(steps.length - 1)} reward={reward} />
  </Still>
);

export const EveryStep = () => (
  <Board
    title="Every step"
    lead="First the same sign-in as version 1: a mobile number, a code, and an email if they want to add one. Then eight short steps, one topic each. Sam is made up, and so are the accounts. Any step can be skipped, and the two contact boxes start empty."
    legend="are examples. No amount is decided."
  >
    <ul className={p.every}>
      <li>
        <h2>Start</h2>
        <StillStart />
      </li>
      {steps.map((step, i) => (
        <li key={step.key}>
          <h2>
            {i + 1}. {step.title}
          </h2>
          <StillStep step={step.key} />
        </li>
      ))}
      <li>
        <h2>Done</h2>
        <StillEnd />
      </li>
    </ul>
  </Board>
);
