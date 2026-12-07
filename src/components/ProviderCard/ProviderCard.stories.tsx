import type { Meta, StoryObj } from '@storybook/react-vite';
import { providers } from '../../data/providers';
import { ProviderCard } from './ProviderCard';

const meta = {
  title: 'Archive/First-design components/Services/ProviderCard',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-services-providercard',
  component: ProviderCard,
  args: { provider: providers[0] },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
} satisfies Meta<typeof ProviderCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NailArtist: Story = {};
export const LashSpecialist: Story = { args: { provider: providers[1] } };
export const Esthetician: Story = { args: { provider: providers[2] } };
