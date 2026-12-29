import { servicesInFamily } from '../../data/services';
import { serviceAtSalon, type LocationSlug } from './site';

/**
 * The "from" price for a family: the named service's price when one is given
 * (TILE_FROM_SERVICE in src/v2/data/homeSettings.ts), otherwise the lowest base
 * price in the family. Null when no service lists one. With `at`, only the
 * services that salon offers count, so a salon never quotes a price for
 * something it does not do (brow lamination is Lynnfield only, Dec 2, 2026).
 */
export const familyFromPrice = (slug: string, fromService?: string, at?: LocationSlug) => {
  const inFamily = servicesInFamily(slug).filter((sv) => !at || serviceAtSalon(sv.slug, at));
  const quoted = fromService ? inFamily.find((sv) => sv.slug === fromService)?.fromPrice : undefined;
  if (quoted !== undefined && quoted !== null) return quoted;
  const prices = inFamily.map((sv) => sv.fromPrice).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
};
