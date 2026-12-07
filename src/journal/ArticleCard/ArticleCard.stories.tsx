import type { Meta, StoryObj } from '@storybook/react-vite';
import { sampleArticles } from '../sample-articles';
import { ArticleCard } from './ArticleCard';

const meta = {
  title: 'Archive/First-design components/Journal/ArticleCard',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-journal-articlecard',
  component: ArticleCard,
  args: { article: sampleArticles[0] },
} satisfies Meta<typeof ArticleCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stacked: Story = { decorators: [(Story) => <div style={{ maxWidth: 400 }}><Story /></div>] };
export const Featured: Story = { args: { layout: 'featured', article: sampleArticles[1], headingLevel: 'h2' } };
