import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { Month } from './Month';
import { Channels as ChannelsPage, Overview as OverviewPage, Previews, Recommendations as RecommendationsPage } from './Pages';

/**
 * What Meraki could post in January and February 2027, by day and by channel. A plan for review: nothing is posted,
 * and the owner has not approved any wording. The posts are in calendar.ts.
 */
const meta = {
  title: 'Start Here/Content calendar Jan–Feb 2027',
  id: 'content-calendar-jan-feb-2027',
  tags: ['in-review'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = { render: () => <OverviewPage /> };
/** Add `&args=day:2027-01-18` to the address to open on that day. */
export const January: StoryObj<{ day: string }> = { args: { day: '' }, render: ({ day }) => <Month key={day} month="2027-01" name="January" day={day} /> };
export const February: StoryObj<{ day: string }> = { args: { day: '' }, render: ({ day }) => <Month key={day} month="2027-02" name="February" day={day} /> };
export const Channels: Story = { render: () => <ChannelsPage /> };
export const Recommendations: Story = { render: () => <RecommendationsPage /> };
export const PostPreviews: Story = { name: 'Post previews', render: () => <Previews /> };
