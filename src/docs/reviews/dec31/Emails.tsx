/** Emails and texts as they would arrive. Highlighted words are filled in by the booking system. */
import type { ReactNode } from 'react';
import { getLocation } from '../../../data/locations';
import { BrandLogo } from '../../../marketing/components/brand';
import { Avatar, Fit, NewPicture, Ph } from './kit';
import { example, launchEmail, reminderLine } from './rewards';
import s from './dec31.module.css';

const salon = getLocation('lynnfield')!;
const where = `${salon.street}, ${salon.city}`;
/** An example visit. January 12, 2027 is a Tuesday. */
const visit = { day: 'Tuesday', date: 'Tuesday, January\u00a012', time: '2:00\u00a0PM', service: 'Gel Manicure' };

/** One email: 375 pixels wide on a phone, or in a desktop mail window. */
const Email = ({ subject, preview, wide, children }: { subject: ReactNode; preview: ReactNode; wide?: boolean; children: ReactNode }) => (
  <Fit width={wide ? 720 : 375}>
    <div className={`${s.card} ${s.email}`}>
      <div className={s.inbox}>
        <Avatar />
        <p>
          <strong>Meraki Spa</strong>
          <span className={s.subject}>{subject}</span>
          <span>{preview}</span>
        </p>
      </div>
      <div className={wide ? s.wide : undefined}>
        <div className={s.emailSheet}>{children}</div>
      </div>
    </div>
  </Fit>
);
const Logo = () => (
  <div className={s.emailTop}>
    <BrandLogo />
  </div>
);
const Hi = () => (
  <p>
    Hi <Ph>first name</Ph>,
  </p>
);
const Link = ({ children }: { children: ReactNode }) => <span className={s.emailLink}>{children}</span>;
/** [label](/path/) links, drawn as links: a mock-up of an email goes nowhere. */
const Linked = ({ text }: { text: string }) => text.split(/\[([^\]]+)\]\([^)]+\)/).map((part, i) => (i % 2 ? <Link key={i}>{part}</Link> : part));
const Marketing = () => (
  <div className={s.emailFoot}>
    <p>
      Meraki Spa, {where}, {salon.region} {salon.postalCode}
    </p>
    <p>
      <Link>Unsubscribe</Link>
    </p>
  </div>
);

/* ── Client Rewards ────────────────────────────────────── */

export const LaunchEmail = ({ wide }: { wide?: boolean }) => (
  <Email subject={launchEmail.subject} preview={launchEmail.preview} wide={wide}>
    <Logo />
    <div className={s.banner}>
      <NewPicture art="banner" />
      <p>
        300 points
        <br />= $30 off
      </p>
    </div>
    <div className={s.emailBody}>
      <Hi />
      {launchEmail.body.map((p) => (
        <p key={p}>
          <Linked text={p} />
        </p>
      ))}
      <span className={s.cta}>{launchEmail.button}</span>
    </div>
    <Marketing />
  </Email>
);

/** Not possible today: messages have no field for points. */
export const BalanceIdea = () => (
  <Email subject={<Ph>Your points at Meraki Spa</Ph>} preview={<Ph>Wording to come</Ph>}>
    <Logo />
    <div className={s.emailBand}>
      <p>
        <Ph>Your points</Ph>
      </p>
      <p className={s.pts}>{example}</p>
      <p>Example balance</p>
    </div>
  </Email>
);

/* ── Booking emails ────────────────────────────────────── */

const Visit = ({ tomorrow, withWhom, address = true }: { tomorrow?: boolean; withWhom?: boolean; address?: boolean }) => (
  <div className={s.visit}>
    <strong>
      {tomorrow && 'Tomorrow, '}
      <Ph>{visit.date}</Ph>
      {tomorrow ? ', at ' : ' at '}
      <Ph>{visit.time}</Ph>
    </strong>
    <p>
      <Ph>{visit.service}</Ph>
      {withWhom && (
        <>
          {' '}
          with <Ph>technician’s name</Ph>
        </>
      )}
    </p>
    <p>
      Meraki Spa <Ph>{salon.city}</Ph>
      {address && (
        <>
          , <Ph>{where}</Ph>
        </>
      )}
    </p>
  </div>
);
const Tel = () => (
  <Link>
    <Ph>{salon.phone}</Ph>
  </Link>
);
const Policy = () => (
  <p>
    <Link>Read our cancellation policy</Link>
  </p>
);

