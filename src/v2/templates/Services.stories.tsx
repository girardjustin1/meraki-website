import type { Meta, StoryObj } from '@storybook/react-vite';
import { ServiceFinder } from '../../components/ServiceFinder/ServiceFinder';
import { getFamily, getService, publishedFamilies, publishedServices } from '../../data/services';
import { sampleArticles } from '../../journal/sample-articles';
import { getFamilyContent } from '../data/familyContent';
import { nailsHub } from '../data/hubs';
import { FamilyPageV2 } from './FamilyPageV2';
import { ServiceDetailV2 } from './ServiceDetailV2';
import { ServiceHubV2 } from './ServiceHubV2';
import { ServicesIndexV2 } from './ServicesIndexV2';

/**
 * Services side of the Nov 15, 2026 version: the index, the family hub
 * (Tend's service-detail template with an open price menu) and the lighter
 * page each service gets.
 *
 * Nov 23, 2026: the Nails page is now a service hub (ServiceHubV2), the first
 * of the proposed 12 to 15 hubs. Packages are unpublished (massage is back, not bookable, from Nov 24), so their
 * stories are gone; the earlier Nails family page is kept for comparison.
 */
const meta = {
  title: 'Site pages/States & options/Services',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'prototypes-nov-15-2026-·-new-site-services',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };
/** The narrowest phones, 320 pixels wide. */
const narrow = { viewport: { value: 'narrow', isRotated: false } };

/** As the route does: only articles on the family's own topic, never "latest three". */
const about = (familySlug: string) => sampleArticles.filter((a) => a.category === getFamilyContent(familySlug).journalCategory);

const index = () => <ServicesIndexV2 finder={<ServiceFinder services={publishedServices} families={publishedFamilies} />} articles={sampleArticles} />;
const nails = (placeholders: boolean) => () => <ServiceHubV2 hub={nailsHub} articles={about(nailsHub.slug)} placeholders={placeholders} />;
const hub = (slug: string) => () => <FamilyPageV2 family={getFamily(slug)!} articles={about(slug)} />;
const detail = (slug: string) => () => {
  const service = getService(slug)!;
  return <ServiceDetailV2 service={service} articles={about(service.family)} />;
};

export const Index: Story = { render: index };
export const IndexMobile: Story = { name: 'Index · Mobile', globals: mobile, render: index };

export const FamilyHubLashes: Story = { name: 'Family hub · Lashes', render: hub('lashes') };
export const FamilyHubLashesMobile: Story = { name: 'Family hub · Lashes · Mobile', globals: mobile, render: hub('lashes') };
export const FamilyHubHydraFacials: Story = { name: 'Family hub · HydraFacials', render: hub('hydrafacials') };
/** Live template for /services/nails-and-pedicures/ from Nov 23, 2026. Staging shows the photo placeholder. */
export const ServiceHubNails: Story = { name: 'Service hub · Nails', render: nails(true) };
export const ServiceHubNailsMobile: Story = { name: 'Service hub · Nails · Mobile', globals: mobile, render: nails(true) };
/** As a production build renders it: the TODO(client) photo placeholder is hidden. */
export const ServiceHubNailsProduction: Story = { name: 'Service hub · Nails · Production build', render: nails(false) };
/** The family page Nails used before the hub. Kept for comparison; no longer a live route. */
export const FamilyHubNails: Story = { name: 'Family hub · Nails & pedicures (before the hub)', render: hub('nails-and-pedicures') };
export const FamilyHubAddOns: Story = { name: 'Family hub · Add-ons (light)', render: hub('add-ons') };

export const ServiceDetailNails: Story = { name: 'Service detail · Signature Pedicure', render: detail('signature-pedicure') };
export const ServiceDetailNailsMobile: Story = { name: 'Service detail · Signature Pedicure · Mobile', globals: mobile, render: detail('signature-pedicure') };
export const ServiceDetailLashes: Story = { name: 'Service detail · Classic Lash Set', render: detail('classic-lash-extensions') };

/**
 * Nov 24: a single-service page that needs its own copy first. Staging shows a
 * note; nothing is written on Meraki's behalf (src/data/servicePageCopy.mjs).
 */
export const ServiceDetailGelXNeedsCopy: Story = { name: 'Service detail · Gel X, needs its own copy (Nov 24)', render: detail('gel-x-full-set') };

