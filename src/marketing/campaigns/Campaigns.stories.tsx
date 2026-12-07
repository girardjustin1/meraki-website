import type { Meta, StoryObj } from '@storybook/react-vite';
import { campaigns } from '../data/campaigns';
import { CampaignBrief } from './CampaignBrief';

/**
 * Campaign briefs. Each example is filled only with facts from the site data;
 * offer and budget are left as marked placeholders for Meraki to set.
 */
const meta = {
  title: 'Marketing/Campaigns',
  component: CampaignBrief,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    campaign: { control: false },
    offer: { description: 'A confirmed offer with its terms. Empty shows the placeholder.' },
    budget: { description: 'Set by Meraki. Empty shows the placeholder.' },
  },
} satisfies Meta<typeof CampaignBrief>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GiftCards: Story = { name: 'Gift cards', args: { campaign: campaigns.giftCards } };
export const HydraFacialInLynnfield: Story = { name: 'HydraFacial in Lynnfield', args: { campaign: campaigns.hydrafacial } };
export const NewGuestsNails: Story = { name: 'New guests: nails', args: { campaign: campaigns.nails } };
export const GiftCardsMobile: Story = { name: 'Gift cards (mobile)', args: { campaign: campaigns.giftCards }, globals: { viewport: { value: 'mobile', isRotated: false } } };
