/**
 * Galleries for the pictures added in the Nov 16 second round: a scene per
 * service, the gift card set, places and scenery, and the poster cut-outs.
 * Each gallery reads its folder from the painted manifest, so a new picture
 * shows up here as soon as it is installed.
 */
import { paintedKeys, painted } from '../../data/painted';
import { getService } from '../../data/services';
import { familySceneServices, serviceScene } from '../../data/serviceScenes';
import { giftArt } from '../../v2/data/images';
import { serviceTitle } from '../../v2/data/familyContent';
import { services } from '../../data/services';
import t from './roundTwo.module.css';

const label = (key: string) => key.split('/').pop()!.replace(/-/g, ' ');

function Gallery({ keys, min = 220, ratio, ground }: { keys: string[]; min?: number; ratio?: string; ground?: string }) {
  return (
    <div className={`sb-unstyled ${t.gallery}`} style={{ ['--min' as string]: `${min}px` }}>
      {keys.map((key) => {
        const image = painted(key);
        return (
          <figure key={key}>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" style={{ aspectRatio: ratio, background: ground }} />
            <figcaption>
              <b>{label(key)}</b>
              <code>{key}</code>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/** Every service scene, with the services whose pages lead with it. */
export const ServiceScenes = () => {
  const usedBy = new Map<string, string[]>();
  for (const service of services) {
    const scene = serviceScene(service.slug);
    if (!scene) continue;
    usedBy.set(scene.src, [...(usedBy.get(scene.src) ?? []), serviceTitle(service)]);
  }
  return (
    <div className={`sb-unstyled ${t.gallery}`} style={{ ['--min' as string]: '240px' }}>
      {paintedKeys('service-scenes').map((key) => {
        const image = painted(key);
        return (
          <figure key={key}>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
            <figcaption>
              <b>{label(key)}</b>
              <span>{usedBy.get(image.src)?.join(', ') ?? 'Not on a page yet'}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
};

export const sceneCounts = {
  scenes: paintedKeys('service-scenes').length,
  services: services.filter((s) => serviceScene(s.slug)).length,
  without: services.filter((s) => !serviceScene(s.slug)).map((s) => serviceTitle(s)),
  families: Object.keys(familySceneServices).length,
};

/** The gift card set. Every card carries the real swan file, placed after painting. */
export const GiftSet = () => (
  <div className={`sb-unstyled ${t.gallery}`} style={{ ['--min' as string]: '240px' }}>
    {(
      [
        ['Still life', 'Services index gift band', giftArt.cards],
        ['Out of the envelope', 'Gift cards page, top', giftArt.envelope],
        ['Showing the card', 'Home gift band; Gift cards page', giftArt.friends],
        ['Buying on a phone', 'Gift cards page, step 1', giftArt.byPhone],
        ['Giving it', 'Gift cards page, step 2; gift post and email', giftArt.given],
        ['At the front desk', 'Gift cards page, step 3', giftArt.atDesk],
        ['Offered by a team member', 'Gift card flyer', painted('people/team-gift')],
        ['Held up', 'Gift card ads and landing page', painted('people/gift-recipient')],
        ['Opened', 'Gift cards landing page', painted('people/gift-opened')],
        ['Handed over', 'Gift card easel poster', painted('posters/gift-duo')],
      ] as const
    ).map(([name, where, image]) => (
      <figure key={name}>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" style={{ aspectRatio: '4 / 3' }} />
        <figcaption>
          <b>{name}</b>
          <span>{where}</span>
        </figcaption>
      </figure>
    ))}
  </div>
);

/** Town postcards, the welcome scene and the lake behind the closing band. */
export const Places = () => <Gallery keys={[...paintedKeys('locations'), ...paintedKeys('scenery'), ...paintedKeys('journal')]} min={300} />;

/** The poster pair, cut out on a clear background. */
export const PosterCutouts = () => <Gallery keys={paintedKeys('posters').filter((k) => k.includes('cutout-'))} min={220} ratio="4 / 5" ground="#fdf3ee" />;

/** The services whose scenes introduce each family page. */
export const familyLeadNames = Object.entries(familySceneServices).map(([family, slugs]) => [family, slugs.map((s) => (getService(s) ? serviceTitle(getService(s)!) : s)).join(', ')] as const);
