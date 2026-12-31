/** Where the site would invite someone to make a profile. Today's pages, with one draft piece on each. */
import { useEffect } from 'react';
import { BookFlowV2 } from '../../../v2/components/BookFlowV2';
import { BookV2 } from '../../../v2/templates/BookV2';
import { HomeV2 } from '../../../v2/templates/HomeV2';
import { Avatar, Board, Frame, Frames, Phone, Ph, Section, Slot } from './kit';
import { Confirmation } from './Emails';
import { Hand } from './ProfileParts';
import { allPoints } from './profile';
import { RewardsPage } from './Website';
import p from './profile.module.css';

/** Goes to the working steps in this folder. */
const href = './iframe.html?id=dec-31-customer-profile--make-a-profile&viewMode=story';

const Invite = ({ title, line, newTab }: { title: string; line: string; newTab?: boolean }) => (
  <div className={`container ${p.inviteWrap}`} data-draft-piece data-nosnippet>
    <aside className={p.invite} aria-label="Make a profile">
      <Hand shape="Almond" length="Medium" colors={['Teal', 'Milky white', 'Soft pink']} />
      <div>
        <h2>{title}</h2>
        <p>
          {line} <Ph>{`Earn up to ${allPoints} points.`}</Ph>
        </p>
        <a href={href} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}>
          Make a profile
        </a>
      </div>
    </aside>
  </div>
);

export const BookingInvite = () => (
  <>
    <BookV2 flow={<BookFlowV2 initial={{ location: 'lynnfield' }} />} />
    <Slot at="main > :last-child">
      <Invite newTab title="Booked? Tell us what you love" line="Make a profile, and your technician can see what you have in mind." />
    </Slot>
  </>
);
export const RewardsInvite = () => (
  <>
    <RewardsPage />
    <Slot at="section[aria-labelledby='earn']">
      <Invite title="Tell us what you love" line="Make a profile with your nail style, favorite looks and more. You don’t need one to earn points for your visits." />
    </Slot>
  </>
);
/** Beside Gift cards in the top bar, at every width, and first in the phone menu. */
export const HeaderInvite = ({ menu, signedIn }: { menu?: boolean; signedIn?: boolean }) => {
  useEffect(() => {
    if (menu) (document.getElementById('v2-menu') as HTMLElement | null)?.showPopover();
  }, [menu]);
  return (
    <>
      <HomeV2 />
      <Slot at="header a[href*='gift-cards']" where="beforebegin">
        <a href={href} className={p.headLink} data-draft-piece>
          My profile
        </a>
      </Slot>
      <Slot at="#v2-menu details" where="beforebegin">
        <a href={href} className={p.menuLink}>
          <Avatar />
          <span>
            <strong>{signedIn ? 'My profile' : 'Make a profile'}</strong>
            {!signedIn && (
              <>
                <br />
                <Ph>{`Earn up to ${allPoints} points`}</Ph>
              </>
            )}
          </span>
        </a>
      </Slot>
    </>
  );
};

/** The booking email idea, with one more piece under it. */
const EmailInvite = () => (
  <div className={p.emailInvite}>
    <Confirmation />
    <div>
      <Hand shape="Almond" length="Medium" colors={['Teal', 'Milky white', 'Soft pink']} />
      <strong>Tell us what you love before you come in</strong>
      <p>Make a profile, and your technician can see what you have in mind.</p>
      <span>Make a profile</span>
    </div>
  </div>
);

const id = (name: string) => `dec-31-customer-profile--${name}`;

export const WhereItStarts = () => (
  <Board
    title="Where a profile starts"
    lead="A profile is the next step of Client Rewards: a client tells us their style, their town and whose nails they love, and gets something back. These are the places that would invite them."
    legend="are examples. No amount is decided."
  >
    <Section
      title="After booking"
      note="Booking finishes in the booking system, and we haven’t checked if its thank-you page can be changed. So the invitation goes on our own page, where they left from, and in the confirmation email."
    >
      <Frames>
        <Frame name="Booking page" note="At the end, below the Book now button, so it never gets in the way of booking.">
          <Phone id={id('booking-page')} title="Booking page with the profile invitation" />
        </Frame>
        <Frame name="Confirmation email" note="Built on the branded email idea. At the end, after the visit details.">
          <EmailInvite />
        </Frame>
      </Frames>
    </Section>
    <Section title="On the website">
      <Frames>
        <Frame name="Rewards page" note="Right after the ways to earn points.">
          <Phone id={id('rewards-page')} title="Rewards page with the profile invitation" />
        </Frame>
        <Frame name="Header" note="My profile, beside Gift cards, on every page.">
          <Phone id={id('header')} title="Home page with the profile link in the header" top />
        </Frame>
        <Frame name="Menu" note="First in the menu, with the words spelled out.">
          <Phone id={id('menu')} title="The menu with the profile link" top />
        </Frame>
        <Frame name="Menu, signed in" note="The same place, once they have a profile.">
          <Phone id={id('menu-signed-in')} title="The menu when signed in" top />
        </Frame>
      </Frames>
    </Section>
  </Board>
);
