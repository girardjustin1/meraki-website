import type { Meta, StoryObj } from '@storybook/react-vite';
import { families, services } from '../../data/services';
import { ServiceFinder } from './ServiceFinder';

const meta = {
  title: 'Archive/First-design components/Services/ServiceFinder',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-services-servicefinder',
  component: ServiceFinder,
  args: { services, families },
} satisfies Meta<typeof ServiceFinder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllServices: Story = {};
export const FilteredToLashes: Story = { args: { initialFamily: 'lashes' } };
