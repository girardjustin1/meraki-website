import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { LinksConcepts } from './LinksConcepts';

/**
 * Three more ideas for the Instagram link page (Dec 29, 2026), to compare with round 3 and the search-led
 * version. No live page uses them, and the owner has not approved the wording. Nail photos go in once there
 * are real ones of Meraki's work; until then D shows each service's own picture.
 */
const meta = {
  title: 'Site pages/Instagram links/Concepts D to F',
  tags: ['in-review'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const ShopTheLook: Story = { name: 'D. Shop the look', render: () => <LinksConcepts concept="d" /> };
export const PickYourSalon: Story = { name: 'E. Pick your salon', render: () => <LinksConcepts concept="e" /> };
export const QuickLinks: Story = { name: 'F. Quick links', render: () => <LinksConcepts concept="f" /> };
