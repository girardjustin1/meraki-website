import type { Meta, StoryObj } from '@storybook/react-vite';
import { SideBySide } from './sizes/SideBySide';
import { sampleArticles } from '../../journal/sample-articles';
import { ownerNote, ownerPortraitFrames, type OwnerNote, type PortraitFrame } from '../data/aboutContent';
import { MaskedImage } from '../components/ui';
import { AboutV2, OwnerNoteBlock, StepInside } from './AboutV2';
import { BeforeYouBookV2 } from './BeforeYouBookV2';
import { FaqsV2 } from './FaqsV2';
import { GiftCardsV2 } from './GiftCardsV2';
import { PrivacyV2, TermsV2 } from './LegalPageV2';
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
/**
 * How the owner block marks a draft (Nov 24, 2026). The words here are a sample:
 * the draft quote of Nov 24 was replaced on Dec 8 by the one the owner chose.
 */
const draftNote: OwnerNote = {
  ...ownerNote,
  quote: '“Sample words, to show how a draft is marked. They are not the owner’s, and they are not on the site.”',
  draft: true,
};
export const OwnerNoteDraft: Story = { name: 'About · Owner note, draft quote (Nov 24)', render: () => <OwnerNoteBlock note={draftNote} /> };
export const OwnerNoteDraftMobile: Story = { name: 'About · Owner note, draft quote (mobile)', globals: mobile, render: () => <OwnerNoteBlock note={draftNote} /> };
/** What the live site shows while a note is a draft: nothing. */
export const OwnerNoteProduction: Story = {
  name: 'About · Owner note on the live site (hidden while a draft)',
  render: () => (
    <>
      <OwnerNoteBlock note={draftNote} production />
      <p style={{ maxWidth: '36rem', margin: '3rem auto', padding: '0 1.5rem', color: '#3d5158', textAlign: 'center' }}>
        Nothing shows above, on purpose. While an owner’s note is a draft, the live site leaves the whole block out.
      </p>
    </>
  ),
};
/** The quote the owner chose on Dec 2, 2026, as the live site shows it. Her initials stood in until her portrait arrived on Dec 14. */
export const OwnerNoteChosenDec8: Story = { tags: ['completed'], name: 'About · Owner note, the owner’s own quote (Dec 8)', render: () => <OwnerNoteBlock note={ownerNote} production /> };
export const OwnerNoteChosenMobileDec8: Story = {
  tags: ['completed'],
  name: 'About · Owner note, the owner’s own quote (Dec 8, mobile)',
  globals: mobile,
  render: () => <OwnerNoteBlock note={ownerNote} production />,
};

/** Her title under the quote, as she asked on Dec 9, 2026. */
export const OwnerTitleDec9: Story = { tags: ['completed'], name: 'About · Owner note, Founder and CEO (Dec 9)', render: () => <OwnerNoteBlock note={ownerNote} production /> };
/**
 * Dec 14, 2026. Her portrait replaces the initials: before and after, at desktop,
 * on a phone and at the three review widths. The other owner-note stories above
 * show the portrait too, as they read the same data.
 */
