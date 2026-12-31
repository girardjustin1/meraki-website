/**
 * HOME PAGE OPTIONS. NEED MERAKI'S DECISION (audit, Nov 24, 2026).
 * Each default keeps the home page exactly as it is today; Storybook shows the
 * alternatives side by side (Prototypes › Home, and the Nov 23 review page).
 */

/**
 * Which service a family's "from $X" quotes, on the home tiles and (since
 * Nov 30, 2026) the family cards on location pages, the services index and
 * related services. A family left out quotes its lowest price on the menu.
 *
 * Nails quoted "from $5" (a $5 nail repair or gel removal), which undersold
 * the main service. The owner, Nov 30, 2026: add-on prices made the home menu
 * look odd, so add-ons are their own category and the Nails tile quotes the
 * express manicure ($25). Set TILE_FROM_SERVICE = {} to go back to the lowest price.
 */
export const TILE_FROM_PROPOSAL: Partial<Record<string, string>> = { 'nails-and-pedicures': 'express-manicure' };
export const TILE_FROM_SERVICE: Partial<Record<string, string>> = TILE_FROM_PROPOSAL;

/**
 * Order of the home page service tiles.
 *   'menu'   menu order (today): Nails, Lashes, Brows, Facials, HydraFacials, Waxing.
 *   'value'  more weight on facials and waxing: Nails, Facials, Waxing, Lashes,
 *            HydraFacials, Brows (VALUE_TILE_ORDER).
 */
export type TileOrder = 'menu' | 'value';
export const HOME_TILE_ORDER: TileOrder = 'menu';
export const VALUE_TILE_ORDER = ['nails-and-pedicures', 'facials', 'waxing', 'lashes', 'hydrafacials', 'brows'];

/**
 * Where the gift card band sits on the home page.
 *   'after-locations'  today: after reviews and the two salons.
 *   'after-tiles'      a December push: straight under the service tiles.
 */
export type GiftPosition = 'after-locations' | 'after-tiles';
export const HOME_GIFT_POSITION: GiftPosition = 'after-locations';

/**
 * A wide photo of the Lynnfield salon between the hero and the service tiles (option, Dec 31, 2026).
 *   false  today: the first real photo is further down, beside “The Meraki difference”.
 *   true   the photo sits under the hero, and that section shows the next salon photo instead.
 */
export const HOME_PHOTO_BAND: boolean = false;
