/**
 * Illustrated collateral: ads, deck slides and logo treatments built from the
 * painted illustration system (customers, team, elements,
 * steps and service scenes). Review material, generated on Nov 16, 2026.
 *
 * Every person shown is invented. The logo is always the real file, drawn as a
 * mask by BrandLogo or StackedLogo; nothing here redraws the swan.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { SiteImage } from '../../data/images';
import { families } from '../../data/services';
import { art, swan, team } from '../../docs/design-system/illustration-system';
import { Accent } from '../../lib/Accent';
import { asset } from '../../lib/asset';
import { locationsV2 } from '../../v2/data/site';
import { Artboard, type ArtboardProps } from '../components/Artboard';
import { BrandLogo, CtaChip, Eyebrow, StarRow, ctaKind, cx, toneClass, type Tone } from '../components/brand';
import c from '../components/creative.module.css';
import { formats, type AdFormatKey } from '../data/formats';
import { addressLine, creativeReviews, whereLine } from '../data/picks';
import s from './illustrated.module.css';

const sceneNames = ['manicure', 'pedicure', 'lashes', 'brows', 'facial', 'consultation', 'waxing', 'front-desk', 'gift', 'friends', 'reveal'] as const;
export type SceneName = (typeof sceneNames)[number];

/** Staff and customers together, one scene per kind of visit. */
export const scenes = Object.fromEntries(sceneNames.map((name) => [name, art(`scenes/${name}`)])) as Record<SceneName, SiteImage>;

export const sceneLabels: Record<SceneName, string> = {
  manicure: 'Manicure',
  pedicure: 'Pedicure',
  lashes: 'Lash extensions',
  brows: 'Brow tinting',
  facial: 'Facial',
  consultation: 'Skin consultation (HydraFacial, no machine drawn)',
  waxing: 'Waxing',
  'front-desk': 'Front desk welcome',
  gift: 'Giving a gift card',
  friends: 'Pedicures with a friend',
  reveal: 'The finished manicure',
};

/** Tall versions with clear space for a headline. */
export const tall = {
  manicure: art('scenes/tall-manicure'),
  pedicure: art('scenes/tall-pedicure'),
  lashes: art('scenes/tall-lashes'),
  facial: art('scenes/tall-facial'),
  storyManicure: art('scenes/story-manicure'),
  storyGift: art('scenes/story-gift'),
};

export { swan };

const decor = (key: string): SiteImage => ({ ...art(key), alt: '' });
const Img = ({ image, className, style }: { image: SiteImage; className?: string; style?: CSSProperties }) => <img className={className} style={style} src={image.src} alt={image.alt} width={image.width} height={image.height} />;

/** The stacked lockup (swan above wordmark) as a mask, so it takes the tone's logo color. */
export function StackedLogo({ className }: { className?: string }) {
  const mask = `url("${asset('/brand/meraki-stacked.svg')}") center / contain no-repeat`;
  return <span className={cx(s.stacked, className)} role="img" aria-label="Meraki Spa" style={{ mask, WebkitMask: mask }} />;
}

/* ── Ads ──────────────────────────────────────────────── */

export interface FrameProps {
  format?: AdFormatKey;
  scale?: ArtboardProps['scale'];
  fitHeight?: boolean;
  guides?: boolean;
  label?: boolean;
}

const frame = ({ format = 'feedSquare', scale, fitHeight, guides, label }: FrameProps) => ({ format: formats[format], scale, fitHeight, guides, label });

export interface SceneAdProps extends FrameProps {
  image: SiteImage;
  /** Wrap the closing words in *asterisks* for the italic accent. */
  headline: string;
  /** A short fact beside the button: a price, a salon. */
  detail?: string;
  cta?: string;
  tone?: Tone;
  /** Keep the button under the headline, for pictures whose lower part is busy. */
  buttonOnTop?: boolean;
}

/** The scene fills the board and the copy sits in the clear space painted above it. For portrait and story sizes. */
export function BleedAd({ image, headline, detail = whereLine(), cta = 'Book now', tone = 'mint', format = 'feedPortrait', buttonOnTop, ...rest }: SceneAdProps) {
  return (
    <Artboard {...frame({ format, ...rest })}>
      <div className={cx(c.creative, toneClass(tone), s.bleed, buttonOnTop && s.bleedStack)}>
        <Img image={image} className={s.bleedArt} />
        <div className={s.bleedTop}>
          <BrandLogo />
          <p className={c.headline}>
            <Accent text={headline} />
          </p>
        </div>
        <div className={s.foot}>
          <CtaChip kind={ctaKind(cta)}>{cta}</CtaChip>
          <p className={c.where}>{detail}</p>
        </div>
      </div>
    </Artboard>
  );
}

