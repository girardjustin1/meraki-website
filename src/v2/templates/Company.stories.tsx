import type { Meta, StoryObj } from '@storybook/react-vite';
import { sampleArticles } from '../../journal/sample-articles';
import { ownerNote } from '../data/aboutContent';
import { AboutV2, OwnerNoteBlock } from './AboutV2';
import { BeforeYouBookV2 } from './BeforeYouBookV2';
import { FaqsV2 } from './FaqsV2';
import { GiftCardsV2 } from './GiftCardsV2';
import { NotFoundV2 } from './NotFoundV2';
import { PlanVisitV2 } from './PlanVisitV2';
import { PoliciesV2 } from './PoliciesV2';
import { SitemapV2 } from './SitemapV2';
import { TeamV2 } from './TeamV2';

/**
 * About, team and the "plan your visit" pages of the Nov 15, 2026 version:
 * the reassurance half of the site, modeled on Tend's About, patient
 * information and FAQ pages.
 */
const meta = {
  title: 'Site pages/States & options/About & visit',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'prototypes-nov-15-2026-·-new-site-about-visit',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

export const About: Story = { render: () => <AboutV2 /> };
export const AboutMobile: Story = { name: 'About (mobile)', globals: mobile, render: () => <AboutV2 /> };
/** Unpublished from Nov 23, 2026: the team prefer not to be shown (owner, Nov 15). Kept here for reference only. */
/** The owner block with the draft quote (Nov 24, 2026): staging and Storybook only until the owner approves the words. */
export const OwnerNoteDraft: Story = { name: 'About · Owner note, draft quote (Nov 24)', render: () => <OwnerNoteBlock note={ownerNote} /> };
export const OwnerNoteDraftMobile: Story = { name: 'About · Owner note, draft quote (mobile)', globals: mobile, render: () => <OwnerNoteBlock note={ownerNote} /> };
/** What the live site shows while the note is a draft: nothing. */
export const OwnerNoteProduction: Story = {
  name: 'About · Owner note on the live site (hidden while a draft)',
  render: () => (
    <>
      <OwnerNoteBlock note={ownerNote} production />
      <p style={{ maxWidth: '36rem', margin: '3rem auto', padding: '0 1.5rem', color: '#3d5158', textAlign: 'center' }}>
        Nothing shows above, on purpose. While the owner’s note is a draft, the live site leaves the whole block out.
      </p>
    </>
  ),
};

export const Team: Story = { name: 'Team (unpublished)', render: () => <TeamV2 /> };
export const Faqs: Story = { name: 'FAQs', render: () => <FaqsV2 /> };
export const FaqsMobile: Story = { name: 'FAQs (mobile)', globals: mobile, render: () => <FaqsV2 /> };
export const GiftCards: Story = { render: () => <GiftCardsV2 /> };
export const PlanYourVisit: Story = { render: () => <PlanVisitV2 /> };
export const BeforeYouBook: Story = { render: () => <BeforeYouBookV2 /> };
export const Policies: Story = { name: 'Spa policies', render: () => <PoliciesV2 /> };
export const Sitemap: Story = { render: () => <SitemapV2 articles={sampleArticles} /> };
export const NotFound: Story = { name: '404', render: () => <NotFoundV2 /> };
