/**
 * A client account with a phone number and nothing else (Dec 31, 2026). The number is the only way to sign in.
 * A mock-up: no sign-in service, no texts, nothing saved. The code screen takes any six digits.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BrandLogo } from '../../../marketing/components/brand';
import { url } from '../../../lib/asset';
import { NextVisit, PointsCard, Tabs, sam } from './Account';
import { Avatar, Board, Frame, Frames, Nails, Ph, Phone, Section, Slot } from './kit';
import { Field, PolicyLink, Still, Tag, Tick } from './ProfileParts';
import { everyVisit, program } from './rewards';
import { RewardsPage } from './Website';
import s from './ideas.module.css';
import a from './account.module.css';
import p from './profile.module.css';

type Heading = 'h1' | 'h2' | 'h3';
const nothing = () => {};
export const samNumber = '(555)\u00a0555-0142';
const newNumber = '(555)\u00a0555-0187';
const samEmail = 'sam@example.com';
export const connection = 'Needs a connection to the booking system';

const digits = (text: string) => text.replace(/\D/g, '').replace(/^1(?=\d{10})/, '');
const asPhone = (text: string) => {
  const d = digits(text);
  return d.length === 10 ? `(${d.slice(0, 3)})\u00a0${d.slice(3, 6)}-${d.slice(6)}` : text;
};

/** What the email is for isn't decided, so the mark goes wherever the words do. */
export const EmailUse = () => (
  <>
    For receipts and messages about your appointments <Tag>To confirm</Tag>
  </>
);

/** Typing clears the message. */
const fix = (set: (text: string) => void, setProblem: (text: string) => void) => (text: string) => {
  setProblem('');
  set(text);
};

const Head = ({ as: H = 'h3', title, children }: { as?: Heading; title: ReactNode; children?: ReactNode }) => (
  <header className={p.head}>
    <H className={p.title} tabIndex={-1}>
      {title}
    </H>
    {children}
  </header>
);
const Problem = ({ children }: { children?: string }) => (
  <p role="alert" className={children ? p.problem : undefined}>
    {children}
  </p>
);
const Link = ({ children, onClick = nothing }: { children: ReactNode; onClick?: () => void }) => (
  <button type="button" className={p.back} onClick={onClick}>
    {children}
  </button>
);
const TopBack = ({ onBack }: { onBack?: () => void }) => (
  <p className={s.top}>
    <Link onClick={onBack}>Back</Link>
    <BrandLogo />
  </p>
);
const salons = [
  ['Lynnfield', '(781) 502-1994'],
  ['Newburyport', '(978) 255-1179'],
];
const CallSalons = () => (
  <div className={p.calls}>
    {salons.map(([salon, phone]) => (
      <a key={salon} className={p.quiet} href={`tel:+1${digits(phone)}`}>
        <span>
          Call {salon},<br />
          {phone}
        </span>
      </a>
    ))}
  </div>
);

/* ── The number and the code ───────────────────────────── */

/** One field and one button. */
const NumberForm = ({
  label = 'Mobile number',
  hint = 'We’ll text you a code to sign in.',
  start = '',
  onSend = nothing,
}: {
  label?: string;
  hint?: string;
  start?: string;
  onSend?: (number: string) => void;
}) => {
  const [number, setNumber] = useState(start);
  const [problem, setProblem] = useState('');
  return (
    <form
      className={p.ask}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (digits(number).length !== 10) return setProblem('Check your number. It needs 10 digits.');
        onSend(asPhone(number));
      }}
    >
      <Field label={label} type="tel" value={number} onText={fix(setNumber, setProblem)} hint={hint} />
      <Problem>{problem}</Problem>
      <button type="submit" className={p.main}>
        Send my code
      </button>
    </form>
  );
};
const NoMarketing = () => <p className={p.fine}>Signing in doesn’t sign you up for marketing texts.</p>;

