import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { CTABand } from './CTABand';

const meta = {
  title: 'Archive/First-design components/Layout/CTABand',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-layout-ctaband',
  component: CTABand,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Ready when *you are.*',
    body: 'Pick your service and location, then choose a time that works.',
    actions: <Button href="/book/">Book a visit</Button>,
  },
} satisfies Meta<typeof CTABand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ink: Story = {};
export const Brand: Story = {
  args: { tone: 'brand', title: 'Give the gift of *time off.*', actions: <Button href="#" variant="inverse">Buy a gift card</Button> },
};
