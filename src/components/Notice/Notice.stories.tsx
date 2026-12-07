import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notice } from './Notice';

const meta = {
  title: 'Archive/First-design components/Content/Notice',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-content-notice',
  component: Notice,
  args: {
    tone: 'info',
    title: 'Good to know',
    children: 'Arrive five minutes early so your provider can talk through your look before starting.',
  },
} satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};
export const Availability: Story = {
  args: {
    tone: 'availability',
    title: 'Lynnfield only',
    children: 'Facials and HydraFacials are currently unavailable in Newburyport.',
  },
};
export const Concept: Story = {
  args: {
    tone: 'concept',
    title: 'Draft content',
    children: 'Prices and times are from the October 28, 2026 menu and need confirmation before launch.',
  },
};
