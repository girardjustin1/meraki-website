import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { SectionHeading } from './SectionHeading';

const meta = {
  title: 'Archive/First-design components/Layout/SectionHeading',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-layout-sectionheading',
  component: SectionHeading,
  args: {
    eyebrow: 'The menu',
    title: 'Every service, *one place.*',
    intro: 'Compare base prices and times across nails, lashes, brows, facials and waxing.',
  },
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithAction: Story = { args: { action: <Button variant="secondary" href="/services/">All services</Button> } };
export const TitleOnly: Story = { args: { eyebrow: undefined, intro: undefined, title: 'Find your *people.*' } };
