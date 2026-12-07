/**
 * The full NailSalon node for one salon: Google-profile name, address, phone,
 * sameAs and booking (nailSalonSchema), plus geo, hours and the map link.
 * Used by the location pages and, since Nov 23, 2026, the home page, so both
 * publish the same node under the same @id.
 *
 * No AggregateRating or Review: the ratings come from Google, and marking them
 * up is against its guidelines.
 */
import { nailSalonSchema } from '../../lib/seo';
import { hoursRows } from './locationContent';
import type { LocationV2 } from './site';

export function salonSchema(location: LocationV2, origin: string) {
  return {
    ...nailSalonSchema(location, origin),
    geo: { '@type': 'GeoCoordinates', latitude: location.lat, longitude: location.lng },
    hasMap: location.googleProfileUrl,
    openingHoursSpecification: hoursRows(location)
      .filter((row) => row.opens && row.closes && row.dayOfWeek.length)
      .map((row) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: row.dayOfWeek, opens: row.opens, closes: row.closes })),
  };
}