/** Layout only: where Meraki's own paragraphs appear once added. The text is a placeholder, not copy. */
export const ServiceDetailGelXWithCopy: Story = {
  name: 'Service detail · Gel X, with its own copy (layout, Nov 24)',
  render: () => (
    <ServiceDetailV2
      service={getService('gel-x-full-set')!}
      copyOverride={[
        'PLACEHOLDER, layout only. Meraki’s own description of Gel X goes here: what happens at the appointment, how long the set lasts, how it is removed.',
        'PLACEHOLDER. A second paragraph: who it suits, and how it differs from dip powder, structured gel and acrylic.',
      ]}
    />
  ),
};

/** Nov 24: on phones each multi-option service starts folded (name, options, from price, time, Book); "Show prices" opens the table. */
export const FamilyHubLashesMobileFolded: Story = { name: 'Family hub · Lashes · Mobile, folded menu (Nov 24)', globals: mobile, render: hub('lashes') };
export const ServiceHubNailsMobileFolded: Story = { name: 'Service hub · Nails · Mobile, folded sections (Nov 24)', globals: mobile, render: nails(true) };

/** Nov 24: Meraki confirmed massage returns to Lynnfield in January 2027, so its page is published again, not bookable. */
export const FamilyHubMassage: Story = { name: 'Family hub · Massage, returning in January (Nov 24)', render: hub('massage') };
export const FamilyHubMassageMobile: Story = { name: 'Family hub · Massage · Mobile', globals: mobile, render: hub('massage') };

/** Nov 24: the first-time offer band on a family page (facials), shown although it is off on the site. */
export const FamilyHubFacialsOffer: Story = { name: 'Family hub · Facials, with the offer band (Nov 24)', render: () => <FamilyPageV2 family={getFamily('facials')!} articles={about('facials')} offerPreview /> };
/** Nov 24: "Acrylic nails" in the enhancements, no price until Meraki gives one. Superseded Nov 30: the section now shows prices. */
export const ServiceHubNailsAcrylic: Story = { name: 'Service hub · Nails, with Acrylic nails (Nov 24)', render: nails(true) };

/* ── the owner's answers, Nov 30, 2026 ───────────────────── */

/** Nov 30: Acrylic Nails is its own service. Full set $65, refill $50, and $80 / $65 with a gel polish finish (+$15). Both salons. */
export const ServiceDetailAcrylicNov30: Story = { name: 'Service detail · Acrylic nails, prices confirmed (Nov 30)', render: detail('acrylic-nails') };
/** Nov 30: the nails hub lists Acrylic nails with prices, and nail add-ons (finishes, nail art, upgrades) as their own group after the enhancements. */
export const ServiceHubNailsNov30: Story = { name: 'Service hub · Nails, acrylic prices and add-ons apart (Nov 30)', render: nails(true) };
/** Nov 30: a gel application (gel polish only) and a gel manicure (a full manicure finished in gel) are separate services. */
export const ServiceDetailGelApplicationNov30: Story = { name: 'Service detail · Gel application, not a gel manicure (Nov 30)', render: detail('gel-application-on-nails') };
export const ServiceDetailGelManicureNov30: Story = { name: 'Service detail · Gel manicure & pedicure, gel pedicure $65 (Nov 30)', render: detail('gel-manicure-pedicure') };
/** Nov 30: the add-on menu now holds the French finish and nail art as well as the nail and spa upgrades. */
export const FamilyHubAddOnsNov30: Story = { name: 'Family hub · Add-ons, nail finishes and art moved here (Nov 30)', render: hub('add-ons') };
/** Nov 30: massage shows no service names or prices until the therapist returns in January, only the note that it returns. */
export const FamilyHubMassageNov30: Story = { name: 'Family hub · Massage, no prices until January (Nov 30)', render: hub('massage') };
/** Nov 30: Gel X and structured gel show a time range, "45 min to 1 hr", as Meevo does (it depends on the technician). Refills stay "Ask". */
export const ServiceDetailGelXTimeNov30: Story = { name: 'Service detail · Gel X, 45 min to 1 hr (Nov 30)', render: detail('gel-x-full-set') };
export const ServiceDetailStructuredGelTimeNov30: Story = { name: 'Service detail · Structured gel, 45 min to 1 hr (Nov 30)', render: detail('structured-gel') };
/** Nov 30: the combinations table says what the Duo, the Pair and the Package include (Meraki's own names). */
export const ServiceDetailCombinationsNov30: Story = { name: 'Service detail · Combinations, what each includes (Nov 30)', render: detail('manicure-pedicure-combinations') };
/** Nov 30: the copywriter's draft "About Acrylic Nails" copy, waiting for the owner's approval. Staging and Storybook only. */
export const ServiceDetailAcrylicDraftNov30: Story = { tags: ['waiting-on-client'], name: 'Service detail · Acrylic nails, draft copy for approval (Nov 30)', render: detail('acrylic-nails') };
/** Nov 30: draft "About" copy for eight copy-first pages, SEO-checked, waiting for the owner's approval (staging and Storybook only). */
export const DraftBrazilianNov30: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Bikini & Brazilian waxing (Nov 30)', render: detail('bikini-brazilian-waxing') };
export const DraftGelXNov30: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Gel X (Nov 30)', render: detail('gel-x-full-set') };
export const DraftDipNov30: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Dip powder (Nov 30)', render: detail('dip-powder') };
export const DraftClassicLashNov30: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Classic lash extensions (Nov 30)', render: detail('classic-lash-extensions') };
/** Also: "You might also like" now leads with Classic and Russian volume. */
export const DraftLightVolumeNov30: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Light volume lashes, linked to classic and Russian (Nov 30)', render: detail('light-volume-lash-extensions') };
export const DraftRussianVolumeNov30: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Russian volume lashes, linked to classic (Nov 30)', render: detail('russian-volume-lash-extensions') };
export const DraftLashLiftNov30: Story = { tags: ['waiting-on-client'], name: 'Draft copy · ElleeBana lash lift (Nov 30)', render: detail('elleebana-lash-lift') };
export const DraftBrowLaminationNov30: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Brow lamination (Nov 30)', render: detail('brow-lamination') };

