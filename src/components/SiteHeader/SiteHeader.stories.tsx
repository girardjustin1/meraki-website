import type { Meta, StoryObj } from '@storybook/react-vite';
import { SiteHeader } from './SiteHeader';

const meta = {
  title: 'Archive/First-design components/Navigation/SiteHeader',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-navigation-siteheader',
  component: SiteHeader,
  parameters: { layout: 'fullscreen' },
  args: { currentPath: '/services/' },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