/** Copy on a flat tone, the scene in a rounded card. For square, landscape and wide sizes. */
export function CardAd({ image, headline, detail = whereLine(), cta = 'Book now', tone = 'white', focus, ...rest }: SceneAdProps & { focus?: string }) {
  return (
    <Artboard {...frame(rest)}>
      <div className={cx(c.creative, toneClass(tone), s.cardAd)}>
        <BrandLogo className={s.cardBrand} />
        <p className={cx(c.headline, s.cardHead)}>
          <Accent text={headline} />
        </p>
        <div className={cx(s.foot, s.cardFoot)}>
          <CtaChip kind={ctaKind(cta)}>{cta}</CtaChip>
          <p className={c.where}>{detail}</p>
        </div>
        <Img image={image} className={s.cardArt} style={focus ? { objectPosition: focus } : undefined} />
      </div>
    </Artboard>
  );
}

/* ── Deck slides, 16:9 ─────────────────────────────────── */

const SLIDE = { width: 1920, height: 1080 };

function Slide({ name, tone = 'white', layout, ground, children, ...rest }: { name: string; tone?: Tone; layout: string; /** Matches the slide to a painting's own flat ground, so the picture joins without a seam. */ ground?: string; children: ReactNode } & Pick<ArtboardProps, 'scale' | 'fitHeight' | 'label'>) {
  return (
    <Artboard {...SLIDE} name={name} {...rest}>
      <div className={cx(c.creative, toneClass(tone), s.slide, s[layout])} style={ground ? ({ '--c-bg': ground } as CSSProperties) : undefined}>
        {children}
      </div>
    </Artboard>
  );
}

type SlideProps = Pick<ArtboardProps, 'scale' | 'fitHeight' | 'label'>;

export const TitleSlide = (p: SlideProps) => (
  <Slide name="Title" tone="mint" layout="split" {...p}>
    <div className={s.col}>
      <BrandLogo className={s.bigLogo} />
      <p className={cx(c.headline, s.h1)}>
        <Accent text="Self-care you’ll *look forward to*" />
      </p>
      <p className={c.sub}>A nail salon in Lynnfield and Newburyport, Massachusetts.</p>
    </div>
    <Img image={scenes.manicure} className={s.art} />
  </Slide>
);

export const SectionSlide = (p: SlideProps) => (
  <Slide name="Section divider" tone="deep" layout="section" ground="#144240" {...p}>
    <div className={s.col}>
      <Eyebrow>Section</Eyebrow>
      <p className={cx(c.headline, s.h1)}>
        <Accent text="What we *do*" />
      </p>
    </div>
    <Img image={decor('lockups/team-deep')} className={s.sectionArt} />
  </Slide>
);

const familySpots: [slug: string, step: string][] = [
  ['nails-and-pedicures', 'nails-polish'],
  ['lashes', 'lashes-apply'],
  ['brows', 'brows-tint'],
  ['facials', 'facial-mask'],
  ['hydrafacials', 'hydra-hydrate'],
  ['waxing', 'wax-apply'],
];

export const ServicesSlide = (p: SlideProps) => (
  <Slide name="Services" layout="stack" {...p}>
    <p className={cx(c.headline, s.h2)}>
      <Accent text="Find the right *service for you.*" />
    </p>
    <ul className={s.services}>
      {familySpots.map(([slug, step]) => {
        const family = families.find((f) => f.slug === slug)!;
        return (
          <li key={slug}>
            <span className={s.spot}>
              <Img image={decor(`steps/${step}`)} />
            </span>
            <b>{family.name}</b>
            <span>{family.summary}</span>
          </li>
        );
      })}
    </ul>
    <p className={c.where}>Facials and HydraFacials are offered at our Lynnfield salon.</p>
  </Slide>
);

export const SceneSlide = (p: SlideProps) => (
  <Slide name="Image and text" layout="split" {...p}>
    <Img image={scenes.pedicure} className={s.art} />
    <div className={s.col}>
      <Eyebrow>Nails &amp; pedicures</Eyebrow>
      <p className={cx(c.headline, s.h2)}>
        <Accent text="Fresh nails, *no surprises*" />
      </p>
      <ul className={s.bullets}>
        <li>Every service lists its base price and time.</li>
        <li>Tools are sterilized or single-use.</li>
        <li>Both salons are open seven days a week.</li>
      </ul>
    </div>
  </Slide>
);

