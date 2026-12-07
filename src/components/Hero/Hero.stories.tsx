import type { Meta, StoryObj } from '@storybook/react-vite';
import { images } from '../../data/images';
import { Button } from '../Button/Button';
import { Hero } from './Hero';

const meta = {
  title: 'Archive/First-design components/Layout/Hero',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-layout-hero',
  component: Hero,
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Lynnfield & Newburyport',
    title: 'Make it *yours.*',
    lead: 'Nails, lashes, brows, facials and waxing, with the base price and time up front and a provider matched to your look.',
    image: images.selfCare,
    actions: (
      <>
        <Button href="/services/">Find your service</Button>
        <Button href="/before-you-book/" variant="secondary">
          Before you book
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tint: Story = {};
export const Ink: Story = {
  args: {
    tone: 'ink',
    eyebrow: 'Lashes',
    title: 'Lashes with *lift.*',
    image: images.lashEditorial,
    imageFocus: '50% 30%',
    actions: <Button href="/services/#lashes">See lash services</Button>,
  },
};