/**
 * Dec 8: the three HydraFacial pages are no longer held. The owner confirmed a genuine HydraFacial machine
 * (Dec 2), so the names can be used. Draft copy from the copywriter (Dec 4), staging and Storybook only.
 */
export const DraftSignatureHydraFacialDec8: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Signature HydraFacial (Dec 8)', render: detail('signature-hydrafacial') };
/** Still open with the owner: what the Platinum's added steps are, and anything to know about the hours after one. */
export const DraftPlatinumHydraFacialDec8: Story = { tags: ['waiting-on-client'], name: 'Draft copy · Platinum HydraFacial, two questions open (Dec 8)', render: detail('platinum-hydrafacial') };
/** Dec 8: brow lamination is offered in Lynnfield only (the owner, Dec 2). The page, its title and its FAQ say so, and it cannot be booked for Newburyport. */
export const ServiceDetailBrowLaminationLynnfieldDec8: Story = { tags: ['completed'], name: 'Service detail · Brow lamination, Lynnfield only (Dec 8)', render: detail('brow-lamination') };
/** Dec 8: the brows menu lead and the both-salons FAQ no longer say brow lamination is at both salons. Brow tinting at Newburyport is not confirmed. */
export const FamilyHubBrowsDec8: Story = { tags: ['completed'], name: 'Family hub · Brows, lamination in Lynnfield only (Dec 8)', render: hub('brows') };
/** Dec 8: the Signature Pedicure includes "a callus buff", not "callus work" (the owner, Dec 2). The Callus Foot Treatment is a separate add-on. */
export const ServiceDetailSignaturePedicureCallusDec8: Story = { tags: ['completed'], name: 'Service detail · Signature Pedicure, a callus buff (Dec 8)', render: detail('signature-pedicure') };
/** Dec 8: the lashes page in the copywriter's rewrite. Lash tinting is treated as Lynnfield only until the owner confirms it for Newburyport, and the salons FAQ says so with a link. */
/** Dec 8, 2026: answers that leaned on “many guests” or gave health reassurance are reworded. Questions are unchanged; pregnancy answers start with the doctor. */
export const FamilyHubFacialsClaimsDec8: Story = { tags: ['completed'], name: 'Family hub · Facials, answers without unsupported claims (Dec 8)', render: hub('facials') };
export const FamilyHubHydraFacialsClaimsDec8: Story = { tags: ['completed'], name: 'Family hub · HydraFacials, answers without unsupported claims (Dec 8)', render: hub('hydrafacials') };
export const FamilyHubWaxingClaimsDec8: Story = { tags: ['completed'], name: 'Family hub · Waxing, answers without unsupported claims (Dec 8)', render: hub('waxing') };
/** Dec 8, 2026: the “Clean air” point is left out until the owner confirms the ventilation system, so the list has three. */
export const ServiceHubNailsThreePointsDec8: Story = { tags: ['completed'], name: 'Service hub · Nails, three points we hold ourselves to (Dec 8)', render: nails(false) };
export const FamilyHubLashesDec8: Story = { tags: ['completed'], name: 'Family hub · Lashes, rewritten (Dec 8)', render: hub('lashes') };
/** Dec 8: lash tinting is treated as Lynnfield only until the owner confirms it for Newburyport (Justin, Dec 8). */
export const ServiceDetailLashTintingLynnfieldDec8: Story = { tags: ['completed'], name: 'Service detail · Lash tinting, Lynnfield only for now (Dec 8)', render: detail('lash-tinting') };
/** Dec 8: the waxing page no longer suggests brow tinting or lamination at both salons; that pairing is named for Lynnfield. */
export const FamilyHubWaxingDec8: Story = { tags: ['completed'], name: 'Family hub · Waxing, brow pairing in Lynnfield (Dec 8)', render: hub('waxing') };
/** Dec 8: the scene strip’s lead reads “Four services on the menu”, with no word on how the pictures were made (Justin, Dec 8). */
export const IndexSceneLeadDec8: Story = { tags: ['completed'], name: 'Index · Scene strip lead (Dec 8)', render: index };
/** Dec 11: lash tinting is offered at both salons (the owner, Dec 10). The page lists both salons and both can be booked. */
export const ServiceDetailLashTintingBothDec11: Story = { tags: ['completed'], name: 'Service detail · Lash tinting, both salons (Dec 11)', render: detail('lash-tinting') };
/** Dec 11: brow tinting is offered at both salons (the owner, Dec 10). */
export const ServiceDetailBrowTintingBothDec11: Story = { tags: ['completed'], name: 'Service detail · Brow tinting, both salons (Dec 11)', render: detail('brow-tinting') };
/** Dec 11: the lash lift page no longer names a salon for adding a lash tint. */
export const ServiceDetailLashLiftTintDec11: Story = { tags: ['completed'], name: 'Service detail · Lash lift, add a tint at either salon (Dec 11)', render: detail('elleebana-lash-lift') };
/** Dec 11: the lashes summary and the both-salons answer include lash tinting at both salons. */
export const FamilyHubLashesTintingDec11: Story = { tags: ['completed'], name: 'Family hub · Lashes, tinting at both salons (Dec 11)', render: hub('lashes') };
/** Dec 11: the brows summary and the both-salons answer: brow tinting at both salons, brow lamination in Lynnfield. */
export const FamilyHubBrowsTintingDec11: Story = { tags: ['completed'], name: 'Family hub · Brows, tinting at both salons (Dec 11)', render: hub('brows') };
/** Dec 11: the brow wax pairing names brow tinting at either salon and brow lamination in Lynnfield. */
export const FamilyHubWaxingTintingDec11: Story = { tags: ['completed'], name: 'Family hub · Waxing, brow pairing at either salon (Dec 11)', render: hub('waxing') };
/** Dec 15, link-only batch: Brow Lamination suggests the ElleeBana Lash Lift first, by its menu name. Brow Tinting keeps Facial Waxing. */
export const ServiceDetailBrowLaminationLashLiftDec15: Story = { tags: ['in-review'], name: 'Service detail · Brow lamination suggests the lash lift (Dec 15)', render: detail('brow-lamination') };
/** Dec 16: the family's steps no longer show on services they don't describe (STEPS_HIDDEN_ON). The steps stay on the signature services. */
export const ServiceDetailLashTintingNoStepsDec16: Story = { tags: ['in-review'], name: 'Service detail · Lash tinting without the lash-extension steps (Dec 16)', render: detail('lash-tinting') };
export const ServiceDetailGelXNoStepsDec16: Story = { tags: ['in-review'], name: 'Service detail · Gel X without the manicure steps (Dec 16)', render: detail('gel-x-full-set') };
export const ServiceDetailExpressFacialNoStepsMobileDec16: Story = {
  tags: ['in-review'],
  name: 'Service detail · Express Facial without the Signature Facial steps (Dec 16, mobile)',
  globals: mobile,
  render: detail('express-facial'),
};
export const ServiceDetailSignatureManicureStepsDec16: Story = { tags: ['in-review'], name: 'Service detail · Signature Manicure keeps its steps (Dec 16)', render: detail('signature-manicure') };

