import type { Meta, StoryObj } from '@storybook/react-vite';
import { SiteFooter } from './SiteFooter';

const meta = {
  title: 'Archive/First-design components/Navigation/SiteFooter',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-navigation-sitefooter',
  component: SiteFooter,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SiteFooter>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
