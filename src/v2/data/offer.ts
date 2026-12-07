/**
 * FIRST-TIME OFFER. NEEDS MERAKI'S DECISION (the owner, call of Nov 24, 2026).
 * The owner wants to fund offers that get people to try higher-margin services
 * (she named facials, waxing and lashes). She has not set an amount, so
 * nothing here states an offer or a discount.
 *
 *   OFFER_ENABLED = false  (the default) the band shows nowhere, staging included.
 *   OFFER_ENABLED = true   the band shows on the home page and on the pages of
 *                          the families listed below. On the live site it also
 *                          needs a title: an empty offer never shows there.
 *
 * Storybook previews the band with the setting off (Site components ›
 * OfferBand, Home › "Option · First-time offer band").
 */
export const OFFER_ENABLED = false;

export interface Offer {
  /** Headline, with an *accent* if wanted. Empty until Meraki sets the offer. */
  title: string;
  /** One or two sentences: what the guest gets, on which service. */
  body: string;
  /** The small print: who qualifies, dates, salons, how to redeem. */
  terms: string;
  /** Family pages the band appears on (home always shows it). */
  families: string[];
}

export const firstTimeOffer: Offer = {
  title: '',
  body: '',
  terms: '',
  // TODO(client): confirm which services the offer is for. The owner named these on Nov 24, 2026.
  families: ['facials', 'waxing', 'lashes'],
};