export const Confirmation = ({ wide }: { wide?: boolean }) => (
  <Email
    wide={wide}
    subject={
      <>
        You’re booked at Meraki Spa <Ph>{salon.city}</Ph>
      </>
    }
    preview={
      <Ph>
        {visit.date} at {visit.time}
      </Ph>
    }
  >
    <Logo />
    <div className={s.emailBody}>
      <Hi />
      <p>You’re booked. Here are your details.</p>
      <Visit withWhom />
      <span className={`${s.cta} ${s.teal}`}>Get directions</span>
      <p>Please arrive at least 15 minutes early, so there is time to check in.</p>
      <div className={s.policy}>
        <strong>Need to change or cancel?</strong>
        <p>
          Call us at <Tel /> or email <Link>info@merakispainc.com</Link> as early as you can. Cancellations with less than 12 hours notice and no-shows may be charged 50% of the
          service.
        </p>
        <Policy />
      </div>
    </div>
  </Email>
);

export const Reminder = ({ wide, rewards }: { wide?: boolean; rewards?: boolean }) => (
  <Email
    wide={wide}
    subject={
      <>
        Your Meraki Spa appointment is <Ph>{visit.day}</Ph> at <Ph>{visit.time}</Ph>
      </>
    }
    preview={
      <>
        Meraki Spa <Ph>{salon.city}</Ph>, <Ph>{where}</Ph>
      </>
    }
  >
    <Logo />
    <div className={s.emailBody}>
      <Hi />
      <p>We’re looking forward to seeing you.</p>
      <Visit />
      <span className={`${s.cta} ${s.teal}`}>Confirm my appointment</span>
      <p>Please arrive at least 15 minutes early.</p>
      <div className={s.policy}>
        <strong>Need to change or cancel?</strong>
        <p>
          Call us at <Tel /> as early as you can.
        </p>
        <Policy />
      </div>
      {rewards && (
        <p className={s.pointsLine}>
          <span>
            <Linked text={reminderLine.text} /> <Link>{reminderLine.link}</Link>
          </span>
        </p>
      )}
    </div>
  </Email>
);

/** `call`: what the email says if it cannot confirm a booking. */
export const FollowUpA = ({ wide, call }: { wide?: boolean; call?: boolean }) => (
  <Email
    wide={wide}
    subject={
      <>
        Please confirm your appointment tomorrow at <Ph>{visit.time}</Ph>
      </>
    }
    preview={
      <>
        Meraki Spa <Ph>{salon.city}</Ph>
      </>
    }
  >
    <Logo />
    <div className={s.emailBody}>
      <Hi />
      {!call && <p>Please confirm your appointment.</p>}
      <Visit tomorrow address={false} />
      {call ? <span className={`${s.cta} ${s.teal}`}>Please call us at {salon.phone} to confirm.</span> : <span className={`${s.cta} ${s.teal}`}>Confirm my appointment</span>}
      <p>
        Need to change or cancel? Call us at <Tel /> as early as you can.
      </p>
      <Policy />
    </div>
  </Email>
);

export const FollowUpB = ({ wide }: { wide?: boolean }) => (
  <Email
    wide={wide}
    subject={
      <>
        Are we still seeing you tomorrow at <Ph>{visit.time}</Ph>?
      </>
    }
    preview="Let us know either way."
  >
    <Logo />
    <div className={s.emailBody}>
      <Hi />
      <p>
        We have you down for tomorrow at <Ph>{visit.time}</Ph> in <Ph>{salon.city}</Ph>, for your <Ph>{visit.service}</Ph>. Can you still make it?
      </p>
      <span className={`${s.cta} ${s.teal}`}>Yes, I’ll be there</span>
      <p>
        If something has come up, please call us at <Tel /> as early as you can, and we’ll help you find another time.
      </p>
      <p>
        Thank you,
        <br />
        The front desk at Meraki Spa <Ph>{salon.city}</Ph>
      </p>
      <Link>Our cancellation policy</Link>
    </div>
  </Email>
);

export const TextMessage = ({ children }: { children: string }) => (
  <Fit>
    <div className={`${s.card} ${s.text}`}>
      <p className={s.textTop}>
        <Avatar /> <strong>Meraki Spa</strong>
      </p>
      <p className={s.bubble}>{children}</p>
    </div>
  </Fit>
);
