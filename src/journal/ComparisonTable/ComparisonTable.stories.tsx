import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComparisonTable } from './ComparisonTable';

const meta = {
  title: 'Archive/First-design components/Journal/ComparisonTable',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-journal-comparisontable',
  component: ComparisonTable,
  args: {
    caption: 'Gel vs. dip vs. structured gel',
    columns: [
      { label: 'Gel manicure', href: '/services/gel-manicure-pedicure/' },
      { label: 'Dip powder', href: '/services/dip-powder/' },
      { label: 'Structured gel', href: '/services/structured-gel/' },
    ],
    rows: [
      { label: 'Menu price', values: ['$43', '$55', '$65'] },
      { label: 'How it’s applied', values: ['Brushed on, cured under a lamp', 'Layers of colored powder', 'A thicker gel shaped over the nail'] },
      { label: 'Good for', values: ['Natural nails, frequent color changes', 'A sturdy, lamp-free finish', 'Strengthening while nails grow'] },
    ],
  },
} satisfies Meta<typeof ComparisonTable>;

export default meta;
export const NailServices: StoryObj<typeof meta> = {};
