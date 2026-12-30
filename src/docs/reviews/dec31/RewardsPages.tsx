/** The rewards page in three versions: one program, free levels and paid membership. Mock-ups only. */
import type { ReactNode } from 'react';
import { painted } from '../../../data/painted';
import { Accent } from '../../../lib/Accent';
import { ShellV2 } from '../../../v2/components/ShellV2';
import { BookButton, CheckIcon, Rich, SectionIntro } from '../../../v2/components/ui';
import { FaqList } from '../../../v2/templates/FaqsV2';
import c from '../../../v2/templates/company.module.css';
import { EarnOnPage, NailMark, NotReady, Stage, earnNotReady } from './EarnTabs';
import { details, levels, membership, nailsLine, one, pageFaqs, pageNotReady, priceExamples, priceNote, start, steps } from './ideas';
import { Nails, NewPicture } from './kit';
import s from './ideas.module.css';

const Section = ({ title, id, children, className }: { title: string; id: string; children: ReactNode; className?: string }) => (
  <section className={`container ${c.section} ${className ?? ''}`} aria-labelledby={id}>
    <SectionIntro id={id} title={title} />
    {children}
  </section>
);

const Hero = ({ title, line, link, starts }: { title: string; line: string; link?: { label: string; href: string }; starts?: string }) => (
  <header className={s.hero} data-hero>
    <div className={`container ${s.heroIn}`}>
      <div className={s.heroCopy}>
        <p className={s.eyebrow}>Client Rewards</p>
        <h1>
          <Accent text={title} />
        </h1>
        <p>{line}</p>
        <div className={s.actions}>
          <BookButton />
          {link && <a href={link.href}>{link.label}</a>}
        </div>
        {starts && <p className={s.starts}>{starts}</p>}
      </div>
      <div className={s.round}>
        <NewPicture art="bottles" />
      </div>
    </div>
  </header>
);

const Steps = ({ items, pictures }: { items: { title: string; line: string }[]; pictures: ReactNode[] }) => (
  <ol className={s.steps}>
    {items.map((step, i) => (
      <li key={step.title}>
        <span className={s.stepArt}>{pictures[i]}</span>
        <h3>{step.title}</h3>
        <p>{step.line}</p>
      </li>
    ))}
  </ol>
);

const TenNails = () => (
  <section className={`container ${c.section}`} aria-label="Ten nails, 300 points">
    <div className={s.ten}>
      <Nails onDeep row />
      <p>{nailsLine}</p>
    </div>
  </section>
);

const Gets = () => (
  <Section title="What *300 points* gets you" id="gets">
    <p className={s.off}>
      <strong>$30 off</strong> services
    </p>
    <p className={s.offLine}>Use it on a service you already love, or one you’ve been meaning to try.</p>
    <ul className={s.examples}>
      {priceExamples.map(({ name, price }) => (
        <li key={name}>
          <h3>{name}</h3>
          <p>Menu price ${price}</p>
          <p className={s.now}>
            <strong>${price - 30}</strong> after using 300 points
          </p>
        </li>
      ))}
    </ul>
    <p className={s.small}>{priceNote}</p>
  </Section>
);

const Start = () => (
  <section className={`container ${c.section}`} aria-labelledby="start">
    <div className={s.start}>
      <div className={s.startRound}>
        <img src={painted('people/nails-show').src} alt="" />
      </div>
      <div>
        <h2 id="start">
          <Accent text="Start with your *next visit*" />
        </h2>
        <ol>
          {start.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>
                <Rich text={step.line.replace('log in to online booking', 'log in to [online booking](/book/)')} />
              </p>
            </li>
          ))}
        </ol>
        <BookButton />
      </div>
    </div>
  </section>
);

const Questions = ({ items }: { items: { question: string; answer: string }[] }) => (
  <Section title="Your *questions*" id="questions" className={s.narrow}>
    <FaqList items={items} openFirst />
  </Section>
);