export function ProofSlide(p: SlideProps) {
  const review = creativeReviews[0];
  return (
    <Slide name="Proof" tone="mint" layout="proof" {...p}>
      <StarRow rating={review.rating} />
      <p className={cx(c.headline, s.quote)}>“{review.text}”</p>
      <p className={c.where}>{review.author}, Google review</p>
      <div className={s.ratings}>
        {locationsV2.map((l) => (
          <p key={l.slug}>
            <b>{l.rating.toFixed(1)}</b>
            <span>
              {l.name} · {l.reviewCount} Google reviews
            </span>
          </p>
        ))}
      </div>
    </Slide>
  );
}

export const TeamSlide = (p: SlideProps) => (
  <Slide name="Team" layout="stack" {...p}>
    <p className={cx(c.headline, s.h2)}>
      <Accent text="The people *you’ll meet*" />
    </p>
    <ul className={s.team}>
      {team.map((m) => (
        <li key={m.key}>
          <Img image={{ ...m.image, alt: '' }} />
          <b>Name to come</b>
          <span>{m.role}</span>
        </li>
      ))}
    </ul>
  </Slide>
);

export const ClosingSlide = (p: SlideProps) => (
  <Slide name="Closing" tone="mint" layout="closing" {...p}>
    <StackedLogo className={s.closingLogo} />
    <p className={cx(c.headline, s.h2)}>
      <Accent text="A little time for you *is never wasted.*" />
    </p>
    <CtaChip kind="book">Book now</CtaChip>
    <div className={s.addresses}>
      {locationsV2.map((l) => (
        <p key={l.slug}>
          <b>{l.name}</b>
          <span>{addressLine(l)}</span>
        </p>
      ))}
    </div>
  </Slide>
);

/* ── Logo treatments ───────────────────────────────────── */

const TILE = { width: 1080, height: 1080 };

function Tile({ name, tone, children, ...rest }: { name: string; tone: Tone; children: ReactNode } & SlideProps) {
  return (
    <Artboard {...TILE} name={name} {...rest}>
      <div className={cx(c.creative, toneClass(tone), s.tile)}>{children}</div>
    </Artboard>
  );
}

/** The lockup on each brand ground. */
export const LogoColourways = (p: SlideProps) => (
  <>
    {(['white', 'mint', 'blush', 'aqua', 'deep'] as const).map((tone) => (
      <Tile key={tone} name={`Lockup on ${tone}`} tone={tone} {...p}>
        <StackedLogo className={s.tileLogo} />
      </Tile>
    ))}
  </>
);

const BOARD = {
  square: { width: 1080, height: 1080 },
  wide: { width: 1920, height: 1080 },
  tall: { width: 1080, height: 1920 },
} as const;

/**
 * One painted person and the real logo, with nothing else on the board. Each
 * portrait was painted with the empty space the logo sits in.
 */
export const personLockups = {
  customer: { name: 'Lockup with a customer', image: 'lockups/customer-mint', shape: 'square', logo: 'var(--color-aqua-500)' },
  team: { name: 'Lockup with a team member', image: 'lockups/team-deep', shape: 'square', logo: 'var(--color-white)' },
  guest: { name: 'Lockup with a customer, sand', image: 'lockups/customer-sand', shape: 'square', logo: 'var(--color-deep-700)' },
  pair: { name: 'Lockup with team and customer, 16:9', image: 'lockups/pair-wide', shape: 'wide', logo: 'var(--color-deep-700)' },
  welcome: { name: 'Lockup with a team member, 9:16', image: 'lockups/team-tall', shape: 'tall', logo: 'var(--color-deep-700)' },
} as const;

export type PersonLockup = keyof typeof personLockups;

export function LogoWithPerson({ pick, ...rest }: { pick: PersonLockup } & SlideProps) {
  const { name, image, shape, logo } = personLockups[pick];
  return (
    <Artboard {...BOARD[shape]} name={name} {...rest}>
      <div className={cx(c.creative, toneClass('white'), s.person, s[`person-${shape}`])} style={{ '--c-logo': logo } as CSSProperties}>
        <Img image={decor(image)} className={s.personArt} />
        <StackedLogo className={s.personLogo} />
      </div>
    </Artboard>
  );
}

/**
 * The painted swan above the real wordmark. A campaign treatment, not a
 * replacement for the logo: the wordmark is the real file, the swan is a drawing.
 */
export const PaintedSwanLockup = (p: SlideProps) => (
  <Tile name="Painted swan with the wordmark" tone="mint" {...p}>
    <Img image={swan.float} className={s.lockupSwan} />
    <BrandLogo variant="wordmark" className={s.lockupWord} />
  </Tile>
);

export const SwanAvatar = (p: SlideProps) => (
  <Tile name="Profile picture" tone="aqua" {...p}>
    <BrandLogo variant="swan" className={s.swanOnly} />
  </Tile>
);
