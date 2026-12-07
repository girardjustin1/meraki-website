import type { Meta, StoryObj } from '@storybook/react-vite';
import { locations } from '../../data/locations';
import { LocationCard } from './LocationCard';

const meta = {
  title: 'Archive/First-design components/Services/LocationCard',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-services-locationcard',
  component: LocationCard,
  args: { location: locations[0] },
  decorators: [(Story) => <div style={{ maxWidth: 440 }}><Story /></div>],
} satisfies Meta<typeof LocationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lynnfield: Story = {};
export const Newburyport: Story = { args: { location: locations[1] } };
export const Compact: Story = { args: { showImage: false } };
