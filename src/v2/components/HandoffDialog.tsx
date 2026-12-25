/**
 * The short screen between any Book link and Meevo (BOOK_INTERSTITIAL in
 * src/data/site.ts). Meevo's page opens on a sign-in box, "Welcome to Meraki
 * Spa Newburyport", with nothing around it, so guests are told first: this is
 * Meraki's secure booking system, and here is what you will do there.
 *
 * Rendered once per page by ShellV2 as a closed <dialog>. src/v2/handoff.ts
 * opens it when a Meevo link is clicked, fills in the salon and the link, and
 * runs the countdown. Without JavaScript the dialog never opens and links go
 * straight to Meevo. Storybook passes `preview` to show it open in place.
 */
import { policies } from '../../data/policies';
import { BOOK_INTERSTITIAL, BOOK_INTERSTITIAL_SECONDS, site } from '../../data/site';
import { locationsV2, type LocationSlug } from '../data/site';
import { PhoneIcon } from './ui';
import { HANDOFF_ID } from './handoffId';
import s from './handoff.module.css';

/** "A credit card is required to hold your booking.", from the published policies. */
const cardHold = policies.find((p) => p.question === 'Reservations')?.answer.split(/(?<=\.)\s+/).find((x) => /card/i.test(x));

export interface HandoffDialogProps {
  /** Storybook: show the screen open, in place, for this salon ('any' = no salon chosen yet). */
  preview?: LocationSlug | 'any';
}

export function HandoffDialog({ preview }: HandoffDialogProps) {
  if (BOOK_INTERSTITIAL === 'off' && !preview) return null;
  const salon = preview && preview !== 'any' ? locationsV2.find((l) => l.slug === preview) : undefined;
  const timed = BOOK_INTERSTITIAL !== 'manual';
  const salons = Object.fromEntries(locationsV2.map((l) => [l.slug, { name: l.name, phone: l.phone, tel: l.tel }]));
  return (
    <dialog
      id={preview ? undefined : HANDOFF_ID}
      className={`${s.dialog} ${preview ? s.preview : ''}`}
      aria-labelledby={preview ? undefined : 'v2-handoff-title'}
      data-handoff=""
      data-salons={JSON.stringify(salons)}
      data-seconds={timed ? BOOK_INTERSTITIAL_SECONDS : 0}
      open={preview ? true : undefined}
    >
      <div className={s.panel}>
        <p className={s.eyebrow}>Next: booking</p>
        <h2 id={preview ? undefined : 'v2-handoff-title'} className={s.title}>
          You’re heading to our <em>booking page</em>
        </h2>
        <p className={s.lead}>
          Meraki takes bookings through Meevo, a secure salon booking system. Its page opens with a sign-in box that says{' '}
          <strong data-handoff-welcome="">“Welcome to Meraki Spa{salon ? ` ${salon.name}` : ''}”</strong>
          <span data-handoff-any="" hidden={Boolean(salon) || undefined}>, with your salon’s name, once you choose one</span>. That’s us.
        </p>
        <ol className={s.steps}>
          <li>
            <strong>Sign in or get started.</strong> Enter your email, or continue with Google or Facebook. First visit? Your email is all it needs to begin.
          </li>
          <li>
            <strong>Pick your service and time.</strong> <span data-handoff-any="" hidden={Boolean(salon) || undefined}>Choose your salon first, then </span>
            <span data-handoff-salon-only="" hidden={!salon || undefined}>Choose </span>a service and a day and time that suit you.
          </li>
          {cardHold && (
            <li>
              <strong>Hold it with a card.</strong> {cardHold}
            </li>
          )}
        </ol>
        <div className={s.actions}>
          <a className={s.continue} href={salon ? salon.bookingUrl : site.bookingUrl} rel="noopener" data-handoff-continue="" data-salon={salon?.slug}>
            Continue to booking
          </a>{' '}
          <button type="button" className={s.stay} data-handoff-stay="">
            Stay on this page
          </button>
        </div>
        {timed && (
          <div className={s.timer} data-handoff-timer="">
            <p aria-live="polite" className={s.timerText}>
              Taking you there in <span data-handoff-count="">{BOOK_INTERSTITIAL_SECONDS}</span> seconds
            </p>
            <span className={s.bar} aria-hidden="true">
              <span className={s.barFill} style={{ animationDuration: `${BOOK_INTERSTITIAL_SECONDS}s` }} />
            </span>
          </div>
        )}
        <p className={s.call} data-handoff-call="" hidden={!salon || undefined}>
          <PhoneIcon />
          <span>
            Rather call? <a href={salon?.tel ?? '#'} data-handoff-tel="">{salon ? `${salon.name} ${salon.phone}` : ''}</a>
          </span>
        </p>
      </div>
    </dialog>
  );
}
