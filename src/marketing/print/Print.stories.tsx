import { lookImage } from '../../data/painted';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { SiteImage } from '../../data/images';
import { stills } from '../../v2/data/images';
import { Canvas, Sheet } from '../components/Artboard';
import { campaigns } from '../data/campaigns';
import { formats } from '../data/formats';
import { displayUrl, utmBookUrl, utmUrl } from '../data/utm';
import { EaselPoster, easelPosters } from './EaselPoster';
import { EaselStudy, LivelyPoster, manicureArt, studyDirections, type ManicureArt, type StudyDirection } from './EaselStudies';
import { QrCode } from './QrCode';
import { defaultQrUrl, QrFlyer } from './QrFlyer';
import { encodeQr, qrMaxBytes, type QrLevel } from './qr';
import s from './print.module.css';

/**
 * Print pieces with a real QR code, generated in the browser with no library.
 * Boards are 96 px to the inch. Print to PDF at 100% to keep everything vector.
 */
const meta = {
  title: 'Marketing/Print',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

interface Args {
  headline: string;
  subline: string;
  url: string;
  caption: string;
  location: 'Both salons' | 'lynnfield' | 'newburyport';
  level: QrLevel;
  view: 'Fit to canvas' | 'Actual size';
}

const base: Args = {
  headline: 'Book your next visit *from your phone*',
  subline: 'Choose a salon, a service and a time. Every service lists its price and time before you book.',
  url: defaultQrUrl,
  caption: 'Scan to book',
  location: 'Both salons',
  level: 'M',
  view: 'Fit to canvas',
};

const argTypes = {
  headline: { description: 'Wrap the closing words in *asterisks* for the italic accent.' },
  url: { description: 'The full URL the code opens, with its UTM tags.' },
  location: { control: 'inline-radio', options: ['Both salons', 'lynnfield', 'newburyport'] },
  level: { control: 'inline-radio', options: ['L', 'M', 'Q', 'H'], description: 'QR error correction. M suits print.' },
  view: { control: 'inline-radio', options: ['Fit to canvas', 'Actual size'] },
} as const;

/** Sets the paper to the board's size, so Print > Save as PDF gives one exact page. */
const PageSize = ({ format }: { format: 'letter' | 'tableCard' }) => {
  const { width, height } = format === 'letter' ? formats.printLetter : formats.printTableCard;
  return <style>{`@page { size: ${width / 96}in ${height / 96}in; margin: 0; }`}</style>;
};

const flyer = (format: 'letter' | 'tableCard', image?: SiteImage) => (a: Args) => (
  <Canvas>
    <PageSize format={format} />
    <QrFlyer format={format} image={image} headline={a.headline} subline={a.subline} url={a.url} caption={a.caption} level={a.level} location={a.location === 'Both salons' ? undefined : a.location} scale={a.view === 'Actual size' ? 1 : 'fit'} />
  </Canvas>
);

export const FlyerLetter: StoryObj<Args> = { name: 'Flyer · US Letter', args: base, argTypes, render: flyer('letter') };

export const TableCard: StoryObj<Args> = { name: 'Table card · 4 × 6 in', args: base, argTypes, render: flyer('tableCard') };

const hydraUrl = utmBookUrl({ location: 'lynnfield', service: 'hydrafacials' }, { source: 'print', medium: 'qr', campaign: campaigns.hydrafacial.utmCampaign, content: 'table-card' });

export const TableCardHydraFacial: StoryObj<Args> = {
  name: 'Table card · HydraFacial, Lynnfield',
  args: { ...base, headline: 'Your HydraFacial, *in Lynnfield*', url: hydraUrl, location: 'lynnfield' },
  argTypes,
  render: flyer('tableCard'),
};

const giftUrl = utmUrl('/gift-cards/', { source: 'print', medium: 'qr', campaign: campaigns.giftCards.utmCampaign, content: 'letter-flyer' });

export const FlyerGiftCards: StoryObj<Args> = {
  name: 'Flyer · Gift cards',
  args: {
    ...base,
    headline: 'Give the gift of *time off*',
    subline: 'A Meraki gift card works for any service at either salon, and you can send one online in minutes.',
    url: giftUrl,
    caption: 'Scan to send one',
  },
  argTypes,
  // Painted look: a team member offering the card, which fits the tall frame; the gift scene is too wide for it.
  render: flyer('letter', lookImage(stills.giftCard, 'people/team-gift')),
};

/** The code on its own, with what was encoded. Paste any URL to check it fits. */
export const QrCodeOnly: StoryObj<{ url: string; level: QrLevel }> = {
  name: 'QR code',
  args: { url: defaultQrUrl, level: 'M' },
  argTypes: { level: argTypes.level },
  render: ({ url, level }) => {
    let detail = 'Too long to encode: a labeled placeholder is shown instead.';
    try {
      const code = encodeQr(url, level);
      detail = `Version ${code.version} (${code.size} × ${code.size} modules), level ${code.level}, mask ${code.mask}`;
    } catch {
      /* The placeholder explains itself. */
    }
    return (
      <Canvas title="QR code" note="Generated in the browser by src/marketing/print/qr.ts. Scan it with a phone to check where it goes before printing.">
        <div className={s.checker}>
          <QrCode value={url} level={level} />
          <dl>
            <div>
              <dt>Opens</dt>
              <dd>
                <code>{url}</code>
              </dd>
            </div>
            <div>
              <dt>Printed beside it</dt>
              <dd>{displayUrl(url)}</dd>
            </div>
            <div>
              <dt>Code</dt>
              <dd>{detail}</dd>
            </div>
            <div>
              <dt>Room</dt>
              <dd>
                {new TextEncoder().encode(url).length} of {qrMaxBytes(level)} bytes at level {level}
              </dd>
            </div>
          </dl>
        </div>
      </Canvas>
    );
  },
};

/* ── Easel posters ─────────────────────────────────────── */

const posterNote =
  'Three posters for an easel at the door or in the window, at 22 × 28 in, in the Lively layout picked on Nov 16: a color block, the picture in a tall arch, three stacked words with a brushed underline, a round price badge, four things Meraki stands for and one line beside the QR code. Prices and times are read from the menu. The headlines are draft copy to approve, and no offer or date is shown. Every person is a painted concept, not a real guest or team member.';

const pictures = Object.keys(manicureArt) as ManicureArt[];
const pictureControl = { control: 'inline-radio', options: pictures, description: 'Which of the three manicure pictures to show.' } as const;

export const EaselPosters: StoryObj<{ manicurePicture: ManicureArt }> = {
  name: 'Easel posters · 22 × 28 in',
  args: { manicurePicture: 'standing' },
  argTypes: { manicurePicture: pictureControl },
  render: ({ manicurePicture }) => (
    <Canvas title="Easel posters" note={posterNote}>
      <Sheet columns={3}>
        <LivelyPoster version="facial" fitHeight={false} />
        <LivelyPoster version="manicure" art={manicurePicture} fitHeight={false} />
        <LivelyPoster version="giftCards" fitHeight={false} />
      </Sheet>
    </Canvas>
  ),
};

/** The manicure poster with each of the three new pictures, to pick one. */
export const EaselManicurePictures: StoryObj = {
  name: 'Easel poster · three manicure pictures',
  render: () => (
    <Canvas
      title="Signature Manicure poster: three new pictures"
      note="The first picture had the team member leaning over the customer. These three replace it. Left: at the table, painting the last nail. Middle: standing side by side, showing the finished nails. Right: across the table, choosing a polish. In each the two people sit or stand beside each other. Everything else on the poster is the same."
    >
      <Sheet columns={3}>
        {pictures.map((picture) => (
          <LivelyPoster key={picture} version="manicure" art={picture} fitHeight={false} />
        ))}
      </Sheet>
    </Canvas>
  ),
};

/** One poster at a time, for export. Print to PDF and have it printed at 22 × 28 in. */
export const EaselPosterSingle: StoryObj<{ version: keyof typeof easelPosters; manicurePicture: ManicureArt; view: 'Fit to canvas' | 'Actual size' }> = {
  name: 'Easel poster · one for export',
  args: { version: 'facial', manicurePicture: 'standing', view: 'Fit to canvas' },
  argTypes: {
    version: { control: 'inline-radio', options: ['facial', 'manicure', 'giftCards'] },
    manicurePicture: pictureControl,
    view: { control: 'inline-radio', options: ['Fit to canvas', 'Actual size'] },
  },
  render: ({ version, manicurePicture, view }) => (
    <Canvas>
      <style>{`@page { size: 22in 28in; margin: 0; }`}</style>
      <LivelyPoster version={version} art={manicurePicture} scale={view === 'Actual size' ? 1 : 'fit'} />
    </Canvas>
  ),
};

/** The layout the posters had before Lively was picked, kept for comparison. */
export const EaselPostersEarlier: StoryObj = {
  name: 'Easel posters · earlier layout',
  render: () => (
    <Canvas title="Easel posters, earlier layout" note="The layout from before Nov 16, kept for comparison: the picture beside the headline, a row of four values and a quiet scan line.">
      <Sheet columns={3}>
        <EaselPoster {...easelPosters.facial} fitHeight={false} />
        <EaselPoster {...easelPosters.manicure} fitHeight={false} />
        <EaselPoster {...easelPosters.giftCards} fitHeight={false} />
      </Sheet>
    </Canvas>
  ),
};

/* ── Easel poster: three directions ────────────────────── */

const firstThree: StudyDirection[] = ['editorial', 'gallery', 'lively'];
const playful: StudyDirection[] = ['editorial', 'loop', 'ribbon'];

export const EaselDirections: StoryObj = {
  name: 'Easel poster · three directions',
  render: () => (
    <Canvas
      title="Easel poster: more premium, more elegant, more lively"
      note="The current Signature Manicure poster on the left, then three directions for the same poster. The words, prices, values and QR code are identical in all four, so only the design differs. Editorial lets the picture fill the top edge to edge. Gallery centers everything on a quiet ground with the two people cut out. Lively adds a color block, an arch, a larger headline and a price badge. Pick one and the other two posters follow it."
    >
      <Sheet columns={4}>
        <EaselPoster {...easelPosters.manicure} fitHeight={false} />
        {firstThree.map((direction) => (
          <EaselStudy key={direction} direction={direction} fitHeight={false} />
        ))}
      </Sheet>
    </Canvas>
  ),
};

export const EaselPlayfulLines: StoryObj<{ picture: ManicureArt }> = {
  name: 'Easel poster · editorial with playful lines',
  args: { picture: 'standing' },
  argTypes: { picture: pictureControl },
  render: ({ picture }) => (
    <Canvas
      title="Editorial layout, two more playful versions"
      note="The editorial poster on the left, then the same layout made more fun: the two people are cut out and stand in front of one big looping line on a flat ground. The middle one is blush with an aqua line. The right one is deep teal with a blush ribbon, a white headline and a blush base. The lines were drawn for Meraki in its own colors; the words, prices, values and QR code are unchanged."
    >
      <Sheet columns={3}>
        {playful.map((direction) => (
          <EaselStudy key={direction} direction={direction} art={picture} fitHeight={false} />
        ))}
      </Sheet>
    </Canvas>
  ),
};

/** One direction at full size. */
export const EaselDirectionSingle: StoryObj<{ direction: StudyDirection; picture: ManicureArt }> = {
  name: 'Easel poster · one direction',
  args: { direction: 'lively', picture: 'standing' },
  argTypes: { direction: { control: 'inline-radio', options: Object.keys(studyDirections) }, picture: pictureControl },
  render: ({ direction, picture }) => (
    <Canvas title={studyDirections[direction].label} note={studyDirections[direction].aim}>
      <EaselStudy direction={direction} art={picture} />
    </Canvas>
  ),
};

