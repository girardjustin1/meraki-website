/**
 * Design System › Imagery · Current vs combined: every image in use today
 * beside the picture the combined direction would put in its place.
 */
import { getFamily, type ServiceFamily } from '../../data/services';
import type { SiteImage } from '../../data/images';
import { FamilyCardV2 } from '../../v2/components/sections';
import { photoPortraits as portraits } from '../../v2/data/images';
import { Facts, StatusTag, V2Stage, type Mask } from '../components';
import { allPairs, examples, realPhotos, serviceGroups, totals, type Group, type Kind, type Pair } from './combined-direction';
import { HeroSample } from './illustration-sections';
import t from './compare.module.css';

export { familyGroup, homeGroup, journalGroup, pitchGroup, portraitGroup, stillGroup, teamGroup, totals, verticalGroup } from './combined-direction';

const KIND: Record<Kind, string> = { paint: 'Paint', paper: 'Paper', both: 'Paper + paint' };

export const CompareFacts = () => (
  <Facts
    items={[
      [String(totals.pairs), 'Generated photographs in use across both sites and the marketing kit'],
      [String(totals.pairs), `Replacements in the combined direction: ${totals.fresh} new, ${totals.reused} carried over`],
      [`${totals.paper} · ${totals.both} · ${totals.paint}`, 'Paper · paper + paint · paint'],
      [String(totals.real), 'Real photographs, which stay photographs'],
    ]}
  />
);

const Frame = ({ image, mask, ratio, tag }: { image: SiteImage; mask: Mask; ratio: string; tag: string }) => (
  <div className={t.frame}>
    <img className={`${t.image} ${t[`mask_${mask}`]}`} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" style={{ aspectRatio: ratio }} />
    <span className={t.tag}>{tag}</span>
  </div>
);

/** One slot: what is there now, and what the combined direction would show. */
function PairTile({ pair, mask, ratio }: { pair: Pair; mask: Mask; ratio: string }) {
  return (
    <figure className={t.pair}>
      <div className={t.sides}>
        <Frame image={pair.current} mask={mask} ratio={ratio} tag="Now" />
        <Frame image={pair.next} mask={mask} ratio={ratio} tag="Combined" />
      </div>
      <figcaption className={t.caption}>
        <span className={t.label}>{pair.label}</span>
        <StatusTag status="draft">{KIND[pair.kind]}</StatusTag>
        {pair.reused && <StatusTag status="done">Carried over</StatusTag>}
      </figcaption>
    </figure>
  );
}

/** Narrow shapes fit more pairs to a row. */
const minWidth = (ratio: string) => {
  const [w, h] = ratio.split('/').map(Number);
  return w / h < 0.9 ? 230 : 320;
};

export const Pairs = ({ group }: { group: Group }) => (
  <div className={`sb-unstyled ${t.grid}`} style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${minWidth(group.ratio)}px, 100%), 1fr))` }}>
    {group.pairs.map((pair) => (
      <PairTile key={pair.key} pair={pair} mask={group.mask} ratio={group.ratio} />
    ))}
  </div>
);

/** All 43 services, a block per family. */
export const ServicePairs = () => (
  <>
    {serviceGroups.map((group) => (
      <section key={group.id} className={`sb-unstyled ${t.family}`}>
        <h4 className={t.familyTitle}>
          {group.title} <span>{group.pairs.length}</span>
        </h4>
        <Pairs group={group} />
      </section>
    ))}
  </>
);

/** The three kinds of frame the direction is made of. */
export const FrameTypes = () => (
  <div className={`sb-unstyled ${t.types}`}>
    {(
      [
        ['paint', 'Paint', 'A guest, painted. For portraits and anywhere the page needs a person.', 'capsule', '2 / 3'],
        ['both', 'Paper + paint', 'A painted guest with the cut-paper tools of their service. For heroes and service families.', 'card', '4 / 5'],
        ['paper', 'Paper', 'The tools alone, in cut paper. For individual services, add-ons, gifting and small ad slots.', 'card', '4 / 3'],
      ] as const
    ).map(([kind, name, text, mask, ratio]) => (
      <figure key={kind} className={t.type}>
        <img className={`${t.image} ${t[`mask_${mask}`]}`} src={examples[kind].next.src} alt={examples[kind].next.alt} width={examples[kind].next.width} height={examples[kind].next.height} loading="lazy" style={{ aspectRatio: ratio }} />
        <figcaption>
          <b>{name}</b>
          <span>{text}</span>
        </figcaption>
      </figure>
    ))}
  </div>
);

const next = (key: string) => allPairs.find((p) => p.key === key)!.next;
const withArt = (slug: string, image: SiteImage): ServiceFamily => ({ ...getFamily(slug)!, image });
/** The card crops to 4:3, so the sample uses 4:3 frames from the set, not the 4:5 family images. */
const cardArt: [slug: string, key: string][] = [
  ['nails-and-pedicures', 'services/manicure-pedicure-combinations'],
  ['lashes', 'services/classic-lash-extensions'],
  ['facials', 'services/ultimate-hydrating-facial'],
];

const Cards = ({ combined }: { combined?: boolean }) => (
  <V2Stage className={t.cards}>
    {cardArt.map(([slug, key]) => (
      <FamilyCardV2 key={slug} family={combined ? withArt(slug, next(key)) : getFamily(slug)!} headingLevel="h3" />
    ))}
  </V2Stage>
);

/** The same two components, with today's images and with the combined direction. */
export const InContext = () => (
  <div className={`sb-unstyled ${t.context}`}>
    <figure>
      <figcaption className={t.contextLabel}>Home hero · now</figcaption>
      <HeroSample left={portraits.nails} right={portraits.glow} />
    </figure>
    <figure>
      <figcaption className={t.contextLabel}>Home hero · combined</figcaption>
      <HeroSample left={next('portraits/nails')} right={next('portraits/glow')} />
    </figure>
    <figure>
      <figcaption className={t.contextLabel}>Service family cards · now</figcaption>
      <Cards />
    </figure>
    <figure>
      <figcaption className={t.contextLabel}>Service family cards · combined</figcaption>
      <Cards combined />
    </figure>
  </div>
);

export const RealPhotos = () => (
  <div className={`sb-unstyled ${t.real}`}>
    {realPhotos.map(({ label, image }) => (
      <figure key={image.src}>
        <img className={`${t.image} ${t.mask_card}`} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" style={{ aspectRatio: '4 / 3' }} />
        <figcaption className={t.caption}>
          <span className={t.label}>{label}</span>
          <StatusTag status="done">Stays a photograph</StatusTag>
        </figcaption>
      </figure>
    ))}
  </div>
);
