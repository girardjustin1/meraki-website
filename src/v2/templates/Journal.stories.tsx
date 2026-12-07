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

/** A shortened body of the gel aftercare draft. The full text lives in src/content/journal. */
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
      'Gel is set under the lamp, so you can use your hands as soon as you leave.',
      'Cuticle oil once a day and gloves for wet chores do most of the work.',
      'Never pick or peel gel. It can take the top layer of your nail with it.',
      'A chip in the first three days? Send us a photo and we will touch it up.',
    ]}
    faq={[
      {
        question: 'Can I wash my hands straight after a gel manicure?',
        answer: 'Yes. Gel is cured under a lamp during your appointment, so it is set before you leave. Normal hand washing is fine.',
      },
      {
        question: 'How often should I use cuticle oil?',
        answer: 'Once a day is a good habit, and more often in cold or dry weather. Massage a small drop into the skin around each nail.',
      },
      {
        question: 'Is it bad to peel off gel polish?',
        answer: 'Peeling or picking can pull away layers of the natural nail along with the gel. Book a removal instead.',
      },
    ]}
  >
    <p>
      A <a href="/services/nails-and-pedicures/">gel manicure</a> is made to stay glossy with very little effort from you. A few small habits at home help it last until your next appointment.
    </p>
    <h2 id="what-should-you-do-on-the-first-day">What should you do on the first day?</h2>
    <p>Nothing special. Gel polish is cured under a lamp during your appointment, so it is set by the time you leave.</p>
    <h2 id="daily-habits-that-help-gel-last">Daily habits that help gel last</h2>
    <ul>
      <li>
        <strong>Use cuticle oil once a day.</strong> It keeps the skin around your nails soft.
      </li>
      <li>
        <strong>Wear gloves for wet chores.</strong> Washing up, cleaning and gardening are hard on nails and on skin.
      </li>
      <li>
        <strong>Be gentle at the tips.</strong> Use the pad of your finger, not the nail, to open cans or peel labels.
      </li>
    </ul>
    <blockquote>Never pick or peel. Book a removal instead.</blockquote>
    <h2 id="what-if-a-nail-chips-or-lifts">What if a nail chips or lifts?</h2>
    <p>
      Leave it alone and get in touch. If a gel nail chips or lifts within three days of your service, send us a photo and we will touch up the affected nails at no charge. The details are in our{' '}
      <a href="/policies/">spa policies</a>.
    </p>
    <h2 id="when-to-book-your-next-visit">When to book your next visit</h2>
    <p>
      Book when you can see growth at the cuticle, or sooner if a nail lifts. Gel manicures are offered at both our <a href="/locations/lynnfield/">Lynnfield</a> and{' '}
      <a href="/locations/newburyport/">Newburyport</a> salons.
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
