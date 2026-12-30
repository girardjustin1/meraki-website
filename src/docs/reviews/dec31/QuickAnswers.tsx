/** Quick answers (Dec 31, 2026): the four things people phone about, on the booking page. A concept in draft wording. */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { locations } from '../../../data/locations';
import { url } from '../../../lib/asset';
import { BookFlowV2 } from '../../../v2/components/BookFlowV2';
import { Chevron, PhoneIcon } from '../../../v2/components/ui';
import { BookV2 } from '../../../v2/templates/BookV2';
import { Ph, Slot } from './kit';
import s from './dec31.module.css';

interface Topic {
  name: string;
  answers: { q: string; a: ReactNode; hold?: boolean }[];
  /** Questions the FAQs page answers already, so they are linked and not repeated. */
  onFaqs: { q: string; id: string }[];
}

const CallRow = () => (
  <span className={s.callRow}>
    {locations.map((l) => (
      <a key={l.slug} href={`tel:${l.phone.replace(/\D/g, '')}`}>
        {l.city} {l.phone} <PhoneIcon />
      </a>
    ))}
  </span>
);

/** Empty on purpose: no color names or brands until the salon gives a list. */
const Swatches = () => (
  <ul className={s.swatches} aria-label="Color chart to come">
    {[1, 2, 3].map((n) => (
      <li key={n}>
        <span />
        <Ph>Color to come</Ph>
      </li>
    ))}
  </ul>
);

export const topics: Topic[] = [
  {
    name: 'What is this service?',
    answers: [
      { q: 'Which service should I book?', a: 'Our menu shows what’s on offer, with prices. Not sure? Choose the closest match and ask at your visit.' },
      {
        q: 'What’s the difference between a Gel Manicure and a Gel Application?',
        a: 'A Gel Manicure is a full manicure finished in gel: a soak, cuticle care, shaping, gel polish, a hot towel and a massage. A Gel Application is shaping, filing, buffing and gel polish on your natural nails, without the soak, cuticle care, hot towel or massage.',
      },
      {
        q: 'What’s the difference between an Express and a Signature Pedicure?',
        a: 'An Express Pedicure is a quick soak, nail shaping and polish. A Signature Pedicure is a warm soak, nail and cuticle care, an orange scrub, a callus buff, massage and polish.',
      },
      {
        q: 'What are The Duo, The Pair and The Package?',
        a: 'The Duo is a manicure and a pedicure, both finished with regular polish. The Pair is a Signature Pedicure with regular polish and a gel manicure. The Package is a gel manicure and a gel pedicure. Each is done in one visit.',
      },
    ],
    onFaqs: [{ q: 'Do both salons offer the same services?', id: 'locations' }],
  },
  {
    name: 'Finding a color',
    answers: [
      {
        q: 'How do I choose my color?',
        a: 'Arrive a little early and pick from our polish and dip powder colors before you sit down. If you have a photo of a look you like, show your technician.',
      },
      { q: 'I’m looking for one particular color. Do you have it?', a: 'Tell us the color’s name or number when you check in, or show us a photo of it.', hold: true },
      { q: 'Our colors', a: <Swatches />, hold: true },
    ],
    onFaqs: [],
  },
  {
    name: 'Paying',
    answers: [{ q: 'Will my card be charged when I book?', a: 'Answer to come', hold: true }],
    onFaqs: [
      { q: 'Which payment methods do you accept?', id: 'pricing-payment' },
      { q: 'Is gratuity included in the price?', id: 'pricing-payment' },
      { q: 'Do I need a credit card to book?', id: 'booking' },
    ],
  },
  {
    name: 'Trouble booking online',
    answers: [
      {
        q: 'I can’t find the service I want.',
        a: 'Check which salon you’ve chosen. Facials, HydraFacials and brow lamination are in Lynnfield only. If you still can’t find it, call the salon and we’ll help.',
      },
      { q: 'The booking page is asking me to sign in. What do I do?', a: 'Answer to come', hold: true },
      {
        q: 'The booking page isn’t working for me.',
        a: (
          <>
            Call us and we’ll help you book:
            <CallRow />
          </>
        ),
      },
    ],
    onFaqs: [{ q: 'How do I book an appointment?', id: 'booking' }],
  },
];

/** Pick a topic, read the answers, go back. `open` starts on one topic, for the review page. */
export function QuickAnswers({ open }: { open?: number }) {
  const [at, setAt] = useState<number | null>(open ?? null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [at]);
  const go = (to: number | null) => {
    moved.current = true;
    setAt(to);
  };
  const topic = at === null ? null : topics[at];
  return (
    <section className={s.quick} aria-labelledby="quick-answers">
      {topic && (
        <button type="button" className={s.back} onClick={() => go(null)}>
          Back to all topics
        </button>
      )}
      <h2 id="quick-answers" ref={heading} tabIndex={-1}>
        {topic ? topic.name : 'Quick answers'}
      </h2>
      {topic ? (
        <>
          <dl className={s.answers}>
            {topic.answers.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.hold && typeof item.a === 'string' ? <Ph>{item.a}</Ph> : item.a}</dd>
              </div>
            ))}
          </dl>
          {topic.onFaqs.length > 0 && (
            <ul className={s.topics}>
              {topic.onFaqs.map((item) => (
                <li key={item.q}>
                  <a href={url(`/faqs/#${item.id}`)}>
                    {item.q} <Chevron />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <ul className={s.topics}>
          {topics.map((item, i) => (
            <li key={item.name}>
              <button type="button" onClick={() => go(i)}>
                {item.name} <Chevron />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** The booking page as it is today, with the panel under the salon choice. */
export const BookWithAnswers = ({ open }: { open?: number }) => (
  <>
    <BookV2 flow={<BookFlowV2 initial={{}} />} />
    <Slot at="main" where="beforeend">
      <div className={`container ${s.quickWrap}`} data-draft-piece>
        <QuickAnswers open={open} />
      </div>
    </Slot>
  </>
);