/* Dec 16: the owner's approved wording (Dec 15): "About this treatment" on 14 service pages, three headings, two search titles, the lashes table and the facials page. */
export const ServiceDetailSignaturePedicureAboutDec16: Story = { tags: ['in-review'], name: 'Service detail · Signature Pedicure, about this treatment (Dec 16)', render: detail('signature-pedicure') };
export const ServiceDetailSignaturePedicureAboutMobileDec16: Story = {
  tags: ['in-review'],
  name: 'Service detail · Signature Pedicure, about this treatment (Dec 16, mobile)',
  globals: mobile,
  render: detail('signature-pedicure'),
};
export const ServiceDetailGelManicureHeadingDec16: Story = { tags: ['in-review'], name: 'Service detail · Gel manicures and gel pedicures, heading and about (Dec 16)', render: detail('gel-manicure-pedicure') };
export const ServiceDetailBrazilianHeadingDec16: Story = { tags: ['in-review'], name: 'Service detail · Brazilian and bikini waxing, heading and about (Dec 16)', render: detail('bikini-brazilian-waxing') };
export const ServiceDetailRussianVolumeHeadingDec16: Story = { tags: ['in-review'], name: 'Service detail · Russian volume lash extensions, heading, about and lash link (Dec 16)', render: detail('russian-volume-lash-extensions') };
export const ServiceDetailLightVolumeHybridDec16: Story = { tags: ['in-review'], name: 'Service detail · Light volume, hybrid lashes and lash link (Dec 16)', render: detail('light-volume-lash-extensions') };
export const ServiceDetailClassicLashAboutMobileDec16: Story = {
  tags: ['in-review'],
  name: 'Service detail · Classic lash set, about and lash link (Dec 16, mobile)',
  globals: mobile,
  render: detail('classic-lash-extensions'),
};
export const ServiceDetailAcrylicAboutDec16: Story = { tags: ['in-review'], name: 'Service detail · Acrylic nails, about this treatment (Dec 16)', render: detail('acrylic-nails') };
export const ServiceDetailGelXAboutDec16: Story = { tags: ['in-review'], name: 'Service detail · Gel X, about this treatment (Dec 16)', render: detail('gel-x-full-set') };
export const ServiceDetailDipAboutDec16: Story = { tags: ['in-review'], name: 'Service detail · Dip powder, about this treatment (Dec 16)', render: detail('dip-powder') };
export const ServiceDetailLashLiftAboutDec16: Story = { tags: ['in-review'], name: 'Service detail · Lash lift, about this treatment (Dec 16)', render: detail('elleebana-lash-lift') };
export const ServiceDetailBrowLaminationAboutDec16: Story = { tags: ['in-review'], name: 'Service detail · Brow lamination, about this treatment (Dec 16)', render: detail('brow-lamination') };
export const ServiceDetailSignatureHydraFacialAboutDec16: Story = { tags: ['in-review'], name: 'Service detail · Signature HydraFacial, about this treatment (Dec 16)', render: detail('signature-hydrafacial') };
export const ServiceDetailPlatinumHydraFacialAboutDec16: Story = { tags: ['in-review'], name: 'Service detail · Platinum HydraFacial, about this treatment (Dec 16)', render: detail('platinum-hydrafacial') };
export const FamilyHubLashesTableDec16: Story = { tags: ['in-review'], name: 'Family hub · Lash extensions, heading, comparison table and hybrid (Dec 16)', render: hub('lashes') };
export const FamilyHubLashesTableMobileDec16: Story = { tags: ['in-review'], name: 'Family hub · Lash extensions, comparison table (Dec 16, mobile)', globals: mobile, render: hub('lashes') };
export const FamilyHubFacialsRoute1Dec16: Story = { tags: ['in-review'], name: 'Family hub · Facials, Route 1, skincare brands and two questions (Dec 16)', render: hub('facials') };
export const FamilyHubWaxingDoubleDipDec16: Story = { tags: ['in-review'], name: 'Family hub · Waxing, no double-dipping (Dec 16)', render: hub('waxing') };
export const ServiceHubNailsQuestionsDec16: Story = { tags: ['in-review'], name: 'Service hub · Nails, six new questions and answers (Dec 16)', render: nails(false) };
export const ServiceHubNailsQuestionsMobileDec16: Story = { tags: ['in-review'], name: 'Service hub · Nails, six new questions and answers (Dec 16, mobile)', globals: mobile, render: nails(false) };
/** Dec 16: two aftercare lines removed from the HydraFacials page, because their timings disagreed with the salon’s consent form. */
export const FamilyHubHydraFacialsAftercareDec16: Story = { tags: ['in-review'], name: 'Family hub · HydraFacials, two aftercare lines removed (Dec 16)', render: hub('hydrafacials') };
/** Dec 20: the facials question about the Lynnfield salon now says "next to Nova Adventure Park" in place of Starbucks (the owner, Dec 19). */
export const FamilyHubFacialsNovaDec20: Story = { tags: ['in-review'], name: 'Family hub · Facials, Lynnfield next to Nova Adventure Park (Dec 20)', render: hub('facials') };