export const OwnerInitialsBeforeDec14: Story = {
  tags: ['in-review'],
  name: 'About · Owner note, before: initials (Dec 14)',
  render: () => <OwnerNoteBlock note={{ ...ownerNote, portrait: undefined }} production />,
};
export const OwnerPortraitDec14: Story = { tags: ['in-review'], name: 'About · Owner note, her portrait (Dec 14)', render: () => <OwnerNoteBlock note={ownerNote} production /> };
export const OwnerPortraitMobileDec14: Story = {
  tags: ['in-review'],
  name: 'About · Owner note, her portrait (Dec 14, mobile)',
  globals: mobile,
  render: () => <OwnerNoteBlock note={ownerNote} production />,
};
/** Dec 18, 2026: Justin decided to show her photo on the About page, in the 3:4 capsule he chose on Dec 14. The whole page, as it goes live. */
export const AboutOwnerPortraitDec18: Story = { tags: ['in-review'], name: 'About · Her photo on the About page (Dec 18)', render: () => <AboutV2 /> };
export const AboutOwnerPortraitMobileDec18: Story = { tags: ['in-review'], name: 'About · Her photo on the About page (Dec 18, mobile)', globals: mobile, render: () => <AboutV2 /> };
export const OwnerPortraitSizesDec14: Story = {
  tags: ['in-review'],
  name: 'About · Owner note, her portrait (Dec 14, three widths)',
  render: (_args, context) => <SideBySide storyId={`${context.componentId}--owner-portrait-dec-14`} />,
};
/**
 * Dec 14, 2026, later: Justin asked for her photo "zoomed out a little bit more".
 * Her original is a 512 × 512 selfie that her face already fills, so there is no
 * more picture above or below. The frames below show more of its width instead;
 * each is drawn at the block's real column width (14rem), so the face sizes can
 * be compared. (c), shrinking the photo inside the 2:3 frame, is shown for
 * completeness: it leaves bands a flat color cannot blend into the sky and
 * parking lot, and filling them with made-up picture is ruled out for a real
 * person's portrait.
 */
const zoomOptions: { key: string; label: string; note: string; frame?: PortraitFrame }[] = [
  { key: 'today', label: 'Today: 2:3 capsule', note: 'Shows 67% of the photo’s width. Her face fills most of the frame.', frame: ownerPortraitFrames.twoByThree },
  { key: 'b34', label: '(b) 3:4 capsule, chosen', note: 'Shows 75% of the width. Face drawn about 11% smaller. Justin’s pick, now on the About page.', frame: ownerPortraitFrames.threeByFour },
  { key: 'b45', label: '(b) 4:5 capsule', note: 'Shows 80% of the width. Face drawn about 17% smaller.', frame: ownerPortraitFrames.fourByFive },
  { key: 'a', label: '(a) Circle, the whole photo', note: 'Shows all of it. Face drawn about 33% smaller, with the sun flare and a parked car in view.', frame: ownerPortraitFrames.circle },
  { key: 'c', label: '(c) Shrunk inside 2:3, ruled out', note: 'Leaves empty bands above and below that a flat color cannot blend into.' },
];

function ZoomOptions() {
  const portrait = ownerNote.portrait;
  if (!portrait) return <p>No portrait set.</p>;
  return (
    <div className="v2" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'flex-start', padding: '2rem', background: 'var(--v2-soft)' }}>
      {zoomOptions.map((o) => (
        <div key={o.key} style={{ width: '14rem' }}>
          {o.frame ? (
            <MaskedImage image={portrait} shape={o.frame.shape} ratio={o.frame.shape === 'circle' ? undefined : o.frame.ratio} focus={o.frame.focus} sizes="14rem" />
          ) : (
            <div style={{ aspectRatio: '2 / 3', borderRadius: '999px', overflow: 'hidden', background: 'var(--v2-soft)', outline: '1px dashed var(--color-line-200)', display: 'grid', placeItems: 'center' }}>
              <img src={portrait.src} alt="" width={portrait.width} height={portrait.height} style={{ width: '87%', height: 'auto' }} />
            </div>
          )}
          <p style={{ margin: '0.75rem 0 0.25rem', fontWeight: 700 }}>{o.label}</p>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>{o.note}</p>
        </div>
      ))}
    </div>
  );
}

