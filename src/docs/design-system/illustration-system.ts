/**
 * The illustration system: one painted hand for customers, team and things.
 * Built on Nov 16, 2026 from the owner-facing feedback on concepts 1 and 3:
 * keep the smiling customer avatars (with a range of happy expressions, not
 * one repeated laugh), add a team for booking, add standalone
 * spa elements to dress pages, and illustrate the steps on service pages.
 *
 * Generated with Higgsfield (GPT Image 2.6). Review material only. The people
 * are invented: none is a Meraki guest or team member, and no name is attached
 * to any of them.
 */
import { stepArt } from '../../v2/data/steps';
import type { SiteImage } from '../../data/images';
import { painted, paintedKeys } from '../../data/painted';
import { getFamilyContent } from '../../v2/data/familyContent';
import { team, type TeamMember } from '../../v2/data/teamAvatars';

/** One illustration by key. Kept under this name for the docs pages. */
export const art = painted;

const folder = (name: string) =>
  paintedKeys(name).map((key) => ({ key, name: key.split('/')[1], image: art(key) }));

export const customers = folder('customers');
export const elements = folder('elements');
export const keystone = art('keystone/objects');

/**
 * The swan, painted as a character in the same hand. It is not the logo: the
 * logo is always the real file. Full images first, then standalone pieces.
 */
export const swan = {
  glide: art('swan/glide'),
  pair: art('swan/pair'),
  withCustomer: art('swan/with-customer'),
  evening: art('swan/evening'),
  portrait: art('swan/portrait'),
  story: art('swan/story'),
  float: art('swan/float'),
  resting: art('swan/resting'),
  ribbon: art('swan/ribbon'),
  feather: art('swan/feather'),
};

/**
 * The team. The list lives with the site data now that the team page and the
 * location pages use it; it is re-exported here so the docs pages keep working.
 */
export { team, type TeamMember };

/** One illustration per written step. The order matches `expect.items` in familyContent. */
// The pairing of steps to pictures lives with the site data, since the family and service pages use it too.

export interface Step {
  label: string;
  detail: string;
  image: SiteImage;
}

export interface StepSet {
  slug: string;
  /** The heading the family page already uses, with its *accent* markers removed. */
  title: string;
  steps: Step[];
}

/** The steps as the family pages already word them, each paired with its picture. */
export const stepSets: StepSet[] = Object.entries(stepArt).map(([slug, keys]) => {
  const expect = getFamilyContent(slug).expect;
  if (!expect) throw new Error(`No steps written for "${slug}"`);
  return {
    slug,
    title: expect.title.replace(/\*/g, ''),
    steps: expect.items.map((item, i) => ({ ...item, image: art(`steps/${keys[i]}`) })),
  };
});

export const stepsFor = (slug: string) => stepSets.find((s) => s.slug === slug)!;

export const totals = {
  customers: customers.length,
  team: team.length,
  elements: elements.length,
  steps: paintedKeys('steps').length,
  scenes: paintedKeys('scenes').length,
  swan: paintedKeys('swan').length,
  all: paintedKeys().length,
};
