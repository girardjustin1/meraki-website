import type { Meta, StoryObj } from '@storybook/react-vite';
import { BookingSteps } from './BookingSteps';

const meta = {
  title: 'Archive/First-design components/Booking/BookingSteps',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-booking-bookingsteps',
  component: BookingSteps,
  args: { current: 2 },
  argTypes: { current: { control: { type: 'range', min: 0, max: 4 } } },
} satisfies Meta<typeof BookingSteps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Midway: Story = {};
export const FirstStep: Story = { args: { current: 0 } };
export const Review: Story = { args: { current: 4 } };
