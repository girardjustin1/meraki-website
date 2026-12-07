import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const meta = {
  title: 'Brand/Logo',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-brand-logo',
  component: Logo,
  args: { variant: 'lockup', size: 32 },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lockup: Story = {};
export const SwanOnly: Story = { args: { variant: 'swan', size: 40 } };
export const Wordmark: Story = { args: { variant: 'wordmark', size: 48 } };
export const OnInk: Story = {
  args: { size: 40 },
  decorators: [(Story) => <div style={{ background: 'var(--surface-inverse)', padding: 32 }}><Story /></div>],
};
