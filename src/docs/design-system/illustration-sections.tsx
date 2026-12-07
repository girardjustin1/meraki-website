/**
 * Design System › Imagery › Illustration directions: the three concept sets,
 * each shown in the masks it is meant for and once inside real Nov 15
 * components, so a style is judged where it would live, not on a mood board.
 */
import { getFamily, type ServiceFamily } from '../../data/services';
import type { SiteImage } from '../../data/images';
import { FamilyCardV2 } from '../../v2/components/sections';
import { BookButton, MaskedImage, Pill } from '../../v2/components/ui';
import { Facts, StatusTag, V2Stage } from '../components';
import { cutPaper, paintedRegulars, ruledOut, shots, swanStroke, vectorProof, type Shot } from './illustration-directions';
import t from './illustration.module.css';

const total = Object.values(shots).reduce((sum, list) => sum + list.length, 0);

export const IlloFacts = () => (
  <Facts
    items={[
      ['3', 'Illustration directions, each a different technique'],
      [String(total), 'Concept images, generated on Nov 16, 2026'],
      ['0', 'In use on the site. This is review material'],
      ['8', 'Recipes tested before these three were chosen'],
    ]}
  />
);

/** Width over height, so a row of mixed shapes can share one height. */
const aspect = (ratio: string) => {
  const [w, h] = ratio.split('/').map(Number);
  return w / h;
};

/** Six concepts in two justified rows (four, then two), each in the mask it is meant for. */
function Gallery({ list }: { list: Shot[] }) {
  return (
    <div className={`sb-unstyled ${t.gallery}`}>
      {[list.slice(0, 4), list.slice(4)].map((row) => (
        <div key={row[0].image.src} className={t.row}>
          {row.map(({ image, mask, ratio, label }) => (
            <figure key={image.src} className={t.shot} style={{ ['--r' as string]: aspect(ratio) }}>
              <img className={`${t.shotImage} ${t[`mask_${mask}`]}`} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" style={{ aspectRatio: ratio }} />
              <figcaption className={t.caption}>
                <span className={t.label}>{label}</span>
                <StatusTag status="draft">Concept</StatusTag>
              </figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}

export const CutPaperShots = () => <Gallery list={shots.cutPaper} />;
export const SwanStrokeShots = () => <Gallery list={shots.swanStroke} />;
export const PaintedShots = () => <Gallery list={shots.paintedRegulars} />;

const withArt = (slug: string, image: SiteImage): ServiceFamily => ({ ...getFamily(slug)!, image });

/** The real family card from the services page, with only the picture swapped. */
export const CutPaperInUse = () => (
  <figure className={`sb-unstyled ${t.inUse}`}>
    <V2Stage className={t.cards}>
      <FamilyCardV2 family={withArt('nails-and-pedicures', cutPaper.manicure)} headingLevel="h3" />
      <FamilyCardV2 family={withArt('lashes', cutPaper.lashBrow)} headingLevel="h3" />
      <FamilyCardV2 family={withArt('facials', cutPaper.facial)} headingLevel="h3" />
    </V2Stage>
    <figcaption className={t.note}>In use: the service family cards from the Services page. Names, prices and counts are the live menu data. Only the pictures are swapped.</figcaption>
  </figure>
);

const steps: [SiteImage, string][] = [
  [swanStroke.polish, 'Choose a service'],
  [swanStroke.clock, 'Pick a time'],
  [swanStroke.towel, 'Come in and unwind'],
];

/** Small spots for steps, and the quiet wake as band art. The step labels are sample wording, not approved copy. */
export const SwanStrokeInUse = () => (
  <figure className={`sb-unstyled ${t.inUse}`}>
    <V2Stage className={t.strokeStage}>
      <ol className={t.steps}>
        {steps.map(([image, label], i) => (
          <li key={label}>
            <MaskedImage image={{ ...image, alt: '' }} shape="circle" />
            <span className={t.stepNo}>{i + 1}</span>
            <span className={t.stepLabel}>{label}</span>
          </li>
        ))}
      </ol>
      <div className={t.band}>
        <div className={t.bandCopy}>
          <p className={t.display}>
            A little time for you <em>is never wasted.</em>
          </p>
          <BookButton />
        </div>
        <img src={swanStroke.wake.src} alt="" width={swanStroke.wake.width} height={swanStroke.wake.height} loading="lazy" />
      </div>
    </V2Stage>
    <figcaption className={t.note}>In use: three numbered steps (sample wording) and the closing band with its real headline. The band is tinted to the drawing’s own ground, which the model renders a shade off the brand color.</figcaption>
  </figure>
);

/** The home hero as it is built today, with any two portraits in the capsules. */
export const HeroSample = ({ left, right }: { left: SiteImage; right: SiteImage }) => (
  <V2Stage className={t.hero}>
    <MaskedImage image={left} shape="capsule" />
    <div className={t.heroCopy}>
      <p className={t.display}>
        Self-care you’ll <em>look forward to</em>
      </p>
      <p className={t.heroLead}>Whether it’s a quick manicure or a slow afternoon, we make it easy to step away, with prices up front and time reserved just for you.</p>
      <div className={t.heroActions}>
        <BookButton />
        <Pill href="/services/" variant="outline">
          See the menu
        </Pill>
      </div>
    </div>
    <MaskedImage image={right} shape="capsule" />
  </V2Stage>
);

export const PaintedInUse = () => (
  <figure className={`sb-unstyled ${t.inUse}`}>
    <HeroSample left={paintedRegulars.silverBob} right={paintedRegulars.coils} />
    <figcaption className={t.note}>In use: the home page hero, with its real heading and buttons. Today these two capsules hold generated photographs.</figcaption>
  </figure>
);

/** The vector test beside its raster sibling. */
export const VectorProof = () => (
  <div className={`sb-unstyled ${t.proof}`}>
    <figure>
      <img className={t.mask_card} src={swanStroke.polish.src} alt={swanStroke.polish.alt} width={swanStroke.polish.width} height={swanStroke.polish.height} loading="lazy" />
      <figcaption className={t.note}>Raster concept (JPEG). The ground is close to mint but not exact.</figcaption>
    </figure>
    <figure>
      <img className={t.mask_card} src={vectorProof.src} alt={vectorProof.alt} width={vectorProof.width} height={vectorProof.height} loading="lazy" />
      <figcaption className={t.note}>The same request as a vector file (SVG, under 2 KB): exact brand colors, sharp at any size, editable by hand.</figcaption>
    </figure>
  </div>
);

export const RuledOut = () => (
  <div className={`sb-unstyled ${t.ruled}`}>
    {ruledOut.map(({ image, name, why }) => (
      <figure key={image.src}>
        <img className={t.mask_capsule} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
        <figcaption>
          <span className={t.label}>{name}</span>
          <StatusTag status="hold">Ruled out</StatusTag>
          <span className={t.why}>{why}</span>
        </figcaption>
      </figure>
    ))}
  </div>
);
