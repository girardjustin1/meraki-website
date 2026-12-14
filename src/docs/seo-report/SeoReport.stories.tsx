import type { Meta, StoryObj } from '@storybook/react-vite';
import { BeforeAfterCards, KeywordPositions, MapRanks, MonthTiles, WeeklyBars, WeeklyVisits } from './charts';

/**
 * The blocks of the SEO progress report, one per story, so each can be
 * reviewed on its own. They read the local data file (see ./data.ts); in the
 * published library, which is built without it, each shows its placeholder.
 * “Without the data” shows that state on purpose.
 */
const meta = {
  title: 'SEO progress/Blocks',
  parameters: { layout: 'padded' },
  tags: ['in-review'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const wide = { maxWidth: 900 };

export const BeforeAndAfter: Story = {
  name: 'Before and after (Dec 14)',
  render: () => (
    <div style={wide}>
      <BeforeAfterCards />
    </div>
  ),
};
export const WeeklyClicks: Story = {
  name: 'Clicks from Google, week by week (Dec 14)',
  render: () => (
    <div style={wide}>
      <WeeklyBars field="clicks" title="Clicks from Google, week by week" unit="clicks" />
    </div>
  ),
};
export const WeeklyShown: Story = {
  name: 'Times shown on Google, week by week (Dec 14)',
  render: () => (
    <div style={wide}>
      <WeeklyBars field="impressions" title="Times the site was shown on Google, week by week" unit="times shown" />
    </div>
  ),
};
export const WeeklyVisitsAndBooking: Story = {
  name: 'Visits and clicks to book, week by week (Dec 14)',
  render: () => (
    <div style={wide}>
      <WeeklyVisits />
    </div>
  ),
};
export const MonthByMonth: Story = {
  name: 'Month by month (Dec 14)',
  render: () => (
    <div style={wide}>
      <MonthTiles />
    </div>
  ),
};
export const Searches: Story = {
  name: 'Where the site shows on Google, search by search (Dec 14)',
  render: () => (
    <div style={wide}>
      <KeywordPositions />
    </div>
  ),
};
export const Maps: Story = {
  name: 'On Google Maps, near each salon (Dec 14)',
  render: () => (
    <div style={wide}>
      <MapRanks />
    </div>
  ),
};
export const WithoutData: Story = {
  name: 'Without the data: the published library (Dec 14)',
  render: () => (
    <div style={wide}>
      <BeforeAfterCards data={null} />
      <WeeklyBars data={null} field="clicks" title="Clicks from Google, week by week" unit="clicks" />
    </div>
  ),
};