// Dec 26: two prices the owner confirmed on Dec 17. The waxing and brows pages read the brow waxing price from the same data.
export const ServiceDetailFacialWaxingPriceDec26: Story = { tags: ['in-review'], name: 'Service detail · Facial waxing, brow waxing $20 (Dec 26)', render: detail('facial-waxing') };
export const ServiceDetailLiquidGelPriceDec26: Story = { tags: ['in-review'], name: 'Service detail · Additional nail enhancements, Liquid Gel full set $90 (Dec 26)', render: detail('additional-nail-enhancements') };
export const FamilyHubWaxingPriceDec26: Story = { tags: ['in-review'], name: 'Family hub · Waxing, brow waxing $20 (Dec 26)', render: hub('waxing') };
export const FamilyHubBrowsWaxPriceDec26: Story = { tags: ['in-review'], name: 'Family hub · Brows, the answer that names the brow waxing price (Dec 26)', render: hub('brows') };

// Dec 26: three prices now match the booking system. The brows hub, the menus and the service search read the same price list.
export const ServiceDetailStructuredGelRefillPriceDec26: Story = { tags: ['in-review'], name: 'Service detail · Structured gel, refill $70 (Dec 26)', render: detail('structured-gel') };
export const ServiceDetailDipPowderFillPriceDec26: Story = { tags: ['in-review'], name: 'Service detail · Dip powder, fill $65 (Dec 26)', render: detail('dip-powder') };
export const ServiceDetailBrowLaminationPriceDec26: Story = { tags: ['in-review'], name: 'Service detail · Brow lamination $80 (Dec 26)', render: detail('brow-lamination') };
export const FamilyHubBrowsLaminationPriceDec26: Story = { tags: ['in-review'], name: 'Family hub · Brows, brow lamination $80 (Dec 26)', render: hub('brows') };