const NumberScreen = ({
  as,
  connected,
  onSend,
  onBack,
  onLost,
}: {
  as?: Heading;
  connected?: boolean;
  onSend?: (number: string) => void;
  onBack?: () => void;
  onLost?: () => void;
}) => (
  <>
    {onBack ? <TopBack onBack={onBack} /> : <BrandLogo />}
    <Head as={as} title="My Meraki">
      {connected && <p>Your points and visits in one place.</p>}
    </Head>
    <NumberForm start={onSend ? '' : samNumber} onSend={onSend} />
    <NoMarketing />
    <div className={p.links}>
      <Link onClick={onLost}>Lost your old number?</Link>
      <PolicyLink>Read our privacy policy</PolicyLink>
    </div>
  </>
);

const CodeScreen = ({
  as,
  number = samNumber,
  button = 'Sign in',
  current,
  onDone,
  onOther,
}: {
  as?: Heading;
  number?: string;
  button?: string;
  /** The code goes to the number they have now, so there's no other number to use. */
  current?: boolean;
  onDone?: () => void;
  onOther?: () => void;
}) => {
  const [code, setCode] = useState(onDone ? '' : '482915');
  const [said, setSaid] = useState('');
  const [problem, setProblem] = useState('');
  return (
    <>
      <BrandLogo />
      <Head as={as} title="Enter your code">
        <p>We sent it to {number}.</p>
      </Head>
      <form
        className={p.ask}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (code.length !== 6) return setProblem('That code didn’t work. Check it, or send a new one.');
          onDone?.();
        }}
      >
        <div className={p.codeField}>
          <Field label="Code" numeric value={code} onText={fix((text) => setCode(text.replace(/\D/g, '').slice(0, 6)), setProblem)} />
        </div>
        <Problem>{problem}</Problem>
        <button type="submit" className={p.main}>
          {button}
        </button>
      </form>
      <p>{current ? 'No code? Send a new one.' : 'No code? Check the number, or send a new one.'}</p>
      <div className={p.links}>
        <Link
          onClick={() => {
            setProblem('');
            setSaid('We sent a new code.');
          }}
        >
          Send a new code
        </Link>
        <Link onClick={onOther}>{current ? 'I don’t have that number anymore' : 'Use a different number'}</Link>
      </div>
      <p role="status">{said}</p>
    </>
  );
};

/** First sign-in only. */
const AgeScreen = ({ as, onDone }: { as?: Heading; onDone?: () => void }) => {
  const [adult, setAdult] = useState(!onDone);
  const [asked, setAsked] = useState(false);
  return (
    <>
      <BrandLogo />
      <Head as={as} title="Are you 18 or older?" />
      <Tick
        label={
          <>
            I’m 18 or older <Tag>To confirm</Tag>
          </>
        }
        checked={adult}
        onTick={setAdult}
      />
      <Problem>{asked && !adult ? 'Please check the box to continue. Accounts are for clients 18 and over.' : undefined}</Problem>
      <button
        type="button"
        className={p.main}
        onClick={() => {
          setAsked(true);
          if (adult) onDone?.();
        }}
      >
        Continue
      </button>
    </>
  );
};

export const EmailScreen = ({ as, email = '', onSave = nothing, onSkip }: { as?: Heading; email?: string; onSave?: (email: string) => void; onSkip?: () => void }) => {
  const [typed, setTyped] = useState(email);
  const [problem, setProblem] = useState('');
  return (
    <>
      <BrandLogo />
      <Head as={as} title="What’s your email?">
        <p>
          We’ll use it for receipts and messages about your appointments. <Tag>To confirm</Tag>
        </p>
      </Head>
      <form
        className={p.ask}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!/^\S+@\S+\.\S+$/.test(typed)) return setProblem('Check your email address.');
          onSave(typed);
        }}
      >
        <Field label="Email" type="email" value={typed} onText={fix(setTyped, setProblem)} hint="You’ll still sign in with your mobile number." />
        <Problem>{problem}</Problem>
        <button type="submit" className={p.main}>
          Save
        </button>
      </form>
      <Link onClick={onSkip}>{email ? 'Cancel' : 'Skip'}</Link>
    </>
  );
};

const LostScreen = ({ as, onBack }: { as?: Heading; onBack?: () => void }) => (
  <>
    <TopBack onBack={onBack} />
    <Head as={as} title="Lost your old number?">
      <p>Call or visit your salon, and we’ll help you change it. We’ll check that it’s you first.</p>
    </Head>
    <CallSalons />
    <p className={p.fine}>We can’t use your email to sign you in.</p>
  </>
);

