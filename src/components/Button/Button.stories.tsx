import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Archive/First-design components/Actions/Button',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-actions-button',
  component: Button,
  args: { children: 'Book a visit', variant: 'primary', size: 'md' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'inverse', 'text'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary', children: 'See all services' } };
export const Inverse: Story = { args: { variant: 'inverse', children: 'Plan my visit' } };
export const Text: Story = { args: { variant: 'text', children: 'Read the guide' } };
export const AsLink: Story = { args: { href: '/services/', children: 'Browse services' } };
export const Small: Story = { args: { size: 'sm', children: 'Choose' } };
export const Disabled: Story = { args: { disabled: true, children: 'Unavailable' } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button>Book a visit</Button>
      <Button variant="secondary">See all services</Button>
      <Button variant="inverse">Plan my visit</Button>
      <Button variant="text">Read the guide</Button>
      <Button size="sm">Choose</Button>
    </div>
  ),
};
