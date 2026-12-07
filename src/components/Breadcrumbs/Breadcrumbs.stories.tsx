import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs } from './Breadcrumbs';

const meta = {
  title: 'Archive/First-design components/Navigation/Breadcrumbs',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-navigation-breadcrumbs',
  component: Breadcrumbs,
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services/' },
      { label: 'Signature Facial', href: '/services/signature-facial/' },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