export const OwnerPortraitZoomOptionsDec14: Story = {
  tags: ['in-review'],
  name: 'About · Owner portrait, zoom-out options (Dec 14)',
  render: () => <ZoomOptions />,
};
export const OwnerPortraitZoomOptionsMobileDec14: Story = {
  tags: ['in-review'],
  name: 'About · Owner portrait, zoom-out options (Dec 14, mobile)',
  globals: mobile,
  render: () => <ZoomOptions />,
};
/** The whole block with the first 2:3 frame and Justin’s pick, the 3:4 capsule, one above the other. */
export const OwnerPortraitFirstVsChosenDec14: Story = {
  tags: ['in-review'],
  name: 'About · Owner note, 2:3 first vs 3:4 chosen (Dec 14)',
  render: () => (
    <>
      <OwnerNoteBlock note={{ ...ownerNote, portraitFrame: ownerPortraitFrames.twoByThree }} production />
      <OwnerNoteBlock note={ownerNote} production />
    </>
  ),
};
/** The founding story, approved by the owner Dec 9, 2026, at the top of "What Meraki means". Scroll to the section under the hero. */
export const AboutFoundingStoryDec9: Story = { tags: ['completed'], name: 'About · The founding story (Dec 9)', render: () => <AboutV2 /> };
/** The general hours answer ("What are your opening hours?") ends with the holiday sentence, from the same field as the location pages. */
export const FaqsHolidayHoursDec9: Story = { tags: ['completed'], name: 'FAQs · Hours answer with holidays (Dec 9)', render: () => <FaqsV2 /> };
export const AboutFoundingStoryMobileDec9: Story = { tags: ['completed'], name: 'About · The founding story (Dec 9, mobile)', globals: mobile, render: () => <AboutV2 /> };

/** The row of salon photos, with Newburyport’s four from Dec 8, 2026 after Lynnfield’s three. Scroll the row sideways to reach them. */
export const StepInsideNewburyportDec8: Story = {
  tags: ['completed'],
  name: 'About · Step inside, with Newburyport’s photos (Dec 8)',
  // The site's colors live under .v2 (ShellV2 adds it on every page), so the band needs it when shown alone.
  render: () => (
    <div className="v2">
      <StepInside />
    </div>
  ),
};

/** Unpublished from Nov 23, 2026: the team prefer not to be shown (owner, Nov 15). Kept here for reference only. */
export const Team: Story = { name: 'Team (unpublished)', render: () => <TeamV2 /> };
export const Faqs: Story = { name: 'FAQs', render: () => <FaqsV2 /> };
/** Dec 8, 2026: the autoclave is “medical-grade”, no longer “FDA-approved”, in the tools answer and the sanitation list; the ventilation point is left out. */
export const FaqsAutoclaveDec8: Story = { tags: ['completed'], name: 'FAQs · Tools answer, medical-grade autoclave (Dec 8)', render: () => <FaqsV2 /> };
export const PoliciesSanitationDec8: Story = { tags: ['completed'], name: 'Spa policies · Four sanitation points (Dec 8)', render: () => <PoliciesV2 /> };
export const AboutFiveAmenitiesDec8: Story = {
  tags: ['completed'],
  name: 'About · Step inside, five amenities (Dec 8)',
  render: () => (
    <div className="v2">
      <StepInside />
    </div>
  ),
};
export const FaqsMobile: Story = { name: 'FAQs (mobile)', globals: mobile, render: () => <FaqsV2 /> };
export const GiftCards: Story = { render: () => <GiftCardsV2 /> };
export const PlanYourVisit: Story = { render: () => <PlanVisitV2 /> };
export const BeforeYouBook: Story = { render: () => <BeforeYouBookV2 /> };
export const Policies: Story = { name: 'Spa policies', render: () => <PoliciesV2 /> };
export const Sitemap: Story = { render: () => <SitemapV2 articles={sampleArticles} /> };
/**
 * Dec 11, 2026. The Privacy Policy and Terms of Use: the copywriter's copy as
 * SEO cleared it, live from Dec 11. The owner's open notes are TODO(client)
 * comments in src/data/legal.ts, never shown on the page.
 */