const Details = () => (
  <section className={`container ${c.section} ${s.narrow}`} aria-labelledby="details">
    <div className={s.details}>
      <h2 id="details">The details</h2>
      <ul>
        {details.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── Version 1 ─────────────────────────────────────────── */

const Thirty = () => (
  <span className={s.disc} data-tone="mint">
    30 <NailMark className={s.discNail} />
  </span>
);
const Ten = () => (
  <span className={s.disc} data-tone="blush">
    <Nails />
  </span>
);
const Off = () => (
  <span className={s.disc} data-tone="deep">
    $30
    <small>off</small>
  </span>
);

export const OneProgram = () => (
  <Stage mark="Draft" tone="go" name="Version 1: one program." note="Recommended for January. The owner has not seen it yet. What is not ready is listed at the end.">
    <ShellV2 currentPath="/rewards/">
      <Hero title={one.title} line={one.line} link={{ label: one.link, href: '#how' }} starts={one.starts} />
      <Section title="Three steps to *$30 off*" id="how">
        <Steps items={steps} pictures={[<Thirty key="1" />, <Ten key="2" />, <Off key="3" />]} />
      </Section>
      <EarnOnPage />
      <TenNails />
      <Gets />
      <Start />
      <Questions items={pageFaqs} />
      <Details />
    </ShellV2>
    <NotReady items={[...earnNotReady, ...pageNotReady]} />
  </Stage>
);

/* ── Version 2 ─────────────────────────────────────────── */

const polish: [string, string][] = [
  ['#fff3f1', '#f5b7b0'],
  ['#e9f9f8', '#ffffff'],
  ['#7ed0cc', '#4fb3ae'],
];
const tones = ['blush', 'aqua', 'deep'];

export const LevelCards = () => (
  <ul className={s.levels}>
    {levels.cards.map((level, i) => (
      <li key={level.name} data-tone={tones[i]}>
        <NailMark base={polish[i][0]} shade={polish[i][1]} className={s.levelNail} />
        <h3>{level.name}</h3>
        <p className={s.from}>{level.from}</p>
        <p>{level.line}</p>
        {level.before && <p className={s.before}>{level.before}</p>}
        <ul>
          {level.perks.map((perk) => (
            <li key={perk}>
              <CheckIcon /> {perk}
            </li>
          ))}
        </ul>
      </li>
    ))}
  </ul>
);

export const FreeLevels = () => (
  <Stage mark="Example" tone="wait" name="Version 2: free levels." note="Level names, numbers and extras are examples. The owner decides.">
    <ShellV2 currentPath="/rewards/">
      <Hero title={levels.title} line={levels.line} link={{ label: levels.link, href: '#levels' }} />
      <Section title="How *levels* work" id="how">
        <Steps
          items={levels.steps}
          pictures={polish.map(([base, shade], i) => (
            <span key={base} className={s.disc} data-tone={tones[i]}>
              <NailMark base={base} shade={shade} className={s.discNailBig} />
            </span>
          ))}
        />
      </Section>
      <Section title="The *levels*" id="levels">
        <LevelCards />
      </Section>
      <EarnOnPage />
      <TenNails />
      <Gets />
      <Start />
      <Questions items={[...levels.faqs, ...pageFaqs]} />
      <Details />
    </ShellV2>
    <NotReady
      items={[
        ['Level names, numbers and extras', 'All examples.'],
        ['300 points means two things', 'It is the $30 reward and the top level. One of them could change.'],
        ['Moving up', 'The booking system does not move clients up by itself. The desk would do it by hand.'],
        ['Counting a year of points', 'A staff report lists every award, but someone has to add them up.'],
        ['Smaller rewards', 'An idea for later: $10 off at 100 points and $20 off at 200. “300 at a time” in the details would change with it.'],
        ['Early emails', 'Only for people who get our emails.'],
        ...earnNotReady,
        ...pageNotReady,
      ]}
    />
  </Stage>
);

/* ── Version 3 ─────────────────────────────────────────── */

export const Membership = () => (
  <Stage mark="For later" tone="wait" name="Version 3: paid membership." note="Membership is paused. Headings only, to show the shape of the page.">
    <ShellV2 currentPath="/membership/">
      <section className={s.memberTop} aria-labelledby="membership">
        <div className="container">
          <h1 id="membership">{membership.title}</h1>
          <ul className={s.members}>
            {membership.cards.map((card) => (
              <li key={card.name}>
                <img src={painted(card.art).src} alt="" />
                <h2>{card.name}</h2>
                <p className={s.price}>{membership.price}</p>
                <ul>
                  {membership.cardRows.map((row) => (
                    <li key={row}>
                      <CheckIcon /> {row}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={`container ${c.section}`} aria-label="Compare the three cards">
        <div className={s.compare}>
          <table>
            <thead>
              <tr>
                <td />
                {membership.cards.map((card) => (
                  <th key={card.name} scope="col">
                    {card.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {membership.rows.map((row) => (
                <tr key={row}>
                  <th scope="row">{row}</th>
                  {membership.cards.map((card) => (
                    <td key={card.name}>Not set</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </ShellV2>
    <NotReady
      title="Before this could go ahead"
      items={[
        ['Everything in the table', 'Prices and what each card includes are the owner’s to decide.'],
        ['Head to Toe', 'Facials are in Lynnfield only, so this card may not work in Newburyport.'],
        ['Monthly payments', 'Rules on renewing and canceling apply, so a lawyer should read it first.'],
      ]}
    />
  </Stage>
);
