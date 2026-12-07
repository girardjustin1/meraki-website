import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './Accordion';

const meta = {
  title: 'Archive/First-design components/Content/Accordion',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-content-accordion',
  component: Accordion,
  args: {
    openFirst: true,
    items: [
      {
        question: 'How long does a full lash set take?',
        answer: 'A classic full set is listed at about two hours. Volume sets take longer. Refill times depend on how many weeks it has been.',
      },
      {
        question: 'Can I book a facial in Newburyport?',
        answer: 'Facials and HydraFacials are currently offered in Lynnfield. Nails, lashes, brows and waxing are available at both locations.',
      },
      {
        question: 'What is included in the base price?',
        answer: 'The base price covers the service as listed on the menu. Nail art, removals and add-ons are priced separately and confirmed with your provider.',
      },
    ],
  },
} satisfies Meta<typeof Accordion>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