// Dec 26: three more prices match the booking system. "Brows from $25" also shows on the home page, the salon pages and the other menus.
export const ServiceDetailBrowTintingPriceDec26: Story = { tags: ['in-review'], name: 'Service detail · Brow tinting $25 (Dec 26)', render: detail('brow-tinting') };
export const FamilyHubBrowsTintingPriceDec26: Story = { tags: ['in-review'], name: 'Family hub · Brows, brow tinting $25 (Dec 26)', render: hub('brows') };
export const ServiceDetailBodyWaxingHalfBackPriceDec26: Story = { tags: ['in-review'], name: 'Service detail · Body waxing, half back $45 (Dec 26)', render: detail('body-waxing') };
export const ServiceDetailGelRemovalPriceDec26: Story = { tags: ['in-review'], name: 'Service detail · Polish and trims, gel removal on its own $15 (Dec 26)', render: detail('polish-trims-removals') };

// Dec 26: the owner’s wording, OK’d Dec 16 and 17. Seven pages get steps of their own, three get a short menu intro, and the note under the prices links Before you book.
export const ServiceDetailLashLiftStepsDec26: Story = { tags: ['in-review'], name: 'Service detail · Lash lift, its own steps (Dec 26)', render: detail('elleebana-lash-lift') };
export const ServiceDetailLashLiftStepsMobileDec26: Story = { tags: ['in-review'], name: 'Service detail · Lash lift, its own steps (Dec 26, mobile)', globals: mobile, render: detail('elleebana-lash-lift') };
export const ServiceDetailLashTintStepsDec26: Story = { tags: ['in-review'], name: 'Service detail · Lash tint, its own steps (Dec 26)', render: detail('lash-tinting') };
export const ServiceDetailGelXStepsDec26: Story = { tags: ['in-review'], name: 'Service detail · Gel X, what’s included (Dec 26)', render: detail('gel-x-full-set') };
export const ServiceDetailAcrylicStepsDec26: Story = { tags: ['in-review'], name: 'Service detail · Acrylic nails, what’s included (Dec 26)', render: detail('acrylic-nails') };
export const ServiceDetailAcrylicStepsMobileDec26: Story = { tags: ['in-review'], name: 'Service detail · Acrylic nails, what’s included (Dec 26, mobile)', globals: mobile, render: detail('acrylic-nails') };
export const ServiceDetailStructuredGelStepsDec26: Story = { tags: ['in-review'], name: 'Service detail · Structured gel, what’s included (Dec 26)', render: detail('structured-gel') };
export const ServiceDetailGelApplicationStepsDec26: Story = { tags: ['in-review'], name: 'Service detail · Gel application, what’s included (Dec 26)', render: detail('gel-application-on-nails') };
export const ServiceDetailDipPowderStepsDec26: Story = { tags: ['in-review'], name: 'Service detail · Dip powder, what happens (Dec 26)', render: detail('dip-powder') };
export const ServiceDetailPolishTrimsIntroDec26: Story = { tags: ['in-review'], name: 'Service detail · Polish and trims, what’s on the menu (Dec 26)', render: detail('polish-trims-removals') };
export const ServiceDetailJuniorMiniIntroDec26: Story = { tags: ['in-review'], name: 'Service detail · Junior and mini, what’s on the menu (Dec 26)', render: detail('junior-mini-nail-care') };
export const ServiceDetailNailEnhancementsIntroDec26: Story = { tags: ['in-review'], name: 'Service detail · Nail enhancements, what’s on the menu and the builder gel refill time (Dec 26)', render: detail('additional-nail-enhancements') };
export const ServiceDetailNailEnhancementsIntroMobileDec26: Story = { tags: ['in-review'], name: 'Service detail · Nail enhancements, what’s on the menu and the builder gel refill time (Dec 26, mobile)', globals: mobile, render: detail('additional-nail-enhancements') };
export const ServiceDetailPlatinumTimeDec26: Story = { tags: ['in-review'], name: 'Service detail · Platinum HydraFacial, 80 minutes (Dec 26)', render: detail('platinum-hydrafacial') };
export const ServiceDetailDeepBikiniDec26: Story = { tags: ['in-review'], name: 'Service detail · Bikini and Brazilian, the deep bikini line (Dec 26)', render: detail('bikini-brazilian-waxing') };
/** The Google review line as the owner chose it: one count for both salons, no stars or rating. */
export const FamilyHubLashesReviewLineDec26: Story = { tags: ['in-review'], name: 'Family hub · Lashes, 327 reviews across both salons (Dec 26)', render: hub('lashes') };
export const ServiceHubNailsReviewLineDec26: Story = { tags: ['in-review'], name: 'Service hub · Nails, the review line added (Dec 26)', render: nails(false) };
export const FamilyHubFacialsReviewLineDec26: Story = { tags: ['in-review'], name: 'Family hub · Facials, 4.7 from the Lynnfield reviews (Dec 26)', render: hub('facials') };
export const FamilyHubHydraFacialsReviewLineDec26: Story = { tags: ['in-review'], name: 'Family hub · HydraFacials, 4.7 from the Lynnfield reviews (Dec 26)', render: hub('hydrafacials') };
/** Dec 26: on phones the top of these pages ran off the right side, because one long button could not wrap. The words fit now and the button wraps. */
export const ServiceDetailPhoneFitPolishDec26: Story = { tags: ['in-review'], name: 'Service detail · Polish and trims fits a phone (Dec 26, mobile)', globals: mobile, render: detail('polish-trims-removals') };
export const ServiceDetailPhoneFitCombosDec26: Story = { tags: ['in-review'], name: 'Service detail · Combinations fits a phone (Dec 26, mobile)', globals: mobile, render: detail('manicure-pedicure-combinations') };
export const ServiceDetailPhoneFitGelXDec26: Story = { tags: ['in-review'], name: 'Service detail · Gel X fits a phone (Dec 26, mobile)', globals: mobile, render: detail('gel-x-full-set') };

