import type { Meta, StoryObj } from '@storybook/react-vite';
import { images } from '../../data/images';
import { stills } from '../../v2/data/images';
import { Canvas, Sheet } from '../components/Artboard';
import { creativeReviewIds, review } from '../data/picks';
import { CarouselFrames, GiftCardPost, HighlightCover, highlightCovers, HighlightRow, HoursCard, hydrafacialCarousel, newGuestCarousel, ReviewQuote, SeasonalGiftPost, ServiceSpotlight } from './SocialTemplates';

/**
 * Organic post templates for Instagram, Facebook and TikTok, as true-size
 * artboards. Organic posts cannot carry a link, so they point to the bio link;
 * tag that link as described in Marketing/Overview.
 */
const meta = {
  title: 'Marketing/Social',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const view = { control: 'inline-radio', options: ['Fit to canvas', 'Actual size'] } as const;
const scaleOf = (v: string) => (v === 'Actual size' ? 1 : ('fit' as const));
const spotlightSlugs = ['seasonal-spa-pedicure', 'seasonal-spa-manicure', 'signature-manicure', 'gel-x-full-set', 'structured-gel', 'elleebana-lash-lift', 'brow-lamination', 'signature-facial', 'signature-hydrafacial'];

export const ServiceSpotlightPost: StoryObj<{ service: string; kicker: string; tone: 'white' | 'mint' | 'blush' | 'aqua' | 'deep'; view: string }> = {
  name: 'Service spotlight',
  args: { service: 'seasonal-spa-pedicure', kicker: 'On the menu', tone: 'mint', view: 'Fit to canvas' },
  argTypes: { service: { control: 'select', options: spotlightSlugs }, tone: { control: 'inline-radio', options: ['white', 'mint', 'blush', 'aqua', 'deep'] }, view },
  render: (a) => (
    <Canvas>
      <ServiceSpotlight service={a.service} kicker={a.kicker} tone={a.tone} scale={scaleOf(a.view)} />
    </Canvas>
  ),
};

export const ReviewQuotePost: StoryObj<{ review: string; tone: 'deep' | 'mint' | 'white' | 'blush'; view: string }> = {
  name: 'Review quote',
  args: { review: creativeReviewIds[1], tone: 'deep', view: 'Fit to canvas' },
  argTypes: { review: { control: 'select', options: creativeReviewIds }, tone: { control: 'inline-radio', options: ['deep', 'mint', 'white', 'blush'] }, view },
  render: (a) => (
    <Canvas>
      <ReviewQuote review={review(a.review)} tone={a.tone} scale={scaleOf(a.view)} />
    </Canvas>
  ),
};

const hoursArgTypes = { today: { control: 'inline-radio', options: [0, 1, 2], description: '0 weekdays, 1 Saturday, 2 Sunday and holidays' }, view } as const;

export const OpenTodayLynnfield: StoryObj<{ today: 0 | 1 | 2; view: string }> = {
  name: 'Open today · Lynnfield',
  args: { today: 0, view: 'Fit to canvas' },
  argTypes: hoursArgTypes,
  render: (a) => (
    <Canvas>
      <HoursCard location="lynnfield" today={a.today} scale={scaleOf(a.view)} />
    </Canvas>
  ),
};

export const OpenTodayNewburyport: StoryObj<{ today: 0 | 1 | 2; view: string }> = {
  name: 'Open today · Newburyport',
  args: { today: 1, view: 'Fit to canvas' },
  argTypes: hoursArgTypes,
  render: (a) => (
    <Canvas>
      <HoursCard location="newburyport" today={a.today} scale={scaleOf(a.view)} />
    </Canvas>
  ),
};

const giftImages = { 'Still life': stills.giftCard, 'Meraki gift card photo': images.giftCards };

export const GiftCardReminder: StoryObj<{ headline: string; body: string; cta: string; image: keyof typeof giftImages; tone: 'deep' | 'mint' | 'aqua' | 'blush'; view: string }> = {
  name: 'Gift card reminder',
  args: { headline: 'Give the gift of *time off*', body: 'Good for any service at either salon. Send one online in minutes.', cta: 'Buy a gift card', image: 'Still life', tone: 'deep', view: 'Fit to canvas' },
  argTypes: {
    image: { control: 'inline-radio', options: Object.keys(giftImages), description: 'The still life shows a blank card. Meraki’s own card photo names massage, which is not offered now.' },
    tone: { control: 'inline-radio', options: ['deep', 'mint', 'aqua', 'blush'] },
    view,
  },
  render: (a) => (
    <Canvas>
      <GiftCardPost headline={a.headline} body={a.body} cta={a.cta} image={giftImages[a.image]} tone={a.tone} scale={scaleOf(a.view)} />
    </Canvas>
  ),
};

export const GiftCardSeasonal: StoryObj<{ kicker: string; headline: string; body: string; cta: string; tone: 'deep' | 'white' | 'mint' | 'blush'; view: string }> = {
  name: 'Gift card · seasonal',
  args: { kicker: 'Holiday gifting', headline: 'Give the gift of *time off*', body: 'A Meraki gift card works for any service at either salon. Send one online in minutes.', cta: 'Buy a gift card', tone: 'deep', view: 'Fit to canvas' },
  argTypes: { tone: { control: 'inline-radio', options: ['deep', 'white', 'mint', 'blush'] }, view },
  render: (a) => (
    <Canvas>
      <SeasonalGiftPost kicker={a.kicker} headline={a.headline} body={a.body} cta={a.cta} tone={a.tone} scale={scaleOf(a.view)} />
    </Canvas>
  ),
};

export const Carousel: Story = {
  name: 'Carousel · 4 frames',
  render: () => (
    <Canvas title="Carousel: cover, two content frames, call to action" note="Four 1080 × 1350 frames. Export each board on its own and upload them in order.">
      <Sheet columns={4}>
        <CarouselFrames content={newGuestCarousel} fitHeight={false} />
      </Sheet>
    </Canvas>
  ),
};

export const CarouselHydraFacial: Story = {
  name: 'Carousel · HydraFacial tiers',
  render: () => (
    <Canvas title="The same template carrying the HydraFacial campaign" note="Prices and times are read from the menu data.">
      <Sheet columns={4}>
        <CarouselFrames content={hydrafacialCarousel} fitHeight={false} />
      </Sheet>
    </Canvas>
  ),
};

export const HighlightCovers: StoryObj<{ guides: boolean }> = {
  name: 'Highlight covers',
  args: { guides: true },
  argTypes: { guides: { control: 'boolean', description: 'Show the circle Instagram keeps' } },
  render: ({ guides }) => (
    <Canvas title="Instagram highlight covers" note="Six 1080 × 1920 covers. Instagram shows the center of each as a circle, as in the row below; the dashed ring on the boards marks that crop.">
      <HighlightRow />
      <Sheet columns={6}>
        {highlightCovers.map((h) => (
          <HighlightCover key={h.label} name={h.label} icon={h.icon} guides={guides} fitHeight={false} />
        ))}
      </Sheet>
    </Canvas>
  ),
};
