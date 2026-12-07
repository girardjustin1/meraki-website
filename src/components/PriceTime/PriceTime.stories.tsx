import type { Meta, StoryObj } from '@storybook/react-vite';
import { PriceTime } from './PriceTime';

const meta = {
  title: 'Archive/First-design components/Services/PriceTime',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-services-pricetime',
  component: PriceTime,
  args: { price: 100, minutes: 50 },
} satisfies Meta<typeof PriceTime>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FromPrice: Story = {
  args: { price: 65, minutes: 120, from: true, note: 'Full sets take longer than refills. Refill times are confirmed when you book.' },
};
export const TimeNotPublished: Story = { args: { price: 85, minutes: null } };
