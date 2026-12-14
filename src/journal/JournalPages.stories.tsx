import type { Meta, StoryObj } from '@storybook/react-vite';
import { getService } from '../data/services';
import { ArticlePage } from './ArticlePage';
import { ComparisonTable } from './ComparisonTable/ComparisonTable';
import { JournalIndexPage } from './JournalIndexPage';
import { sampleArticles } from './sample-articles';

const meta = {
  title: 'Archive/Nov 13 prototype/Journal pages',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'prototypes-nov-13-2026-·-client-edits-journal-pages',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const JournalIndex: Story = { render: () => <JournalIndexPage articles={sampleArticles} /> };
export const TopicPage: Story = { render: () => <JournalIndexPage articles={sampleArticles} category="Nails" /> };

export const ComparisonGuide: Story = {
  render: () => (
    <ArticlePage
      article={sampleArticles[0]}
      relatedServices={['gel-manicure-pedicure', 'dip-powder', 'structured-gel'].map((s) => getService(s)!)}
      faq={[
        {
          question: 'Which lasts longest?',
          answer: 'Wear time depends on your nails and routine. Your nail artist can recommend the best fit at your visit.',
        },
        {
          question: 'Can I switch between them?',
          answer: 'Yes. Ask for a removal when you book so enough time is set aside.',
        },
      ]}
    >
      <p>
        Gel, dip and structured gel all give you a glossy, chip-resistant finish. The difference is in how they are applied and what they
        are best for.
      </p>
      <ComparisonTable
        caption="At a glance"
        columns={[
          { label: 'Gel manicure', href: '/services/gel-manicure-pedicure/' },
          { label: 'Dip powder', href: '/services/dip-powder/' },
          { label: 'Structured gel', href: '/services/structured-gel/' },
        ]}
        rows={[
          { label: 'Menu price', values: ['$43', '$55', '$65'] },
          { label: 'Applied as', values: ['Brushed-on gel, lamp cured', 'Layers of colored powder', 'A thicker gel shaped over the nail'] },
          { label: 'Good for', values: ['Frequent color changes', 'A sturdy finish', 'Strength while growing'] },
        ]}
      />
      <h2>How to choose</h2>
      <p>Start with what you want most: easy color changes, durability, or strength while your nails grow.</p>
    </ArticlePage>
  ),
};

export const VisitGuide: Story = {
  render: () => (
    <ArticlePage article={sampleArticles[2]} relatedServices={[getService('signature-hydrafacial')!, getService('clarifying-hydrafacial')!, getService('platinum-hydrafacial')!]}>
      <p>HydraFacials are offered in three tiers at our Lynnfield location. Here is how they differ and how to prepare.</p>
      <h2>Before your visit</h2>
      <ul>
        <li>Arrive a few minutes early to settle in.</li>
        <li>Tell your esthetician about the skin-care products you use.</li>
      </ul>
    </ArticlePage>
  ),
};
