/**
 * Every artboard size in the marketing kit. Sizes are true export pixels.
 * Safe areas mark where platform chrome (profile bar, caption, buttons) covers
 * the frame; they are guides taken from the platforms' published advice and
 * change from time to time, so check the current spec before a paid launch.
 */
export interface SafeArea {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Format {
  key: string;
  /** Short name used in story titles and file names. */
  name: string;
  channel: string;
  use: string;
  width: number;
  height: number;
  /** Space covered by platform chrome. Keep text, logos and the button out of it. */
  safe?: SafeArea;
  note?: string;
}

const noSafe: SafeArea = { top: 0, right: 0, bottom: 0, left: 0 };

export const formats = {
  feedSquare: {
    key: 'feed-1080x1080',
    name: 'Feed square',
    channel: 'Instagram and Facebook',
    use: 'Feed ad or post, 1:1',
    width: 1080,
    height: 1080,
  },
  feedPortrait: {
    key: 'feed-1080x1350',
    name: 'Feed portrait',
    channel: 'Instagram and Facebook',
    use: 'Feed ad, post or carousel frame, 4:5',
    width: 1080,
    height: 1350,
    note: 'The profile grid crops to the center, so keep the headline away from the left and right edges.',
  },
  story: {
    key: 'story-1080x1920',
    name: 'Story / Reel cover',
    channel: 'Instagram and Facebook',
    use: 'Story ad, organic story or Reel cover, 9:16',
    width: 1080,
    height: 1920,
    safe: { top: 250, right: 0, bottom: 340, left: 0 },
    note: 'Top 250 px and bottom 340 px sit under the profile bar and the reply or call-to-action bar.',
  },
  linkAd: {
    key: 'link-1200x628',
    name: 'Link ad',
    channel: 'Facebook, and link previews anywhere',
    use: 'Link ad image or Open Graph share image, 1.91:1',
    width: 1200,
    height: 628,
  },
  gbpPost: {
    key: 'gbp-1200x900',
    name: 'Google Business Profile post',
    channel: 'Google Business Profile',
    use: 'Update, offer or event post photo, 4:3',
    width: 1200,
    height: 900,
    note: 'Google crops post photos differently on Search and Maps. Keep the important content in the middle.',
  },
  tiktokCover: {
    key: 'tiktok-1080x1920',
    name: 'TikTok cover',
    channel: 'TikTok',
    use: 'Video cover or still for a photo post, 9:16',
    width: 1080,
    height: 1920,
    safe: { top: 160, right: 140, bottom: 480, left: 0 },
    note: 'Bottom 480 px sits under the caption, and the right 140 px under the button rail.',
  },
  highlightCover: {
    key: 'highlight-1080x1920',
    name: 'Highlight cover',
    channel: 'Instagram',
    use: 'Story highlight cover. Instagram shows the center as a circle.',
    width: 1080,
    height: 1920,
  },
  email: {
    key: 'email-600',
    name: 'Email',
    channel: 'Email',
    use: 'Single column, 600 px wide, any height',
    width: 600,
    height: 0,
  },
  printLetter: {
    key: 'print-letter',
    name: 'Flyer, US Letter',
    channel: 'Print',
    use: '8.5 × 11 in at 96 dpi. Print to PDF from the browser to keep type and the QR code as vectors.',
    width: 816,
    height: 1056,
  },
  printPoster: {
    key: 'print-22x28',
    name: 'Easel poster, 22 × 28 in',
    channel: 'Print',
    use: '22 × 28 in at 50 px to the inch, for an easel or a window. Print to PDF and have it printed at 22 × 28 in: type and the QR code stay vector.',
    width: 1100,
    height: 1400,
  },
  printTableCard: {
    key: 'print-4x6',
    name: 'Table card, 4 × 6 in',
    channel: 'Print',
    use: '4 × 6 in at 96 dpi, for the front desk, nail stations and treatment rooms',
    width: 384,
    height: 576,
  },
} satisfies Record<string, Format>;

export type FormatKey = keyof typeof formats;

/** The six paid placements, in the order the Ads stories show them. */
export const adFormatKeys = ['feedSquare', 'feedPortrait', 'story', 'linkAd', 'gbpPost', 'tiktokCover'] as const satisfies readonly FormatKey[];
export type AdFormatKey = (typeof adFormatKeys)[number];

export const safeOf = (format: Format): SafeArea => format.safe ?? noSafe;

export type Shape = 'tall' | 'portrait' | 'square' | 'landscape' | 'wide';

/** Layouts are written once per shape, not once per size. */
export const shapeOf = ({ width, height }: { width: number; height: number }): Shape => {
  const ratio = width / height;
  if (ratio > 1.6) return 'wide';
  if (ratio > 1.1) return 'landscape';
  if (ratio >= 0.95) return 'square';
  if (ratio >= 0.7) return 'portrait';
  return 'tall';
};

export const sizeLabel = (f: { width: number; height: number }) => (f.height ? `${f.width} × ${f.height} px` : `${f.width} px wide`);
