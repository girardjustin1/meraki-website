import type { Meta, StoryObj } from '@storybook/react-vite';
import { Fragment, type ReactNode } from 'react';
import { JournalPlan } from '../components/JournalPlan';
import { topicForCategory } from '../data/journalPlan';
import { liveSampleArticles, sampleArticle } from '../data/sampleArticlesV2';
import { ArticleV2 } from './ArticleV2';
import { ComparisonTable } from '../../journal/ComparisonTable/ComparisonTable';
import { planForSlug } from '../data/journalPlan';
import { JournalIndexV2 } from './JournalIndexV2';
import { JournalTopicV2 } from './JournalTopicV2';

/**
 * The Journal in the Nov 15, 2026 version: index, topic and article templates
 * built from the Tend audit's article template, plus the content plan as data.
 */
const meta = {
  title: 'Site pages/States & options/Journal',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'prototypes-nov-15-2026-·-new-site-journal',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/** As the live site lists it: published articles only, and only the topics that have one. */
const published = liveSampleArticles();
const topicsWithArticles = [...new Set(published.map((a) => a.category))];
const index = () => <JournalIndexV2 articles={published} topicsWithArticles={topicsWithArticles} />;

const topic = () => {
  const lashes = topicForCategory('Lashes & brows')!;
  return <JournalTopicV2 topic={lashes} articles={published.filter((a) => a.category === lashes.category)} topicsWithArticles={topicsWithArticles} />;
};

/** A shortened body of the gel aftercare article, in its Dec 8, 2026 wording. The full text lives in src/content/journal. */
const article = () => (
  <ArticleV2
    article={sampleArticle('gel-manicure-aftercare')}
    format="care"
    book={{ service: 'nails-and-pedicures' }}
    related={[sampleArticle('gel-dip-or-structured-gel')]}
    headings={[
      { slug: 'what-should-you-do-on-the-first-day', text: 'What should you do on the first day?' },
      { slug: 'daily-habits-that-help-gel-last', text: 'Daily habits that help gel last' },
      { slug: 'what-if-a-nail-chips-or-lifts', text: 'What if a nail chips or lifts?' },
      { slug: 'when-to-book-your-next-visit', text: 'When to book your next visit' },
    ]}
    takeaways={[
      'Gel is cured before you leave, so there’s no drying time.',
      'Cuticle oil daily and gloves for wet chores cover most of it.',
      'Picking or peeling gel can take the top layer of your nail with it.',
      'Chipped in the first five days? Send a photo and we’ll touch it up free.',
    ]}
    faq={[
      {
        question: 'Can I wash my hands straight after a gel manicure?',
        answer: 'Yes. The gel is cured under a lamp during your appointment, so it’s set before you leave. Ordinary hand washing is fine. For long, hot jobs like the dishes, wear gloves.',
      },
      {
        question: 'How often should I use cuticle oil?',
        answer: 'Once a day, and more often when the weather is cold or dry. Work a small drop into the skin around each nail.',
      },
      {
        question: 'Is it bad to peel off gel polish?',
        answer: 'Yes. Peeling pulls away layers of your natural nail along with the gel and can leave nails thin and rough. Book a removal instead.',
      },
    ]}
  >
    <p>
      A <a href="/services/nails-and-pedicures/">gel manicure</a> asks very little of you once you leave. A few aftercare habits keep it glossy until your next visit.
    </p>
    <h2 id="what-should-you-do-on-the-first-day">What should you do on the first day?</h2>
    <p>Nothing special. Your gel is cured under a lamp before you get up from the table, so there’s no drying time. Reach for your keys, wash your hands and carry on.</p>
    <h2 id="daily-habits-that-help-gel-last">Daily habits that help gel last</h2>
    <ul>
      <li>
        <strong>Cuticle oil, once a day.</strong> It keeps the skin around the nail soft and the nail itself flexible.
      </li>
      <li>
        <strong>Gloves for wet work.</strong> Dishes, cleaning and gardening are hard on nails and skin alike.
      </li>
      <li>
        <strong>Pads, not tips.</strong> Open cans, peel labels and press buttons with the pad of your finger rather than the nail.
      </li>
    </ul>
    <h2 id="what-if-a-nail-chips-or-lifts">What if a nail chips or lifts?</h2>
    <p>
      Don’t pull at it. If a gel nail chips or lifts within five days of your service, send us a photo and we’ll touch up the affected nails at no charge. The details are in our{' '}
      <a href="/policies/">spa policies</a>.
    </p>
    <h2 id="when-to-book-your-next-visit">When to book your next visit</h2>
    <p>
      When you can see growth at the cuticle, or sooner if a nail lifts. Gel manicures are on the menu at both our <a href="/locations/lynnfield/">Lynnfield</a> and{' '}
      <a href="/locations/newburyport/">Newburyport</a> salons, with every price listed before you pick a time.
    </p>
  </ArticleV2>
);

export const Index: Story = { render: index };
export const IndexMobile: Story = { name: 'Index (mobile)', globals: mobile, render: index };
export const Topic: Story = { render: topic };
export const Article: Story = { render: article };
export const ArticleMobile: Story = { name: 'Article (mobile)', globals: mobile, render: article };

/**
 * Dec 14: the gel, dip or structured gel article answers “structured gel vs gel manicure” in its first sentences, and its table no longer says structured gel is
 * builder gel: the owner confirmed they are different products. Opening and table as on the live article; the rest of the body is shortened.
 */
const gelArticle = () => (
  <ArticleV2
    article={sampleArticle('gel-dip-or-structured-gel')}
    format={planForSlug('gel-dip-or-structured-gel')?.format}
    book={{ service: 'nails-and-pedicures' }}
    headings={[
      { slug: 'how-to-choose', text: 'How to choose' },
      { slug: 'what-the-price-covers', text: 'What the price covers' },
    ]}
  >
    <p>
      What’s the difference between structured gel and a gel manicure? A gel manicure is gel color brushed onto your natural nails and cured under a lamp. Structured gel adds a thicker
      layer of gel shaped over the nail, for extra strength while your nails grow. Dip powder is the third option: layers of colored powder for a sturdy, lamp-free finish. All three give
      you a glossy, chip-resistant finish.
    </p>
    <ComparisonTable
      caption="At a glance"
      columns={[
        { label: 'Gel manicure', href: '/services/gel-manicure-pedicure/' },
        { label: 'Dip powder', href: '/services/dip-powder/' },
        { label: 'Structured gel', href: '/services/structured-gel/' },
      ]}
      rows={[
        { label: 'Menu price', values: ['$45', '$55', '$65 (overlay)'] },
        { label: 'Applied as', values: ['Brushed-on gel, cured under a lamp', 'Layers of colored powder', 'A thicker gel shaped over the nail'] },
        { label: 'Good for', values: ['Frequent color changes', 'A sturdy, lamp-free finish', 'Extra strength while nails grow'] },
      ]}
    />
    <h2 id="how-to-choose">How to choose</h2>
    <p>
      Start with what matters most to you: easy color changes, a sturdy finish, or strength while your natural nails grow out. Bring a photo of the look you want; it is the fastest way to
      agree on shape, color and any design time.
    </p>
  </ArticleV2>
);
export const GelArticleDec14: Story = { tags: ['in-review'], name: 'Gel article · Structured gel answered first (Dec 14)', render: gelArticle };
export const GelArticleMobileDec14: Story = { tags: ['in-review'], name: 'Gel article · Structured gel answered first (Dec 14, mobile)', globals: mobile, render: gelArticle };

/** Dec 14: the waxing article’s weeks section gains a first-wax line, from questions people search. A shortened body; the full text lives in src/content/journal. */
const waxArticle = () => (
  <ArticleV2
    article={sampleArticle('how-long-should-hair-be-before-waxing')}
    format={planForSlug('how-long-should-hair-be-before-waxing')?.format}
    book={{ service: 'waxing' }}
    headings={[{ slug: 'how-long-is-that-in-weeks', text: 'How long is that in weeks?' }]}
  >
    <h2 id="how-long-is-that-in-weeks">How long is that in weeks?</h2>
    <p>
      If you shave, it usually takes <strong>two to three weeks</strong> to get there. Hair grows faster on some people than others, and faster on some parts of the body, so look at the
      length rather than counting days. First wax? If you’ve never waxed or shaved there, your hair may already be long enough. If it’s well past half an inch, a light trim makes the wax
      more comfortable. Already waxing regularly? You’re usually ready again once you can feel short, even regrowth across the whole area.
    </p>
  </ArticleV2>
);
export const WaxArticleFirstWaxDec14: Story = { tags: ['in-review'], name: 'Waxing article · First-wax line (Dec 14)', render: waxArticle };

/** The content strategy as tables. Another page wraps this component in docs. */
export const ContentPlan: Story = {
  name: 'Content plan',
  parameters: { layout: 'padded' },
  render: () => <JournalPlan />,
};

/* Dec 15, link-only batch: links on words already in five articles, and two links re-pointed. No word changed. Shortened bodies; the full text lives in src/content/journal. */
const linkArticle = (slug: string, service: string, body: ReactNode) => () => (
  <ArticleV2 article={sampleArticle(slug)} format={planForSlug(slug)?.format} book={{ service }}>
    {body}
  </ArticleV2>
);
const gelLinks = linkArticle(
  'gel-dip-or-structured-gel',
  'nails-and-pedicures',
  <p>
    What’s the difference between structured gel and a <a href="/services/gel-manicure-pedicure/">gel manicure</a>? A gel manicure is gel color brushed onto your natural nails and cured
    under a lamp. <a href="/services/structured-gel/">Structured gel</a> adds a thicker layer of gel shaped over the nail, for extra strength while your nails grow. Dip powder is the third
    option: layers of colored powder for a sturdy, lamp-free finish. All three give you a glossy, chip-resistant finish.
  </p>,
);
const aftercareLinks = linkArticle(
  'gel-manicure-aftercare',
  'nails-and-pedicures',
  <>
    <p>
      A <a href="/services/gel-manicure-pedicure/">gel manicure</a> asks very little of you once you leave. A few aftercare habits keep it glossy until your next visit.
    </p>
    <h2>When to book your next visit</h2>
    <p>
      When you can see growth at the cuticle, or sooner if a nail lifts. <a href="/services/gel-manicure-pedicure/">Gel manicures</a> are on the menu at both our{' '}
      <a href="/locations/lynnfield/">Lynnfield</a> and <a href="/locations/newburyport/">Newburyport</a> salons, with every price listed before you pick a time.
    </p>
  </>,
);
const lashLinks = linkArticle(
  'lash-lift-or-extensions',
  'lashes',
  <>
    <p>
      Both give you more noticeable lashes. A{' '}
      <a href="/services/elleebana-lash-lift/">
        <strong>lash lift</strong>
      </a>{' '}
      curls and sets your natural lashes. <strong>Extensions</strong> are applied one by one to add length and fullness, and need refills to keep them full.
    </p>
    <h2>Want more drama?</h2>
    <p>
      <a href="/services/light-volume-lash-extensions/">Light Volume (2D–3D)</a> and <a href="/services/russian-volume-lash-extensions/">Russian Volume (4D+)</a> sets add more fullness than
      a classic set and take longer to apply. See the <a href="/services/lashes/">lash services</a> for current options.
    </p>
  </>,
);
const waxLinks = linkArticle(
  'how-long-should-hair-be-before-waxing',
  'waxing',
  <>
    <h2>When to book</h2>
    <p>
      Count back from the day you want to be smooth. For an event or a trip, book a few days ahead rather than the day before. If it’s your first wax, tell us when you arrive and ask
      whatever you like before we start. <a href="/services/facial-waxing/">Facial waxing</a>, <a href="/services/body-waxing/">body waxing</a> and{' '}
      <a href="/services/bikini-brazilian-waxing/">bikini and Brazilian waxing</a> are on the menu at both our <a href="/locations/lynnfield/">Lynnfield</a> and{' '}
      <a href="/locations/newburyport/">Newburyport</a> salons.
    </p>
  </>,
);
const firstVisitLinks = linkArticle(
  'your-first-visit-to-meraki-spa',
  'nails-and-pedicures',
  <>
    <h2>Which salon should you book?</h2>
    <p>
      We have two salons on the North Shore. Both offer nails, lashes, <a href="/services/brow-tinting/">brow tinting</a> and waxing. <a href="/services/facials/">Facials</a>,{' '}
      <a href="/services/hydrafacials/">HydraFacials</a> and <a href="/services/brow-lamination/">brow lamination</a> are offered in Lynnfield.
    </p>
  </>,
);
export const GelArticleLinksDec15: Story = { tags: ['in-review'], name: 'Gel article · Links on gel manicure and structured gel (Dec 15)', render: gelLinks };
export const AftercareArticleLinksDec15: Story = { tags: ['in-review'], name: 'Gel aftercare article · Gel manicure links to its page (Dec 15)', render: aftercareLinks };
export const LashArticleLinksDec15: Story = { tags: ['in-review'], name: 'Lash article · Links on lash lift, Light and Russian Volume (Dec 15)', render: lashLinks };
export const LashArticleLinksMobileDec15: Story = { tags: ['in-review'], name: 'Lash article · Links on lash lift, Light and Russian Volume (Dec 15, mobile)', globals: mobile, render: lashLinks };
export const WaxArticleLinksDec15: Story = { tags: ['in-review'], name: 'Waxing article · Link on body waxing (Dec 15)', render: waxLinks };
export const FirstVisitArticleLinksDec15: Story = { tags: ['in-review'], name: 'First-visit article · Links on facials, HydraFacials and brows (Dec 15)', render: firstVisitLinks };

/** Dec 16: the lash aftercare article shows its do/avoid table again, word for word as first published. An editing note stood in its place from Dec 8. */
const lashAftercareTable = linkArticle(
  'lash-extension-aftercare',
  'lashes',
  <>
    <h2>The first 48 hours at a glance</h2>
    <table>
      <thead>
        <tr>
          <th>Do</th>
          <th>Avoid</th>
        </tr>
      </thead>
      <tbody>
        {[
          ['Keep your lashes dry', 'Showers on your face, swimming and saunas'],
          ['Sleep on your back or side', 'Sleeping face down'],
          ['Leave your lashes alone', 'Rubbing, pulling or twisting'],
          ['Wash your face with a damp cloth, around the eyes', 'Oil-based cleansers and eye creams near the lash line'],
          ['Brush gently if lashes cross', 'Mascara, lash curlers and strip lashes'],
        ].map(([doIt, avoid]) => (
          <tr key={doIt}>
            <td>{doIt}</td>
            <td>{avoid}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </>,
);
export const LashAftercareTableDec16: Story = { tags: ['in-review'], name: 'Lash aftercare article · The do/avoid table is back (Dec 16)', render: lashAftercareTable };
export const LashAftercareTableMobileDec16: Story = {
  tags: ['in-review'],
  name: 'Lash aftercare article · The do/avoid table is back (Dec 16, mobile)',
  globals: mobile,
  render: lashAftercareTable,
};

/* Dec 16: a new section after “The short answer”, the owner's Dec 14 answer, approved Dec 15. Shortened body; the full text lives in src/content/journal. */
const waxLengthByArea = linkArticle(
  'how-long-should-hair-be-before-waxing',
  'waxing',
  <>
    <h2>The short answer</h2>
    <p>
      <strong>A quarter of an inch</strong>, or about the length of a grain of rice. At that length the wax can grip each hair and lift it out cleanly.
    </p>
    <h2>Face, underarms, bikini and legs</h2>
    <p>
      Aim for about a quarter of an inch, the same guide we give for any area: your face (brows, upper lip and chin), underarms, arms, legs, bikini line and Brazilian. Facial and underarm
      hair can be finer or grow at a different pace, so check the length on the day rather than counting weeks. If you are not sure, call the salon before your appointment.
    </p>
  </>,
);
export const WaxLengthByAreaDec16: Story = { tags: ['in-review'], name: 'Waxing article · Face, underarms, bikini and legs (Dec 16)', render: waxLengthByArea };
export const WaxLengthByAreaMobileDec16: Story = { tags: ['in-review'], name: 'Waxing article · Face, underarms, bikini and legs (Dec 16, mobile)', globals: mobile, render: waxLengthByArea };

/* Dec 26: the owner's wording, OK'd Dec 16 and 17. The topic pages say what their articles cover today. */
const topicPage = (category: string) => () => {
  const t = topicForCategory(category)!;
  return <JournalTopicV2 topic={t} articles={published.filter((a) => a.category === t.category)} topicsWithArticles={topicsWithArticles} />;
};
export const TopicSkinDec26: Story = { tags: ['in-review'], name: 'Topic · Skin, a new intro (Dec 26)', render: topicPage('Skin') };
export const TopicVisitGuidesDec26: Story = { tags: ['in-review'], name: 'Topic · Visit guides, a new intro (Dec 26)', render: topicPage('Visit guides') };

/** The four topic descriptions search engines show, from the same data the pages use. */
export const TopicDescriptionsDec26: Story = {
  tags: ['in-review'],
  name: 'Topics · Google descriptions (Dec 26)',
  render: () => (
    <dl style={{ maxWidth: '44rem', margin: '0 auto', padding: '2rem 1.25rem', display: 'grid', gap: '0.35rem' }}>
      {['Skin', 'Visit guides', 'Lashes & brows', 'Waxing'].map((c) => (
        <Fragment key={c}>
          <dt style={{ marginTop: '1rem', fontWeight: 600 }}>{c}</dt>
          <dd style={{ margin: 0 }}>{topicForCategory(c)!.description}</dd>
        </Fragment>
      ))}
    </dl>
  ),
};

/* Shortened bodies; the full text lives in src/content/journal. */
export const WaxSameForEveryAreaDec26: Story = {
  tags: ['in-review'],
  name: 'Waxing article · Is it the same for every area? (Dec 26)',
  render: linkArticle(
    'how-long-should-hair-be-before-waxing',
    'waxing',
    <>
      <h2>Is it the same for every area?</h2>
      <p>
        Yes. Aim for about a quarter of an inch for every area, brows included: your face (brows, upper lip and chin), underarms, arms, legs, bikini line and Brazilian. Facial and underarm
        hair can be finer or grow at a different pace, so check the length on the day rather than counting weeks. If you are not sure, call the salon before your appointment.
      </p>
    </>,
  ),
};
export const GelArticleDipLampDec26: Story = {
  tags: ['in-review'],
  name: 'Gel article · Dip powder’s top coat is cured under a lamp (Dec 26)',
  render: linkArticle(
    'gel-dip-or-structured-gel',
    'nails-and-pedicures',
    <>
      <p>
        What’s the difference between structured gel and a <a href="/services/gel-manicure-pedicure/">gel manicure</a>? A gel manicure is gel color brushed onto your natural nails and cured
        under a lamp. <a href="/services/structured-gel/">Structured gel</a> adds a thicker layer of gel shaped over the nail, for extra strength while your nails grow. Dip powder is the
        third option: layers of colored powder with a top coat cured under a lamp, for a sturdy finish. All three give you a glossy, chip-resistant finish.
      </p>
      <ComparisonTable
        caption="At a glance"
        columns={[{ label: 'Gel manicure' }, { label: 'Dip powder' }, { label: 'Structured gel' }]}
        rows={[{ label: 'Good for', values: ['Frequent color changes', 'A sturdy finish', 'Extra strength while nails grow'] }]}
      />
    </>,
  ),
};
/** Dec 29: a chipped gel nail is touched up free within five days, up from three (the owner). */
export const AftercareTouchUpsDec29: Story = { tags: ['in-review'], name: 'Gel aftercare article · Touch-ups within five days (Dec 29)', render: article };
