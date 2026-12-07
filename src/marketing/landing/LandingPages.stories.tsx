import type { Meta, StoryObj } from '@storybook/react-vite';
import { campaigns } from '../data/campaigns';
import { CampaignLandingPage } from './CampaignLandingPage';

/**
 * Campaign landing pages, built from the same sections as the Nov 15 site.
 * Storybook only for now: none of these has a route yet. Each takes its
 * content from the campaign in src/marketing/data/campaigns.ts.
 */
const meta = {
  title: 'Marketing/Landing pages',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

export const GiftCards: Story = { name: 'Gift cards', render: () => <CampaignLandingPage campaign={campaigns.giftCards} /> };
export const GiftCardsMobile: Story = { name: 'Gift cards (mobile)', globals: mobile, render: () => <CampaignLandingPage campaign={campaigns.giftCards} /> };
export const HydraFacialLynnfield: Story = { name: 'HydraFacial (Lynnfield)', render: () => <CampaignLandingPage campaign={campaigns.hydrafacial} /> };
export const HydraFacialLynnfieldMobile: Story = { name: 'HydraFacial (Lynnfield, mobile)', globals: mobile, render: () => <CampaignLandingPage campaign={campaigns.hydrafacial} /> };
export const NailsBothSalons: Story = { name: 'Nails (both salons)', render: () => <CampaignLandingPage campaign={campaigns.nails} /> };
export const NailsBothSalonsMobile: Story = { name: 'Nails (both salons, mobile)', globals: mobile, render: () => <CampaignLandingPage campaign={campaigns.nails} /> };