/** Dec 26: the “Read each step on the nails & pedicures page” link is gone from seven nail pages. The steps are on this page already, and the nails page has none. */
export const ServiceDetailStepsLinkManicureDec26: Story = { tags: ['in-review'], name: 'Service detail · Signature manicure, no “Read each step” link under the steps (Dec 26)', render: detail('signature-manicure') };
/** Dec 26: at 320 pixels wide the prices and one long button ran off the right side. They fit now. */
export const ServiceDetailGelXNarrowDec26: Story = { tags: ['in-review'], name: 'Service detail · Gel X, the prices fit a narrow phone (Dec 26, 320)', globals: narrow, render: detail('gel-x-full-set') };
export const FamilyHubBrowsNarrowDec26: Story = { tags: ['in-review'], name: 'Family hub · Brows, the guides button fits a narrow phone (Dec 26, 320)', globals: narrow, render: hub('brows') };

/** Dec 29: the Clarifying HydraFacial is no longer offered (the owner, Dec 27), so its page, menu rows and mentions are gone. Its old address leads to the HydraFacials page. */
export const FamilyHubHydraFacialsTwoTiersDec29: Story = { tags: ['in-review'], name: 'Family hub · HydraFacials, two tiers (Dec 29)', render: hub('hydrafacials') };
export const FamilyHubHydraFacialsTwoTiersMobileDec29: Story = { tags: ['in-review'], name: 'Family hub · HydraFacials, two tiers (Dec 29, mobile)', globals: mobile, render: hub('hydrafacials') };
export const ServicesIndexTwoTiersDec29: Story = { tags: ['in-review'], name: 'Services index · HydraFacials, two tiers (Dec 29)', render: index };
export const ServiceDetailPlatinumTwoTiersDec29: Story = { tags: ['in-review'], name: 'Service detail · Platinum HydraFacial, the fuller of two (Dec 29)', render: detail('platinum-hydrafacial') };
/** Dec 29: three times the owner gave on Dec 27. Mini toe polish 10 minutes, Junior Gel Manicure 30, Junior Gel Pedicure 45. */
export const ServiceDetailJuniorMiniTimesDec29: Story = { tags: ['in-review'], name: 'Service detail · Junior and mini, three times added (Dec 29)', render: detail('junior-mini-nail-care') };
export const ServiceDetailJuniorMiniTimesMobileDec29: Story = { tags: ['in-review'], name: 'Service detail · Junior and mini, three times added (Dec 29, mobile)', globals: mobile, render: detail('junior-mini-nail-care') };

