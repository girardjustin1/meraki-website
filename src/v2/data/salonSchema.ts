/**
 * The full NailSalon node for one salon: Google-profile name, address, phone,
 * price band, sameAs and booking (nailSalonSchema), plus geo, hours and the map link.
 * Used by the location pages and, since Nov 23, 2026, the home page, so both
 * publish the same node under the same @id.
 *
 * No AggregateRating or Review: the ratings come from Google, and marking them
 * up is against its guidelines.
 */
import { nailSalonSchema } from '../../lib/seo';
import { nextHolidayDates, todayInMassachusetts, weekday } from '../../data/holidayDates';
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
    ...(location.holidays ? { specialOpeningHoursSpecification: specialHours(location) } : {}),
  };
}

/**
 * Holiday hours (the owner, Dec 9, 2026): each holiday's next date from the day the site is built, one day each
 * (validFrom = validThrough). Closed days use opens and closes of 00:00, the closed-all-day pattern Google documents.
 */
export function specialHours(location: LocationV2, from = todayInMassachusetts()) {
  return nextHolidayDates(location.holidays?.days ?? [], from).map((h) => {
    // Short days were answered for weekdays; on a Sunday the regular hours are shorter. Ask again before then (2028).
    if (h.opens && weekday(h.date) === 0) throw new Error(`salonSchema.ts: ${h.name} ${h.date} is a Sunday. Ask the owner for that day’s hours before publishing.`);
    return {
      '@type': 'OpeningHoursSpecification',
      validFrom: h.date,
      validThrough: h.date,
      opens: h.opens ?? '00:00',
      closes: h.closes ?? '00:00',
    };
  });
}
