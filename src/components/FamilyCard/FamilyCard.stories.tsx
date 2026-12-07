import type { Meta, StoryObj } from '@storybook/react-vite';
import { families, servicesInFamily } from '../../data/services';
import { FamilyCard } from './FamilyCard';

const meta = {
  title: 'Archive/First-design components/Services/FamilyCard',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-services-familycard',
  component: FamilyCard,
  args: { family: families[1], count: servicesInFamily('lashes').length },
  decorators: [(Story) => <div style={{ maxWidth: 340 }}><Story /></div>],
} satisfies Meta<typeof FamilyCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lashes: Story = {};
export const Row: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 1200 }}><Story /></div>],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
      {families.slice(0, 6).map((f) => (
        <FamilyCard key={f.slug} family={f} count={servicesInFamily(f.slug).length} />
      ))}
    </div>
  ),
};
