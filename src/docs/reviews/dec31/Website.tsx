/** Client Rewards on the website: the draft page, and the pieces that point to it from today's pages. */
import type { ReactNode } from 'react';
import { url } from '../../../lib/asset';
import { Accent } from '../../../lib/Accent';
import { BookFlowV2 } from '../../../v2/components/BookFlowV2';
import { ShellV2 } from '../../../v2/components/ShellV2';
import { BookButton, Rich, SectionIntro } from '../../../v2/components/ui';
import { BookV2 } from '../../../v2/templates/BookV2';
import { FaqList, FaqsV2 } from '../../../v2/templates/FaqsV2';
import { GiftCardsV2 } from '../../../v2/templates/GiftCardsV2';
import { HomeV2 } from '../../../v2/templates/HomeV2';
import { ServicesIndexV2 } from '../../../v2/templates/ServicesIndexV2';
import c from '../../../v2/templates/company.module.css';
import { Check, Nails, NewPicture, Ph, Slot, type NewArt } from './kit';
import { bonuses, everyVisit, howToUse, notes, openFaqs, program, rewardsFaqs, smallPrint, strip, type Way } from './rewards';
import s from './dec31.module.css';

const cards: { art: NewArt; ways: Way[] }[] = [
  { art: 'friend', ways: [bonuses.friend] },
  { art: 'tryNew', ways: [bonuses.tryNew] },
  { art: 'rebook', ways: [bonuses.rebookFirst, bonuses.rebook] },
];

const Label = ({ label, check }: Way) => (check ? <Ph>{label}</Ph> : label);

/** Once clients can sign in and see points on our own site, two lines change. */
const signedInUse = { title: 'See your points.', text: 'Sign in with your mobile number, or ask at the front desk.', check: true };
const signedInFaq = 'Sign in to your account with your mobile number, or ask at the front desk. Online booking has its own sign-in.';

export const RewardsPage = ({ withAccount }: { withAccount?: boolean }) => (
  <ShellV2 currentPath="/rewards/">
    <div className={`container ${s.heroWrap}`}>
      <header className={s.hero}>
        <NewPicture art="nails" className={s.heroWide} />
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>{program.name}</p>
          <h1>
            <Accent text={program.accented} />
          </h1>
          <p>Earn points when you visit Meraki Spa. When you reach 300, you get $30 off. There’s nothing to sign up for. Client Rewards starts January 1, 2027.</p>
          <BookButton />
        </div>
        <NewPicture art="bottles" className={s.heroPhone} />
      </header>
    </div>

    <section className={`container ${c.section}`} aria-label={program.deal}>
      <div className={s.deal}>
        <p className={s.dealBig}>{program.deal}</p>
        <Nails onDeep row />
        <p className={s.small}>
          <Ph>{smallPrint}</Ph>
        </p>
      </div>
    </section>

    <section className={`container ${c.section}`} aria-labelledby="earn">
      <SectionIntro id="earn" title="How to *earn points*" />
      <div className={s.earn}>
        <div className={s.everyVisit}>
          <span className={s.pts}>{everyVisit.points}</span>
          <p>
            <Check text={everyVisit.label} />
          </p>
        </div>
        <ul className={s.wayCards}>
          {cards.map(({ art, ways }) => (
            <li key={art}>
              <NewPicture art={art} />
              <div>
                {ways.map((way) => (
                  <p key={way.label}>
                    <span className={s.pts}>{way.points}</span> <Label {...way} />
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <ul className={s.ways}>
          {[bonuses.first, bonuses.gift].map((way) => (
            <li key={way.label}>
              <span className={s.pts}>{way.points}</span>
              <span>
                <Label {...way} />
              </span>
            </li>
          ))}
        </ul>
        <ul className={s.waysNote}>
          {notes.map((note) => (
            <li key={note.about}>
              <strong>{note.about}</strong> {note.text}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className={`container ${c.section}`} aria-labelledby="use">
      <SectionIntro id="use" title="How to *use them*" />
      <ol className={s.use}>
        {howToUse
          .map((step) => (withAccount && step.title === signedInUse.title ? signedInUse : step))
          .map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>
                {step.check ? (
                  <Ph>
                    <Rich text={step.text} />
                  </Ph>
                ) : (
                  <Check text={step.text} />
                )}
              </p>
            </li>
          ))}
      </ol>
    </section>

    <section className={`container ${c.section} ${s.faqs}`} aria-label="Questions about Client Rewards">
      <FaqList items={rewardsFaqs} openFirst />
      <p className={s.openFaqs}>
        <Ph>To confirm: the next five answers</Ph>
      </p>
      <FaqList items={withAccount ? openFaqs.map((faq) => (faq.question === 'How do I check my points?' ? { ...faq, answer: signedInFaq } : faq)) : openFaqs} />
    </section>
  </ShellV2>
);

const Strip = ({ children, newTab, hold }: { children: string; newTab?: boolean; hold?: boolean }) => (
  <div className={`container ${s.stripWrap}`} data-draft-piece data-nosnippet>
    <div className={s.strip}>
      <Nails onDeep row />
      <p>
        {hold ? <Ph>{children}</Ph> : <Check text={children} />}{' '}
        <a href={url('/rewards/')} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}>
          {strip.link}
        </a>
      </p>
    </div>
  </div>
);

/* Today's pages with one draft piece on each. */
export const HomeNow = () => (
  <>
    <HomeV2 />
    <Slot at="section:has(h1)">
      <Strip>{strip.after}</Strip>
    </Slot>
  </>
);
export const BookNow = () => (
  <>
    <BookV2 flow={<BookFlowV2 initial={{}} />} />
    <Slot at="header:has(h1)">
      <Strip newTab>{strip.booking}</Strip>
    </Slot>
  </>
);
export const FaqsNow = () => (
  <>
    <FaqsV2 />
    <Slot at="#pricing-payment">
      <section className={c.faqGroup} aria-labelledby="rewards-title" data-draft-piece>
        <div className={c.faqGroupHead}>
          <h2 id="rewards-title">{program.name}</h2>
          <p>{program.line}.</p>
        </div>
        <FaqList items={rewardsFaqs} />
      </section>
    </Slot>
  </>
);
export const ServicesNow = () => (
  <>
    <ServicesIndexV2 />
    <Slot at="section[aria-labelledby='families']">
      <Strip>{strip.after}</Strip>
    </Slot>
  </>
);
export const GiftCardsNow = () => (
  <>
    <GiftCardsV2 />
    <Slot at="#how">
      <Strip hold>Buying a gift card earns 5 points.</Strip>
    </Slot>
  </>
);

export const Picks = ({ items }: { items: { chip: string; tone?: 'go' | 'wait'; name: string; why: ReactNode }[] }) => (
  <ol className={s.picks}>
    {items.map((item) => (
      <li key={item.name}>
        <span className={`${s.chip} ${item.tone ? s[item.tone] : ''}`}>{item.chip}</span>
        <strong>{item.name}</strong>
        <p>{item.why}</p>
      </li>
    ))}
  </ol>
);
