import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { ProfileOnly, Steps, TryIt as TryItPhone } from './InstagramProfile';

/**
 * The Instagram profile that goes with the link page, headline 1 (Dec 30, 2026), from the profile to booking.
 * A mock-up for review, not a page of the website, and the owner has not approved the wording. The tiles wait
 * for photos of Meraki's own nails.
 */
const meta = {
  title: 'Project record/Dec 30 · Instagram profile',
  // Pinned to the folder's first sidebar path ("Dec 30/…"), so links to these stories still work.
  id: 'dec-30-instagram-profile',
  tags: ['in-review'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/** Tap the link line in the bio, then a link, then Book. Back returns one step at a time. */
export const TryIt: Story = { name: 'Try it', globals: mobile, render: () => <TryItPhone /> };
export const StepByStep: Story = { name: 'Step by step', render: () => <Steps /> };
export const Profile: Story = { name: 'Profile', globals: mobile, render: () => <ProfileOnly /> };
