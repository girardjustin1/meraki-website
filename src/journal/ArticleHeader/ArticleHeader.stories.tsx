import type { Meta, StoryObj } from '@storybook/react-vite';
import { sampleArticles } from '../sample-articles';
import { ArticleHeader } from './ArticleHeader';

const meta = {
  title: 'Archive/First-design components/Journal/ArticleHeader',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-journal-articleheader',
  component: ArticleHeader,
  parameters: { layout: 'fullscreen' },
  args: { article: sampleArticles[0] },
} satisfies Meta<typeof ArticleHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Updated: Story = { args: { article: { ...sampleArticles[2], updated: '2026-12-01' } } };
