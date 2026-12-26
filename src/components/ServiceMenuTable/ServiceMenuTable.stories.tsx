import type { Meta, StoryObj } from '@storybook/react-vite';
import { optionsWithNotes } from '../../data/serviceNotes';
import { getService } from '../../data/services';
import { ServiceMenuTable } from './ServiceMenuTable';

const lashes = getService('classic-lash-extensions')!;
const hydra = getService('signature-hydrafacial')!;

const meta = {
  title: 'Archive/First-design components/Services/ServiceMenuTable',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-services-servicemenutable',
  component: ServiceMenuTable,
  args: { caption: `${lashes.name} options`, options: optionsWithNotes(lashes) },
} satisfies Meta<typeof ServiceMenuTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LashSetAndRefills: Story = {};
export const WithMenuDiscrepancy: Story = { args: { caption: `${hydra.name} options`, options: optionsWithNotes(hydra) } };
export const ApprovedMenu: Story = { args: { showSourceNotes: false } };