/** A new screen starts at the top, with the heading read out. */
function useFocus(view: string) {
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(view);
  useEffect(() => {
    if (first.current === view) return;
    first.current = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
    box.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [view]);
  return box;
}

export interface Person {
  mobile: string;
  email: string;
}
/** The same way in for both versions: number, code, then two short questions the first time. */
export function SignIn({
  onIn,
  onBack,
  start,
  known,
  connected,
}: {
  onIn: (person: Person) => void;
  onBack?: () => void;
  start?: string;
  known?: (mobile: string) => Person | undefined;
  connected?: boolean;
}) {
  const [mobile, setMobile] = useState(start ?? '');
  const back = known?.(mobile);
  const [view, setView] = useState<'number' | 'code' | 'age' | 'email' | 'lost'>(start ? 'code' : 'number');
  const box = useFocus(view);
  return (
    <div ref={box} className={p.login}>
      {view === 'number' && (
        <NumberScreen
          as="h1"
          connected={connected}
          onBack={onBack}
          onLost={() => setView('lost')}
          onSend={(typed) => {
            setMobile(typed);
            setView('code');
          }}
        />
      )}
      {view === 'code' && <CodeScreen as="h1" number={mobile} onDone={() => (back ? onIn(back) : setView('age'))} onOther={() => setView('number')} />}
      {view === 'age' && <AgeScreen as="h1" onDone={() => setView('email')} />}
      {view === 'email' && <EmailScreen as="h1" onSave={(email) => onIn({ mobile, email })} onSkip={() => onIn({ mobile, email: '' })} />}
      {view === 'lost' && <LostScreen as="h1" onBack={() => setView('number')} />}
    </div>
  );
}

/* ── After they're in ──────────────────────────────────── */

const Top = ({ onOut }: { onOut?: () => void }) => (
  <p className={s.top}>
    <BrandLogo /> <Link onClick={onOut}>Sign out</Link>
  </p>
);
const Book = () => (
  <div className={p.bookNow}>
    <a className={p.book} href={url('/book/')} target="_blank" rel="noopener">
      Book now
    </a>
    <p className={p.fine}>Online booking has its own sign-in.</p>
  </div>
);
const Row = ({ children, onClick = nothing, add }: { children: ReactNode; onClick?: () => void; add?: boolean }) => (
  <button type="button" className={add ? p.addThis : p.row} onClick={onClick}>
    <span>{children}</span>
    <span aria-hidden="true">{add ? '+' : '›'}</span>
  </button>
);
const AddEmail = ({ onClick }: { onClick?: () => void }) => (
  <Row add onClick={onClick}>
    Add your email
    <small className={p.use}>
      <EmailUse />
    </small>
  </Row>
);

type Go = (view: View) => void;
/** The card without a balance. Never 0: a client with 180 points would think they'd lost them. */
export const AskCard = () => (
  <div className={a.card} data-tone="deep">
    <span className={a.cardSwan} aria-hidden="true">
      <Avatar />
    </span>
    <p className={a.cardTop}>
      <BrandLogo />
      <span>{program.name}</span>
    </p>
    <p className={p.askCard}>Ask at the front desk to see your points.</p>
  </div>
);

const Home = ({
  as,
  connected,
  shared,
  email,
  said,
  onOut,
  go = nothing,
}: {
  as?: Heading;
  connected?: boolean;
  shared?: boolean;
  email?: string;
  said?: string;
  onOut?: () => void;
  go?: Go;
}) => (
  <>
    <Top onOut={onOut} />
    {connected && <Tabs on="Points" items={['Points', 'Visits']} />}
    <Head as={as} title={connected ? `Hi ${sam.name}` : 'Your account'} />
    <p role="status" className={said ? p.onTheWay : undefined}>
      {said}
    </p>
    {shared && <p className={p.onTheWay}>More than one client uses this number, so we can’t show points or visits here. The front desk can tell you.</p>}
    {connected && (
      <>
        <PointsCard />
        <NextVisit as={as === 'h1' ? 'h2' : 'h4'} />
      </>
    )}
    {!connected && !shared && (
      <>
        <AskCard />
        <div className={p.how}>
          <strong>How points work</strong>
          <Nails points={30} row />
          <p>
            <b>30 points</b> {everyVisit.label.toLowerCase()}.
          </p>
          <p>
            <b>300 points</b> is $30 off.
          </p>
        </div>
      </>
    )}
    <Book />
    {!email && <AddEmail onClick={() => go('email')} />}
    <Row onClick={() => go('details')}>Your details</Row>
  </>
);

/** The number and the email, each with a way to change it. Shared with the customer profile. */
export const ContactRows = ({
  number,
  email,
  onNumber,
  onEmail,
  onRemove,
}: {
  number: string;
  email?: string;
  onNumber?: () => void;
  onEmail?: () => void;
  onRemove?: () => void;
}) => {
  const box = useRef<HTMLDivElement>(null);
  const removed = useRef(false);
  /** The Remove button has just gone, so the keyboard moves to what took its place. */
  useEffect(() => {
    if (!email && removed.current) box.current?.querySelector<HTMLElement>(':scope > button')?.focus();
    removed.current = false;
  }, [email]);
  return (
    <div ref={box} className={p.contactRows}>
      <dl className={p.details}>
        <div>
          <dt>Mobile number</dt>
          <dd>
            {number}
            <small>This is how you sign in.</small>
          </dd>
          <dd>
            <Link onClick={onNumber}>
              Change<span className="visually-hidden"> mobile number</span>
            </Link>
          </dd>
        </div>
        {email && (
          <div>
            <dt>Email</dt>
            <dd>
              {email}
              <small>
                <EmailUse />
              </small>
              <small>You can’t sign in with it.</small>
            </dd>
            <dd className={p.two}>
              <Link onClick={onEmail}>
                Change<span className="visually-hidden"> email</span>
              </Link>
              <Link
                onClick={() => {
                  removed.current = true;
                  onRemove?.();
                }}
              >
                Remove<span className="visually-hidden"> email</span>
              </Link>
            </dd>
          </div>
        )}
      </dl>
      {!email && <AddEmail onClick={onEmail} />}
    </div>
  );
};

const Details = ({
  as,
  number = samNumber,
  email,
  onOut,
  onRemove,
  go = nothing,
}: {
  as?: Heading;
  number?: string;
  email?: string;
  onOut?: () => void;
  onRemove?: () => void;
  go?: Go;
}) => (
  <>
    <TopBack onBack={() => go('home')} />
    <Head as={as} title="Your details" />
    <ContactRows number={number} email={email} onNumber={() => go('change')} onEmail={() => go('email')} onRemove={onRemove} />
    <PolicyLink>Read our privacy policy</PolicyLink>
    <button type="button" className={p.quiet} onClick={onOut}>
      Sign out
    </button>
    <Link onClick={() => go('delete')}>Delete my account</Link>
  </>
);

/* Changing the number: a code to the old one first, then a code to the new one. */
const ChangeOld = ({ as, number = samNumber, onSend, onBack, onLost }: { as?: Heading; number?: string; onSend?: () => void; onBack?: () => void; onLost?: () => void }) => (
  <>
    <TopBack onBack={onBack} />
    <Head as={as} title="Change your mobile number">
      <p>
        First, we’ll text a code to your current number, {number}. <Tag>To confirm</Tag>
      </p>
    </Head>
    <button type="button" className={p.main} onClick={onSend}>
      Send my code
    </button>
    <Link onClick={onLost}>I don’t have that number anymore</Link>
  </>
);
const ChangeNew = ({ as, onSend, onBack }: { as?: Heading; onSend?: (number: string) => void; onBack?: () => void }) => (
  <>
    <TopBack onBack={onBack} />
    <Head as={as} title="Change your mobile number" />
    <NumberForm label="New mobile number" hint="We’ll text a code to this number too." start={onSend ? '' : newNumber} onSend={onSend} />
  </>
);
const changed = (number: string) => `Your number is changed. Use ${number} to sign in from now on.`;
const TellSalon = () => <p>Please tell your salon too, so your appointment texts go to your new number.</p>;
const Changed = ({ as, number = newNumber, onBack }: { as?: Heading; number?: string; onBack?: () => void }) => (
  <>
    <TopBack onBack={onBack} />
    <Head as={as} title="Change your mobile number" />
    <p role="status" className={p.onTheWay}>
      {changed(number)}
    </p>
    <TellSalon />
  </>
);

/** The whole change, start to finish. Shared by both versions of the account. */
export function ChangeNumber({ number, onChange, onBack }: { number: string; onChange: (number: string) => void; onBack: () => void }) {
  const [view, setView] = useState<'old' | 'old-code' | 'new' | 'new-code' | 'changed' | 'lost'>('old');
  const [next, setNext] = useState('');
  const box = useFocus(view);
  return (
    <div ref={box} className={p.login} key={view}>
      {view === 'old' && <ChangeOld as="h1" number={number} onBack={onBack} onLost={() => setView('lost')} onSend={() => setView('old-code')} />}
      {view === 'old-code' && <CodeScreen as="h1" number={number} button="Continue" current onDone={() => setView('new')} onOther={() => setView('lost')} />}
      {view === 'new' && (
        <ChangeNew
          as="h1"
          onBack={onBack}
          onSend={(typed) => {
            setNext(typed);
            setView('new-code');
          }}
        />
      )}
      {view === 'new-code' && (
        <CodeScreen
          as="h1"
          number={next}
          button="Change my number"
          onDone={() => {
            onChange(next);
            setView('changed');
          }}
          onOther={() => setView('new')}
        />
      )}
      {view === 'changed' && <Changed as="h1" number={number} onBack={onBack} />}
      {view === 'lost' && <LostScreen as="h1" onBack={() => setView('old')} />}
    </div>
  );
}

const deleteLine = (email?: string) =>
  `This deletes your mobile number${email ? ' and email' : ''} from your website account. Your client record at the salon is separate, so it stays, with your contact details, visits and points.`;
const Delete = ({ as, email, onKeep, onDelete }: { as?: Heading; email?: string; onKeep?: () => void; onDelete?: () => void }) => (
  <>
    <BrandLogo />
    <Head as={as} title="Delete your account?">
      <p>{deleteLine(email)}</p>
    </Head>
    <button type="button" className={p.main} onClick={onKeep}>
      Keep it
    </button>
    <button type="button" className={p.quiet} onClick={onDelete}>
      Delete it
    </button>
  </>
);
export const Gone = ({ as, title = 'Your account is deleted.' }: { as?: Heading; title?: string }) => (
  <>
    <BrandLogo />
    <Head as={as} title={title}>
      <p>You can still book, visit us and earn points.</p>
    </Head>
  </>
);
export const Out = ({ as, onAgain }: { as?: Heading; onAgain?: () => void }) => (
  <>
    <BrandLogo />
    <Head as={as} title="You’re signed out." />
    <button type="button" className={p.main} onClick={onAgain}>
      Sign in again
    </button>
  </>
);

const Missing = () => (
  <>
    <Top />
    <Head title="We couldn’t find your visits">
      <p>You’re signed in, but we don’t have this number on file at our salons.</p>
    </Head>
    <p>Been to Meraki before? Ask the front desk to check the number we have for you.</p>
    <CallSalons />
    <p>New here? Book your first visit.</p>
    <Book />
  </>
);
/** Only an idea, still to decide. */
const OneMore = () => (
  <>
    <BrandLogo />
    <Head title="One more step" />
    <p className={p.field}>
      <strong>
        <Ph>Detail, not chosen yet</Ph>
      </strong>
      <span className={p.emptyField} />
    </p>
    <button type="button" className={p.main}>
      Continue
    </button>
  </>
);

/* ── The working version ───────────────────────────────── */

type View = 'page' | 'signin' | 'email' | 'home' | 'details' | 'change' | 'lost' | 'delete' | 'gone' | 'out';

/** Between the opening and the rules, on the draft rewards page. It can't go up before the account shows points. */
export const RewardsWithLogin = ({ onSend, onLost }: { onSend?: (number: string) => void; onLost?: () => void }) => (
  <>
    <RewardsPage withAccount />
    <Slot at="section[aria-label='300 points = $30 off']" where="beforebegin">
      <div className={`container ${p.inviteWrap}`} data-draft-piece data-nosnippet>
        <section className={p.loginPanel} aria-labelledby="sign-in">
          <div>
            <h2 id="sign-in">See your points online</h2>
            <p>Sign in with your mobile number to see your points and visits. There’s no password.</p>
            <p>You don’t need an account to earn points.</p>
            <Tag>{connection}</Tag>
          </div>
          <div>
            <NumberForm onSend={onSend} />
            <NoMarketing />
            <div className={p.links}>
              <Link onClick={onLost}>Lost your old number?</Link>
              <PolicyLink>Read our privacy policy</PolicyLink>
            </div>
          </div>
        </section>
      </div>
    </Slot>
  </>
);

export function PhoneAccount() {
  const [view, setView] = useState<View>('page');
  const [typed, setTyped] = useState('');
  const [me, setMe] = useState<Person>();
  const [said, setSaid] = useState('');
  const [connected, setConnected] = useState(false);
  const box = useFocus(view);
  const go: Go = (to) => {
    setSaid('');
    setView(to);
  };
  if (view === 'page') {
    return (
      <div ref={box}>
        <RewardsWithLogin
          onSend={(number) => {
            setTyped(number);
            go('signin');
          }}
          onLost={() => go('lost')}
        />
      </div>
    );
  }
  const out = () => go('out');
  return (
    <main className={`v2 ${p.stage}`} ref={box}>
      <div className={`${s.screen} ${p.flow}`} key={view}>
        {view === 'signin' && (
          <SignIn
            start={typed}
            known={(mobile) => (me?.mobile === mobile ? me : undefined)}
            connected={connected}
            onIn={(person) => {
              setMe(person);
              setView('home');
              setSaid(person.email && !me ? 'Your email is saved.' : '');
            }}
          />
        )}
        {view === 'home' && <Home as="h1" connected={connected} email={me?.email} said={said} onOut={out} go={go} />}
        {view === 'email' && (
          <EmailScreen
            as="h1"
            email={me?.email}
            onSave={(email) => {
              setMe({ ...me!, email });
              setView('home');
              setSaid('Your email is saved.');
            }}
            onSkip={() => go('home')}
          />
        )}
        {view === 'details' && <Details as="h1" number={me?.mobile} email={me?.email} onOut={out} onRemove={() => setMe({ ...me!, email: '' })} go={go} />}
        {view === 'change' && me && <ChangeNumber number={me.mobile} onChange={(mobile) => setMe({ ...me, mobile })} onBack={() => go('details')} />}
        {view === 'lost' && <LostScreen as="h1" onBack={() => go('page')} />}
        {view === 'delete' && (
          <Delete
            as="h1"
            email={me?.email}
            onKeep={() => go('details')}
            onDelete={() => {
              setMe(undefined);
              setConnected(false);
              go('gone');
            }}
          />
        )}
        {view === 'gone' && <Gone as="h1" />}
        {view === 'out' && (
          <Out
            as="h1"
            onAgain={() => {
              setTyped('');
              go('signin');
            }}
          />
        )}
      </div>
      <div className={p.mock}>
        <p>{view === 'signin' || view === 'change' ? 'A mock-up. No text is sent: type any six digits.' : 'A mock-up. Nothing you type is saved or sent.'}</p>
        {view === 'home' && (
          <p className={p.mockSwitch} role="group" aria-label="Which version of the account">
            {[false, true].map((on) => (
              <button key={String(on)} type="button" aria-pressed={connected === on} onClick={() => setConnected(on)}>
                {on ? 'Connected later' : 'Phone number only'}
              </button>
            ))}
          </p>
        )}
        {connected && view === 'home' && <Tag>{connection}</Tag>}
        {view === 'gone' && (
          <p className={p.mockSwitch}>
            <button type="button" onClick={() => go('page')}>
              Start again
            </button>
          </p>
        )}
      </div>
    </main>
  );
}

/* ── Every screen, side by side ────────────────────────── */

export const StillLogin = () => (
  <Still>
    <NumberScreen />
  </Still>
);

const messages: [string, ReactNode][] = [
  ['The text we send', "Meraki Spa: 482915 is your sign-in code. Don't share it with anyone."],
  ['Number too short or too long', 'Check your number. It needs 10 digits.'],
  ['The text can’t be sent', 'We couldn’t text that number. Check that it’s a mobile number, or call your salon.'],
  ['Wrong code', 'That code didn’t work. Check it, or send a new one.'],
  ['Old code', 'That code has expired. Send a new one.'],
  [
    'Too many tries',
    <>
      Too many tries. Wait <Ph>10</Ph> minutes, then send a new code.
    </>,
  ],
  ['One more step, no match', 'That doesn’t match what we have. Try again, or call or visit your salon.'],
  ['One more step, too many tries', 'Too many tries. Call or visit your salon.'],
  ['The new number already has an account', 'This number already has an account. Call your salon, and we’ll help.'],
  ['Points didn’t load, once connected', 'We can’t show your points right now. The front desk can tell you.'],
];

const id = (name: string) => `dec-31-customer-profile--${name}`;
const screen = (children: ReactNode) => <Still>{children}</Still>;

export const EveryScreen = () => (
  <Board
    title="An account with just a phone number"
    lead="The number is the only way to sign in. We ask for an email once, after they’re in, and they can skip it. A phone number alone tells us nothing about a client’s hometown, their Instagram or who they follow."
    legend="are placeholders, or still to be confirmed."
  >
    <Section title="The way in">
      <Frames>
        <Frame name="1. Rewards page" note="Only once the account can show points" mark={connection} tone="wait">
          <Phone id={id('phone-only-rewards')} title="Rewards page with the mobile number field" height={760} />
        </Frame>
        <Frame name="2. The number" note="One field and one button">
          {screen(<NumberScreen />)}
        </Frame>
        <Frame name="3. The code" note="Clients who’ve been here before go straight to their account">
          {screen(<CodeScreen />)}
        </Frame>
        <Frame name="4. Age, first time only" note="Before anything is saved">
          {screen(<AgeScreen />)}
        </Frame>
        <Frame name="5. Email, first time only" note="Skip works right away. Giving it isn’t a yes to marketing">
          {screen(<EmailScreen />)}
        </Frame>
      </Frames>
    </Section>
    <Section title="Their account">
      <Frames>
        <Frame name="A. Phone number only" note="Not connected to the booking system, so no balance, visits or name" mark="What we’d have at the start">
          {screen(<Home />)}
        </Frame>
        <Frame name="B. Connected later" note="Sam is made up" mark={connection} tone="wait">
          {screen(<Home connected email={samEmail} />)}
        </Frame>
        <Frame name="Your details" note="One signs you in. The other doesn’t">
          {screen(<Details email={samEmail} />)}
        </Frame>
      </Frames>
    </Section>
    <Section title="A new number">
      <Frames>
        <Frame name="1. They still have the old phone" note="A code to the old number first">
          {screen(<ChangeOld />)}
        </Frame>
        <Frame name="2. The new number" note="Then a code to the new one">
          {screen(<ChangeNew />)}
        </Frame>
        <Frame name="3. Changed" note="The last line stays until the booking system changes too">
          {screen(<Changed />)}
        </Frame>
        <Frame name="They lost the old number" mark="To decide" tone="wait">
          {screen(<LostScreen />)}
        </Frame>
      </Frames>
    </Section>
    <Section title="When something doesn’t match">
      <Frames>
        <Frame name="We don’t have this number" mark={connection} tone="wait">
          {screen(<Missing />)}
        </Frame>
        <Frame name="Two people, one number" note="A parent and an adult child, for example" mark="To decide" tone="wait">
          {screen(<Home shared email={samEmail} />)}
        </Frame>
        <Frame name="One more step" mark="To decide" tone="wait">
          {screen(<OneMore />)}
        </Frame>
      </Frames>
    </Section>
    <Section title="Leaving">
      <Frames>
        <Frame name="Sign out">{screen(<Out />)}</Frame>
        <Frame name="Delete my account" note="From Your details">
          {screen(<Delete email={samEmail} />)}
        </Frame>
        <Frame name="After deleting">{screen(<Gone />)}</Frame>
      </Frames>
    </Section>
    <Section title="The other messages">
      <dl className={p.messages}>
        {messages.map(([when, words]) => (
          <div key={when}>
            <dt>{when}</dt>
            <dd>{words}</dd>
          </div>
        ))}
      </dl>
    </Section>
  </Board>
);
