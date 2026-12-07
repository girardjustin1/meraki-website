import type { Meta, StoryObj } from '@storybook/react-vite';
import { Canvas, Sheet } from '../components/Artboard';
import { priceLine, service } from '../data/picks';
import {
  BleedAd,
  CardAd,
  ClosingSlide,
  LogoColourways,
  LogoWithPerson,
  PaintedSwanLockup,
  ProofSlide,
  SceneSlide,
  SectionSlide,
  ServicesSlide,
  SwanAvatar,
  TeamSlide,
  TitleSlide,
  sceneLabels,
  scenes,
  swan,
  tall,
  type SceneName,
} from './Illustrated';
import { GooseConcepts, LogoLoop, LoopFrames, type LoopTone } from './LogoLoop';
import l from './logoLoop.module.css';
import s from './illustrated.module.css';

/**
 * Collateral built from the painted illustration system: staff and customers
 * together in service scenes, then ads, deck slides and logo treatments made from
 * them, and a looping logo animation that starts and rests on the real logo files. Concepts for review, generated on Nov 16, 2026.
 * Every person is invented; the logo is always the real file.
 */
const meta = {
  title: 'Marketing/Illustrated collateral',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const fit = { fitHeight: false } as const;

export const Scenes: Story = {
  render: () => (
    <Canvas title="Service scenes" note="Staff and customers together, one scene per kind of visit. Each can stand where a photograph would: a hero, a card, a slide, an ad. Settings are kept to a table, a chair or a bed on a flat color, so no scene claims to show a real room.">
      <div className={s.scenes}>
        {(Object.keys(scenes) as SceneName[]).map((name) => (
          <figure key={name}>
            <img src={scenes[name].src} alt={scenes[name].alt} width={scenes[name].width} height={scenes[name].height} loading="lazy" />
            <figcaption>{sceneLabels[name]}</figcaption>
          </figure>
        ))}
      </div>
    </Canvas>
  ),
};

const manicure = priceLine(service('signature-manicure'));
const pedicure = priceLine(service('signature-pedicure'));
const lashes = priceLine(service('classic-lash-extensions'));
const facial = priceLine(service('signature-facial'));

export const AdsPortraitAndStory: Story = {
  name: 'Ads · portrait and story',
  render: () => (
    <Canvas title="Ads, portrait and story" note="The scene is painted with clear space above it, so the headline sits on the picture itself. Headlines are lines already on the site. Prices and times are read from the menu.">
      <Sheet columns={4}>
        <BleedAd image={tall.manicure} headline="Hands and feet, *your way.*" detail={manicure} tone="mint" {...fit} />
        <BleedAd image={tall.pedicure} headline="A little time for you *is never wasted.*" detail={pedicure} tone="mint" {...fit} />
        <BleedAd image={tall.lashes} headline="Lashes with *lift.*" detail={lashes} tone="blush" {...fit} />
        <BleedAd image={tall.facial} headline="Skin, *rejuvenated.*" detail={`${facial} · Lynnfield`} tone="aqua" {...fit} />
        <BleedAd format="story" image={tall.storyManicure} headline="Self-care you’ll *look forward to*" tone="mint" {...fit} />
        <BleedAd format="story" image={tall.storyGift} headline="Give the gift of *time off*" cta="Buy a gift card" detail="Sent by email in minutes" tone="blush" {...fit} />
      </Sheet>
    </Canvas>
  ),
};

export const AdsSquareAndWide: Story = {
  name: 'Ads · square and wide',
  render: () => (
    <Canvas title="Ads, square and wide" note="Copy on a flat brand color, the scene in a rounded card.">
      <Sheet columns={3}>
        <CardAd image={scenes.manicure} headline="Fresh nails, *no surprises*" detail={manicure} {...fit} />
        <CardAd image={scenes.friends} headline="Hands and feet, *your way.*" tone="mint" {...fit} />
        <CardAd image={scenes.gift} headline="Give the gift of *time off*" cta="Buy a gift card" tone="deep" {...fit} />
      </Sheet>
      <div className={s.next} />
      <Sheet columns={2}>
        <CardAd format="linkAd" image={scenes['front-desk']} headline="Self-care you’ll *look forward to*" tone="mint" focus="50% 30%" {...fit} />
        <CardAd format="linkAd" image={scenes.reveal} headline="Nails that fit *your week*" detail={manicure} focus="60% 30%" {...fit} />
        <CardAd format="gbpPost" image={scenes.brows} headline="Brows, *defined.*" tone="mint" focus="60% 30%" {...fit} />
        <CardAd format="gbpPost" image={scenes.waxing} headline="Smooth, *start to finish.*" tone="blush" {...fit} />
      </Sheet>
    </Canvas>
  ),
};

export const Deck: Story = {
  render: () => (
    <Canvas title="Deck slides, 16:9" note="Seven slide layouts at 1920 × 1080: title, section divider, services, image and text, proof, team and closing. The review and the ratings are real. Team names are left blank. “What we do” and “The people you’ll meet” are sample headings.">
      <Sheet columns={2}>
        <TitleSlide {...fit} />
        <SectionSlide {...fit} />
        <ServicesSlide {...fit} />
        <SceneSlide {...fit} />
        <ProofSlide {...fit} />
        <TeamSlide {...fit} />
        <ClosingSlide {...fit} />
      </Sheet>
    </Canvas>
  ),
};

export const LogoTreatments: Story = {
  name: 'Logo treatments',
  render: () => (
    <Canvas title="Logo treatments" note="The real Meraki logo files on each brand color, then with one painted person and nothing else: a customer, a team member, or the two together. Each portrait was painted with the empty space the logo sits in. Last, the swan alone as a profile picture. The swan is never redrawn.">
      <Sheet columns={5}>
        <LogoColourways {...fit} />
      </Sheet>
      <div className={s.next} />
      <Sheet columns={3}>
        <LogoWithPerson pick="customer" {...fit} />
        <LogoWithPerson pick="team" {...fit} />
        <LogoWithPerson pick="guest" {...fit} />
      </Sheet>
      <div className={s.next} />
      <Sheet columns={1}>
        <LogoWithPerson pick="pair" {...fit} />
      </Sheet>
      <div className={s.next} />
      <Sheet columns={3}>
        <LogoWithPerson pick="welcome" {...fit} />
        <SwanAvatar {...fit} />
      </Sheet>
    </Canvas>
  ),
};

export const Swan: Story = {
  render: () => (
    <Canvas title="The swan" note="The swan painted as a character in the same hand, and what it can do: a calm ad with no person in it, a companion to a guest, a gift motif. It is not the logo. The logo is always the real file; where the painted swan appears in a lockup, the wordmark beneath it is still the real one.">
      <div className={s.scenes}>
        {[swan.glide, swan.withCustomer, swan.pair, swan.evening].map((image) => (
          <figure key={image.src}>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
          </figure>
        ))}
      </div>
      <div className={s.next} />
      <Sheet columns={3}>
        <BleedAd format="story" image={swan.story} headline="A little time for you *is never wasted.*" tone="mint" buttonOnTop {...fit} />
        <CardAd image={swan.withCustomer} headline="Self-care you’ll *look forward to*" {...fit} />
        <PaintedSwanLockup {...fit} />
      </Sheet>
      <div className={s.next} />
      <Sheet columns={2}>
        <BleedAd format="linkAd" image={swan.evening} headline="A little time for you *is never wasted.*" tone="deep" {...fit} />
        <CardAd format="linkAd" image={swan.pair} headline="Give the gift of *time off*" cta="Buy a gift card" detail="Good for any service" tone="mint" focus="88% 50%" {...fit} />
      </Sheet>
    </Canvas>
  ),
};

type LoopArgs = { tone: LoopTone };

/** Kept at the `storyboard` address, so earlier links to this page still open. */
export const Storyboard: StoryObj<LoopArgs> = {
  name: 'Logo animation · loop',
  args: { tone: 'deep' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['deep', 'mint'], description: 'White on deep teal, or aqua on mint. The same clip, recoloured.' },
  },
  render: ({ tone }) => (
    <Canvas
      title="Logo animations and their storyboards"
      note="Four looping animations, each with a nine-frame storyboard beneath it. The storyboard frames are stills taken from the video itself, so they show exactly what plays. In every clip the lockup at rest is the real logo file; the goose drawings and the movement between frames were generated with Higgsfield, so these are concepts for a motion designer to redraw from the vector logo, not final assets."
    >
      <GooseConcepts />
      <section className={l.concept} aria-label="Swan mark to lockup">
        <header className={l.conceptHead}>
          <h2>4 · Swan mark to lockup</h2>
          <p>Wan 3.0, two clips joined · 8.5 s</p>
        </header>
        <p className={l.conceptNote}>No goose: the mark itself lifts and the name brushes on beneath it, then brushes away. Use the control below to see it on mint.</p>
        <LogoLoop tone={tone} />
        <LoopFrames tone={tone} />
      </section>
    </Canvas>
  ),
};
