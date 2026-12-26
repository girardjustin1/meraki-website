/**
 * A service page's own "what happens" and "what's included" blocks, word for word as the owner OK'd them
 * (Dec 16 and 17, 2026). They replace the family's steps on pages where those described a different
 * treatment (see STEPS_HIDDEN_ON in steps.ts). Titles wrap words in *asterisks* for the italic accent.
 */
import { getService } from '../../data/services';

export interface ServiceSteps {
  title: string;
  lead: string;
  items: { label: string; detail: string }[];
}

export const serviceSteps: Record<string, ServiceSteps> = {
  'elleebana-lash-lift': {
    title: 'What happens at your *lash lift?*',
    lead: 'A lash lift works with your own lashes, with nothing added, and there’s nothing to refill afterwards.',
    items: [
      { label: 'Talk it through', detail: 'Tell your lash artist the look you’d like, and mention any eye condition, or a past reaction to lash products or tint.' },
      { label: 'The lift', detail: 'Your lash artist curls your natural lashes from the root and sets them in place, so they look longer and more open.' },
      { label: 'Add a tint if you like', detail: 'A lash tint can be added in the same visit, to darken your lashes as well as lift them.' },
      { label: 'Aftercare', detail: 'Your lash artist goes over aftercare with you before you leave.' },
    ],
  },
  'lash-tinting': {
    title: 'What happens at your *lash tint?*',
    lead: 'A lash tint darkens your natural lashes, so they show without mascara.',
    items: [
      { label: 'Before we start', detail: 'Tell your lash artist about any eye condition, or a past reaction to tint.' },
      { label: 'The tint', detail: 'Tint is applied to your natural lashes to darken them.' },
      { label: 'Pair it', detail: 'You can add a lash tint to a lash lift in the same visit.' },
    ],
  },
  'gel-x-full-set': {
    title: 'What’s included in your *Gel X set?*',
    lead: 'Gel X gives you the perfect length and shape instantly.',
    items: [
      { label: 'Choose your length and shape', detail: 'You choose them at your visit, and your technician can help you decide.' },
      { label: 'Tips bonded with gel', detail: 'Soft-gel tips, shaped to the length you want, are bonded to your natural nails with gel and cured under an LED lamp.' },
      { label: 'Gel color', detail: 'Gel color is included in your set.' },
      { label: 'Refills and color changes', detail: 'When your natural nails grow out, book a refill. To change your color between refills, book a Gel X polish application.' },
    ],
  },
  'acrylic-nails': {
    title: 'What’s included in your *acrylic set?*',
    lead: 'Acrylic nails are carefully curated to your desired length and shape and can be refilled as your natural nails grow.',
    items: [
      { label: 'Choose your length and shape', detail: 'You choose them at your visit, and your technician can help you decide.' },
      { label: 'Building the nail', detail: 'Your technician mixes a liquid and a powder into a bead and shapes it over your natural nail, or over a tip for extra length.' },
      { label: 'File and shape', detail: 'It sets hard, then it’s filed and shaped.' },
      { label: 'Your finish', detail: 'Regular polish is included, or choose gel polish for an extra charge on the menu.' },
      { label: 'Refills', detail: 'As your natural nail grows, a refill fills in the gap at the base, so you don’t need a new full set each time.' },
    ],
  },
  'structured-gel': {
    title: 'What’s included in your *structured gel?*',
    lead: 'Structured gel adds a thicker layer of rubber-based gel over your natural nail, for extra strength while your nails grow.',
    items: [
      { label: 'Overlay or full set', detail: 'Choose an overlay on your natural nails, or a full set.' },
      { label: 'Building the gel', detail: 'Your technician shapes a layer of gel over each nail and cures it under an LED lamp.' },
      { label: 'Refills', detail: 'As your nails grow, book a refill.' },
    ],
  },
  'gel-application-on-nails': {
    title: 'What’s included in a *gel application?*',
    lead: 'A gel application is gel polish without the full manicure. For a soak, cuticle care, a hot towel and a massage as well, book a gel manicure.',
    items: [
      { label: 'Shape', detail: 'Your technician shapes your nails the way you ask.' },
      { label: 'File and buff', detail: 'Each nail is filed and buffed, so the gel sits smoothly.' },
      { label: 'Gel polish', detail: 'Gel polish goes on and is cured under an LED lamp.' },
    ],
  },
  'dip-powder': {
    title: 'What happens at your *dip powder visit?*',
    lead: 'Dip powder nails give you strong, glossy color.',
    items: [
      { label: 'Choose your service', detail: 'Dip on your natural nails, a full set with tips for extra length, or a fill when your set grows out.' },
      { label: 'Base and powder', detail: 'Your technician brushes on a base and dips each nail into colored powder, repeating until the color is even.' },
      { label: 'Top coat', detail: 'A top coat is cured under an LED lamp.' },
      { label: 'Extras', detail: 'A French finish can be added to any dip service. Ready for a change? Add a removal when you book.' },
    ],
  },
};

/** Menu pages that hold several small services: a heading and one paragraph above the options, no steps. */
export const serviceMenuIntro: Record<string, { title: string; text: string }> = {
  'polish-trims-removals': {
    title: 'What’s on the *polish and trims menu?*',
    text: 'Quick services for when you don’t need a full manicure or pedicure: fresh polish or gel polish on your hands or toes, polish on Gel X or acrylic nails, a nail trim, or a removal. Each has its own price on the menu.',
  },
  'junior-mini-nail-care': {
    title: 'What’s on the *junior and mini menu?*',
    text: 'Manicures, pedicures, polish and gel polish for children, each with its own price and time on the menu. There is no minimum age, and we recommend that a parent or guardian stays during the service.',
  },
  'additional-nail-enhancements': {
    title: 'What’s on the *nail enhancements menu?*',
    text: 'More nail enhancements, each with its own options and prices on the menu: Builder Gel, Hybrid Gel, Pink & White and Liquid Gel. Builder Gel is a separate service from structured gel, made with a different gel, and both our Lynnfield and Newburyport salons offer it. Your technician can help you choose at your visit.',
  },
};

/** The line above the family's steps, on a page whose own time differs from the one the family line quotes. */
export const stepsLead: Record<string, string> = {
  'platinum-hydrafacial': `Your esthetician guides you through each step. Your Platinum HydraFacial is booked for ${getService('platinum-hydrafacial')!.minutes} minutes.`,
};
