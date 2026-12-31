/** The finished profile, as the client sees it: the next step of the rewards account. */
import { useState, type ReactNode } from 'react';
import { BrandLogo } from '../../../marketing/components/brand';
import { NextVisit, PointsCard, Tabs, sam } from './Account';
import { Ph } from './kit';
import { AskCard, ContactRows } from './PhoneAccount';
import { Hand, Look, Tag, Tick } from './ProfileParts';
import { adds, each, isDone, isFinished, list, steps, type Answers, type StepKey } from './profile';
import { nailWords, OnTheWay, pointsFor, type Reward } from './MakeProfile';
import s from './ideas.module.css';
import p from './profile.module.css';

export function FinishedProfile({
  a,
  reward = 'points',
  connected,
  onEdit,
  onContact,
  onNumber,
  onEmail,
  saved,
  onOut,
  onDelete,
}: {
  a: Answers;
  reward?: Reward;
  connected?: boolean;
  onEdit: (key: StepKey) => void;
  onContact: (change: Partial<Answers>) => void;
  onNumber: () => void;
  onEmail: () => void;
  /** What just happened, read out at the top. */
  saved?: string;
  onOut: () => void;
  onDelete: () => void;
}) {
  const [asking, setAsking] = useState(false);
  const [said, setSaid] = useState('');
  const AddThis = ({ step }: { step: StepKey }) => (
    <button type="button" className={p.addThis} onClick={() => onEdit(step)}>
      <span>{adds[step]}</span>
      {reward === 'points' && !isFinished(step, a) && <Ph>{`+${each}`}</Ph>}
    </button>
  );
  const Why = ({ step }: { step: StepKey }) => (
    <p className={p.why}>
      <strong>{isDone(step, a) ? 'Why we have it' : 'Why we ask'}</strong> {steps.find((one) => one.key === step)!.why}
    </p>
  );
  const Part = ({ step, title, children }: { step: StepKey; title: string; children: ReactNode }) => (
    <section className={p.part}>
      <header>
        <h2>{title}</h2>
        {isDone(step, a) && (
          <button type="button" className={p.back} onClick={() => onEdit(step)}>
            Edit<span className="visually-hidden"> {title.toLowerCase()}</span>
          </button>
        )}
      </header>
      {isDone(step, a) ? children : <AddThis step={step} />}
      <Why step={step} />
    </section>
  );
  /** The name and the salon are both on the first step. */
  const Row = ({ name, value }: { name: string; value: string }) => (
    <div>
      <dt>{name}</dt>
      <dd>{value}</dd>
      <dd>
        <button type="button" className={p.back} onClick={() => onEdit('you')}>
          Change<span className="visually-hidden"> {name.toLowerCase()}</span>
        </button>
      </dd>
    </div>
  );
  return (
    <div className={`${s.screen} ${p.profile}`}>
      <p className={s.top}>
        <BrandLogo />{' '}
        <button type="button" className={p.back} onClick={onOut}>
          Sign out
        </button>
      </p>
      {connected && <Tabs on="Profile" items={['Points', 'Visits', 'Profile']} />}
      <h1 className={p.title} tabIndex={-1}>
        {a.name ? `Hi ${a.name}` : 'Your profile'}
      </h1>
      <p role="status" className={saved ? p.onTheWay : undefined}>
        {saved}
      </p>
      <div className={p.grid}>
        <div className={p.side}>
          {connected ? <PointsCard points={sam.points} name={a.name || 'You'} /> : <AskCard />}
          {pointsFor(reward, a) > 0 && <OnTheWay points={pointsFor(reward, a)} />}
          {connected && <NextVisit as="h2" />}
        </div>
        <div className={p.parts}>
          <Part step="nails" title="Your nails">
            <div className={p.preview}>
              <Hand shape={a.shape || undefined} length={a.length || undefined} colors={a.colors} label={`Your nails: ${nailWords(a)}`} />
            </div>
            <p>
              <strong>{nailWords(a)}</strong>
            </p>
          </Part>
          <Part step="love" title="What you love">
            {a.looks.length > 0 && (
              <ul className={p.saved}>
                {a.looks.map((look) => (
                  <li key={look}>
                    <Look name={look} />
                  </li>
                ))}
              </ul>
            )}
            {a.services.length > 0 && <p>{list(a.services)}</p>}
          </Part>
          <Part step="inspires" title="Whose nails you love">
            <ul className={p.names}>
              {a.inspires.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </Part>
          <Part step="social" title="Instagram and Facebook">
            <p>{[a.instagram, a.facebook].filter(Boolean).join(', ')}</p>
          </Part>
          <Part step="story" title="About you">
            {a.found && <p>Found us: {a.found}</p>}
            {a.coming.length > 0 && <p>Coming up: {list(a.coming)}</p>}
          </Part>
          <Part step="town" title="Your town">
            <p>{a.town}</p>
          </Part>
          <section className={p.part}>
            <header>
              <h2>Your details</h2>
            </header>
            {(a.name || a.salon) && (
              <dl className={p.details}>
                {a.name && <Row name="First name" value={a.name} />}
                {a.salon && <Row name="Favorite salon" value={a.salon} />}
              </dl>
            )}
            {!isDone('you', a) && <AddThis step="you" />}
            <Why step="you" />
            <ContactRows number={a.mobile} email={a.email} onNumber={onNumber} onEmail={onEmail} onRemove={() => onContact({ email: '', byEmail: false })} />
          </section>
          <section className={p.part}>
            <header>
              <h2>Staying in touch</h2>
            </header>
            {a.email && <Tick label="Email me news and offers" checked={a.byEmail} onTick={(byEmail) => onContact({ byEmail })} />}
            <Tick label="Text me news and offers" checked={a.byText} onTick={(byText) => onContact({ byText })} />
          </section>
          <section className={p.part}>
            <header>
              <h2>Birthday month</h2>
              <Tag>Held</Tag>
            </header>
            <p>We don’t ask for this yet.</p>
          </section>
          <section className={p.part}>
            <header>
              <h2>Your information</h2>
            </header>
            <p>This page shows what you’ve added to your profile. Our salon staff can see it too.</p>
            <p>We also count everyone’s answers together to help us plan.</p>
            <div className={p.own}>
              <button type="button" className={p.quiet} onClick={() => setSaid('This is a mock-up, so there’s no file. The real one would hold everything on this page.')}>
                Download
              </button>
              <button type="button" className={p.quiet} onClick={() => setAsking(true)}>
                Delete
              </button>
            </div>
            <p role="status" className={said ? p.problem : undefined}>
              {said}
            </p>
            {asking && (
              <div className={p.sure} role="alertdialog" aria-label="Delete your profile?">
                <p>
                  <strong>Delete your profile?</strong> This deletes everything you’ve added here, including your mobile number{a.email && ' and email'}. Your client record at the
                  salon is separate, so it stays, with your contact details, visits and points.
                </p>
                <div className={p.own}>
                  <button type="button" className={p.quiet} autoFocus onClick={() => setAsking(false)}>
                    Keep it
                  </button>
                  <button type="button" className={p.main} onClick={onDelete}>
                    Delete it
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
