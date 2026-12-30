import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { LinksRound1 } from './LinksRound1';

/** Round 1 of the Instagram link page (Dec 29, 2026), kept to compare with round 2. No page uses these. */
const meta = {
  title: 'Site pages/Instagram links/Round 1',
  tags: ['in-review'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const RoundOneA: Story = { name: 'Round 1 · A · One stack', render: () => <LinksRound1 version="stack" /> };
export const RoundOneB: Story = { name: 'Round 1 · B · Salon first', render: () => <LinksRound1 version="salon" /> };
export const RoundOneC: Story = { name: 'Round 1 · C · Services first', render: () => <LinksRound1 version="services" /> };
