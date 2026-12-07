import type { Meta, StoryObj } from '@storybook/react-vite';
import type { SiteImage } from '../../data/images';
import { portraits } from '../../v2/data/images';
import { Canvas, Sheet } from '../components/Artboard';
import { adFormatKeys, formats, sizeLabel, type AdFormatKey, type Format } from '../data/formats';
import { creativeReviewIds, creativeReviews, priceLine, review, service } from '../data/picks';
import { MenuPriceAd, PortraitCapsuleAd, ReviewCardAd } from './AdCreatives';

/**
 * Static ad creatives as true-size artboards. Each size story shows the three
 * shared layouts side by side; "Single creative" has controls for the copy and
 * an actual-size view for export. Copy rules and export steps: Marketing/Overview.
 */
const meta = {
  title: 'Marketing/Ads',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const portraitKeys = Object.keys(portraits) as (keyof typeof portraits)[];
const serviceSlugs = ['signature-manicure', 'gel-manicure-pedicure', 'dip-powder', 'signature-pedicure', 'gel-x-full-set', 'classic-lash-extensions', 'brow-lamination', 'signature-facial', 'signature-hydrafacial', 'platinum-hydrafacial'];

interface SizeArgs {
  guides: boolean;
}

/** One placement size with all three layouts. Each size shows a different portrait. */
const sizeStory = (format: AdFormatKey, portrait: SiteImage, columns = 3): StoryObj<SizeArgs> => {
  const f: Format = formats[format];
  return {
    args: { guides: false },
    argTypes: { guides: { control: 'boolean', description: 'Show the margin and the platform safe areas' } },
    render: ({ guides }) => (
      <Canvas title={`${f.name}, ${sizeLabel(f)}`} note={`${f.channel}. ${f.use}. ${f.note ?? ''}`}>
        <Sheet columns={columns}>
          <PortraitCapsuleAd format={format} image={portrait} guides={guides} fitHeight={false} />
          <ReviewCardAd format={format} guides={guides} fitHeight={false} />
          <MenuPriceAd format={format} guides={guides} fitHeight={false} />
        </Sheet>
      </Canvas>
    ),
  };
};

// Names are written out because Storybook reads them without running the file.
export const FeedSquare: StoryObj<SizeArgs> = { ...sizeStory('feedSquare', portraits.nails), name: 'Feed square · 1080 × 1080' };
export const FeedPortrait: StoryObj<SizeArgs> = { ...sizeStory('feedPortrait', portraits.greySand), name: 'Feed portrait · 1080 × 1350' };
export const StoryReelCover: StoryObj<SizeArgs> = { ...sizeStory('story', portraits.manMint), name: 'Story / Reel cover · 1080 × 1920' };
export const LinkAd: StoryObj<SizeArgs> = { ...sizeStory('linkAd', portraits.lashProfile, 2), name: 'Link ad · 1200 × 628' };
export const GoogleBusinessProfilePost: StoryObj<SizeArgs> = { ...sizeStory('gbpPost', portraits.brows, 2), name: 'Google Business Profile post · 1200 × 900' };
export const TikTokCover: StoryObj<SizeArgs> = { ...sizeStory('tiktokCover', portraits.lashes), name: 'TikTok cover · 1080 × 1920' };

interface SingleArgs {
  layout: 'Portrait capsule' | 'Review card' | 'Menu price';
  format: AdFormatKey;
  view: 'Fit to canvas' | 'Actual size';
  guides: boolean;
  headline: string;
  subline: string;
  cta: string;
  location: 'Both salons' | 'lynnfield' | 'newburyport';
  portrait: keyof typeof portraits;
  service: string;
  review: string;
  priceLine: string;
  tone: 'white' | 'mint' | 'aqua' | 'blush' | 'deep';
}

/** One creative with every prop on a control. Switch "view" to "Actual size" to export. */
export const SingleCreative: StoryObj<SingleArgs> = {
  name: 'Single creative (controls)',
  args: {
    layout: 'Portrait capsule',
    format: 'feedPortrait',
    view: 'Fit to canvas',
    guides: false,
    headline: '',
    subline: '',
    cta: 'Book now',
    location: 'Both salons',
    portrait: 'nails',
    service: 'signature-manicure',
    review: creativeReviewIds[0],
    priceLine: '',
    tone: 'mint',
  },
  argTypes: {
    layout: { control: 'inline-radio', options: ['Portrait capsule', 'Review card', 'Menu price'] },
    format: { control: 'select', options: adFormatKeys },
    view: { control: 'inline-radio', options: ['Fit to canvas', 'Actual size'] },
    headline: { description: 'Leave empty for the default. Wrap closing words in *asterisks* for the italic accent.' },
    subline: { description: 'Leave empty for the default.' },
    cta: { description: '"Book now" for booking. Anything else is drawn in teal, because cobalt is the booking color.' },
    location: { control: 'inline-radio', options: ['Both salons', 'lynnfield', 'newburyport'] },
    portrait: { control: 'select', options: portraitKeys, if: { arg: 'layout', eq: 'Portrait capsule' } },
    service: { control: 'select', options: serviceSlugs, if: { arg: 'layout', eq: 'Menu price' } },
    review: { control: 'select', options: creativeReviewIds, if: { arg: 'layout', eq: 'Review card' } },
    priceLine: { description: 'Leave empty to use the real from-price and time of the service.' },
    tone: { control: 'inline-radio', options: ['white', 'mint', 'aqua', 'blush', 'deep'] },
  },
  render: (a) => {
    const shared = {
      format: a.format,
      guides: a.guides,
      scale: a.view === 'Actual size' ? 1 : ('fit' as const),
      cta: a.cta || 'Book now',
      tone: a.tone,
    };
    const location = a.location === 'Both salons' ? undefined : a.location;
    return (
      <Canvas>
        {a.layout === 'Portrait capsule' && (
          <PortraitCapsuleAd {...shared} headline={a.headline || undefined} subline={a.subline || undefined} image={portraits[a.portrait]} location={location} priceLine={a.priceLine || undefined} />
        )}
        {a.layout === 'Review card' && <ReviewCardAd {...shared} review={review(a.review)} subline={a.subline || undefined} />}
        {a.layout === 'Menu price' && (
          <MenuPriceAd {...shared} service={a.service} headline={a.headline || undefined} subline={a.subline || undefined} location={location} priceLine={a.priceLine || undefined} />
        )}
      </Canvas>
    );
  },
};

/** The same three layouts carrying the HydraFacial and gift card campaigns. */
export const CampaignExamples: Story = {
  name: 'Campaign examples',
  render: () => (
    <Canvas title="The layouts carrying a campaign" note="HydraFacial in Lynnfield, new guests for nails, and gift cards. Every price, time and review is read from the site data.">
      <Sheet columns={3}>
        <PortraitCapsuleAd format="feedPortrait" fitHeight={false} headline="Your HydraFacial, *in Lynnfield*" subline="Three tiers, each with its price and time up front." image={portraits.hydraGlow} tone="blush" location="lynnfield" priceLine={priceLine(service('signature-hydrafacial'))} />
        <MenuPriceAd format="feedPortrait" fitHeight={false} service="platinum-hydrafacial" tone="mint" />
        <ReviewCardAd format="feedPortrait" fitHeight={false} review={creativeReviews[2]} tone="white" />
        <PortraitCapsuleAd format="feedSquare" fitHeight={false} headline="Fresh nails, *no surprises*" subline="Sterilized tools for every guest. Book online in minutes." priceLine={priceLine(service('signature-manicure'))} />
        <MenuPriceAd format="feedSquare" fitHeight={false} service="dip-powder" />
        <PortraitCapsuleAd format="feedSquare" fitHeight={false} headline="Give the gift of *time off*" subline="Good for any service at either salon. Send one online in minutes." image={portraits.giftCard} focus="38% 30%" tone="aqua" cta="Buy a gift card" />
        <MenuPriceAd format="story" fitHeight={false} service="signature-hydrafacial" />
        <MenuPriceAd format="story" fitHeight={false} service="signature-pedicure" />
        <PortraitCapsuleAd format="story" fitHeight={false} headline="Give the gift of *time off*" subline="Good for any service at either salon. Send one online in minutes." image={portraits.giftCard} focus="38% 30%" tone="mint" cta="Buy a gift card" />
      </Sheet>
    </Canvas>
  ),
};
