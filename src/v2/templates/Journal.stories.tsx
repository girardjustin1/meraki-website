import type { Meta, StoryObj } from '@storybook/react-vite';
import { JournalPlan } from '../components/JournalPlan';
import { topicForCategory } from '../data/journalPlan';
import { liveSampleArticles, sampleArticle } from '../data/sampleArticlesV2';
import { ArticleV2 } from './ArticleV2';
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
      'Chipped in the first three days? Send a photo and we’ll touch it up free.',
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
      Don’t pull at it. If a gel nail chips or lifts within three days of your service, send us a photo and we’ll touch up the affected nails at no charge. The details are in our{' '}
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

/** The content strategy as tables. Another page wraps this component in docs. */
export const ContentPlan: Story = {
  name: 'Content plan',
  parameters: { layout: 'padded' },
  render: () => <JournalPlan />,
};