export const PrivacyDec11: Story = { tags: ['completed'], name: 'Privacy Policy (Dec 11)', render: () => <PrivacyV2 /> };
export const PrivacyMobileDec11: Story = { tags: ['completed'], name: 'Privacy Policy (Dec 11, mobile)', globals: mobile, render: () => <PrivacyV2 /> };
/** Dec 26: “When you click to book or call” loses one sentence, about what guests enter after they leave the site. */
export const PrivacyBookOrCallDec26: Story = { tags: ['in-review'], name: 'Privacy Policy · When you click to book or call (Dec 26)', render: () => <PrivacyV2 /> };
export const TermsDec11: Story = { tags: ['completed'], name: 'Terms of Use (Dec 11)', render: () => <TermsV2 /> };
export const TermsMobileDec11: Story = { tags: ['completed'], name: 'Terms of Use (Dec 11, mobile)', globals: mobile, render: () => <TermsV2 /> };
export const SitemapLegalDec11: Story = { tags: ['completed'], name: 'Sitemap · Legal group, Privacy Policy and Terms of Use (Dec 11)', render: () => <SitemapV2 articles={sampleArticles} /> };
/** Dec 11: both answers about which services are at each salon add brow and lash tinting to the both-salons list. */
export const FaqsTintingDec11: Story = { tags: ['completed'], name: 'FAQs · Brow and lash tinting at both salons (Dec 11)', render: () => <FaqsV2 /> };

// Dec 16: walk-ins and group bookings under Booking; pedicure basins and double-dipping under Your visit (the owner's Dec 15 approval).
export const FaqsWalkInsGroupsDec16: Story = { tags: ['in-review'], name: 'FAQs · Walk-ins, groups, pedicure basins and wax (Dec 16)', render: () => <FaqsV2 /> };
export const FaqsWalkInsGroupsMobileDec16: Story = { tags: ['in-review'], name: 'FAQs · Walk-ins, groups, pedicure basins and wax (Dec 16, mobile)', globals: mobile, render: () => <FaqsV2 /> };
/**
 * Dec 14: three price answers under Pricing & payment, right after “Where can I see your prices?”: a pedicure, a gel manicure and a
 * lash set. Every price is read from the service data the menu pages use, so the answers can’t drift from the menu.
 */
export const FaqsPricesDec14: Story = { tags: ['in-review'], name: 'FAQs · How much is a pedicure, a gel manicure, a lash set (Dec 14)', render: () => <FaqsV2 /> };
export const FaqsPricesMobileDec14: Story = { tags: ['in-review'], name: 'FAQs · Price answers (Dec 14, mobile)', globals: mobile, render: () => <FaqsV2 /> };
/** Dec 11: the two-salons line says Newburyport offers brow and lash tinting. */
export const AboutTintingDec11: Story = { tags: ['completed'], name: 'About · Newburyport offers brow and lash tinting (Dec 11)', render: () => <AboutV2 /> };
export const NotFound: Story = { name: '404', render: () => <NotFoundV2 /> };

// Dec 11: the hero's right portrait is preloaded and loads first; on a phone it is the higher of the two first pictures.
export const AboutHeroPictureMobileDec11: Story = { tags: ['completed'], name: 'About · Hero picture loads first (Dec 11, mobile)', globals: mobile, render: () => <AboutV2 /> };
/** Dec 26: the walk-ins answer names both salons. */
export const FaqsWalkInsBothSalonsDec26: Story = { tags: ['in-review'], name: 'FAQs · Walk-ins at both salons (Dec 26)', render: () => <FaqsV2 /> };
/** Dec 29: free touch-ups for gel polish and Dazzle Dry run 5 days, up from 3 (the owner). Regular polish stays the same day. */
export const PoliciesTouchUpsDec29: Story = { tags: ['in-review'], name: 'Spa policies · Gel touch-ups within 5 days (Dec 29)', render: () => <PoliciesV2 /> };
export const PoliciesTouchUpsMobileDec29: Story = { tags: ['in-review'], name: 'Spa policies · Gel touch-ups within 5 days (Dec 29, mobile)', globals: mobile, render: () => <PoliciesV2 /> };
export const FaqsTouchUpsDec29: Story = { tags: ['in-review'], name: 'FAQs · Gel touch-ups within 5 days (Dec 29)', render: () => <FaqsV2 /> };
