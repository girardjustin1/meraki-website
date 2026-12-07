import type { Meta, StoryObj } from '@storybook/react-vite';
import { images } from '../../data/images';
import { ConceptImage } from './ConceptImage';

const meta = {
  title: 'Archive/First-design components/Content/ConceptImage',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-content-conceptimage',
  component: ConceptImage,
  args: { image: images.selfCare },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}><Story /></div>],
} satisfies Meta<typeof ConceptImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Landscape: Story = {};
export const Portrait: Story = { args: { image: images.lashEditorial, ratio: '4 / 5' } };
export const SquareCrop: Story = { args: { image: images.skinEditorial, ratio: '1 / 1', focus: '50% 30%' } };
export const ApprovedPhoto: Story = {
  name: 'Approved photo (no label)',
  args: { image: { ...images.giftMoment, concept: false } },
};