/** Dec 29: five one-line descriptions, corrected by the owner on Dec 12. */
export const ServiceDetailExpressManicureLineDec29: Story = { tags: ['in-review'], name: 'Service detail · Express Manicure, corrected description (Dec 29)', render: detail('express-manicure') };
export const ServiceDetailSignatureManicureLineDec29: Story = { tags: ['in-review'], name: 'Service detail · Signature Manicure, corrected description (Dec 29)', render: detail('signature-manicure') };
export const ServiceDetailSignaturePedicureLineDec29: Story = { tags: ['in-review'], name: 'Service detail · Signature Pedicure, corrected description (Dec 29)', render: detail('signature-pedicure') };
export const ServiceDetailSignaturePedicureLineMobileDec29: Story = { tags: ['in-review'], name: 'Service detail · Signature Pedicure, corrected description (Dec 29, mobile)', globals: mobile, render: detail('signature-pedicure') };
export const ServiceDetailSeasonalManicureLineDec29: Story = { tags: ['in-review'], name: 'Service detail · Seasonal Spa Manicure, corrected description (Dec 29)', render: detail('seasonal-spa-manicure') };
export const ServiceDetailSeasonalPedicureLineDec29: Story = { tags: ['in-review'], name: 'Service detail · Seasonal Spa Pedicure, corrected description (Dec 29)', render: detail('seasonal-spa-pedicure') };
export const ServiceHubNailsMensFaqDec29: Story = { tags: ['in-review'], name: 'Service hub · Nails, the men’s question (Dec 29)', render: nails(false) };
