import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tag } from './Tag';

const meta = {
  title: 'Archive/First-design components/Content/Tag',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-content-tag',
  component: Tag,
  args: { children: 'Lashes', tone: 'tint' },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tint: Story = {};
export const Outline: Story = { args: { tone: 'outline', children: 'Lynnfield only' } };
export const Inverse: Story = { args: { tone: 'inverse', children: 'New' } };
export const Concept: Story = { args: { tone: 'concept', children: 'Concept image' } };
