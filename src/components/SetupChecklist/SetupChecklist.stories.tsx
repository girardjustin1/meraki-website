import type { Meta, StoryObj } from '@storybook/react-vite';
import { setupChecklist } from '../../data/setupChecklist';
import { SetupChecklist } from './SetupChecklist';
import { SetupChecklistPage } from './SetupChecklistPage';

const meta = {
  title: 'Archive/Kickoff checklist',
  component: SetupChecklist,
  args: { sections: setupChecklist },
} satisfies Meta<typeof SetupChecklist>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The full kickoff landing page for Krysteen. Ticks are remembered in this browser. */
export const LandingPage: Story = {
  name: 'Landing page — Kickoff checklist',
  parameters: { layout: 'fullscreen' },
  render: (args) => <SetupChecklistPage clientName="Krysteen" sections={args.sections} storageKey="meraki-kickoff-checklist" />,
};

export const LandingPageMobile: Story = {
  name: 'Landing page — Mobile',
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: (args) => <SetupChecklistPage clientName="Krysteen" sections={args.sections} />,
};

/** Just the steps only Meraki can do. */
export const MerakiToDos: Story = {
  name: 'Meraki’s to-dos',
  args: { initialOwner: 'Meraki' },
};

/** What Justin builds once access and facts are in. */
export const JustinToDos: Story = {
  name: 'Justin’s to-dos',
  args: { initialOwner: 'Justin' },
};

export const SinglePhase: Story = {
  args: { sections: [setupChecklist[1]], showFilter: false },
};

export const WithProgress: Story = {
  name: 'Example progress',
  args: {
    sections: setupChecklist.map((s, i) =>
      i === 0 ? { ...s, items: s.items.map((it, j) => (j < 3 ? { ...it, status: 'done' as const } : it)) } : s,
    ),
  },
};
