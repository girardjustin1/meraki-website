import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Chip } from './Chip';

const meta = {
  title: 'Archive/First-design components/Actions/Chip',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-actions-chip',
  component: Chip,
  args: { children: 'Facials', selected: false },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };

export const FilterGroup: Story = {
  render: () => {
    const options = ['All', 'Nails & pedicures', 'Lashes', 'Brows', 'Facials', 'Waxing'];
    const [active, setActive] = useState('All');
    return (
      <div role="group" aria-label="Filter by service" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {options.map((o) => (
          <Chip key={o} selected={active === o} onClick={() => setActive(o)}>
            {o}
          </Chip>
        ))}
      </div>
    );
  },
};
