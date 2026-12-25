import type { ReactNode } from 'react';
import { url } from '../../lib/asset';
import { DarkBand, FaqSection, LocationMap, ReviewCarousel } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, CheckIcon, MaskedImage, Pill, SectionIntro, TextLink } from '../components/ui';
import { familyStatus, hoursLine, indexFaqs, offerLine, type FamilyStatus } from '../data/locationContent';
import { mixedReviews } from '../data/reviews';
import { locationsV2, mainFamilies, type LocationV2 } from '../data/site';
import { ClockIcon, RatingRow } from './LocationPageV2';
import t from './locations.module.css';

/** How wide a salon card's photo is drawn: the card's width less its padding, two across on a wide screen (see `.cards`). */
const CARD_PHOTO_SIZES = '(max-width: 56rem) 86vw, min(36rem, 42vw)';

/** Photo on top in an arch, then the facts in Tend's finder order: status, name, address, actions. */
function LocationCard({ location, priority }: { location: LocationV2; priority?: boolean }) {
  const { slug, name } = location;
  return (
    <article className={t.locCard} aria-labelledby={`salon-${slug}`}>
      <MaskedImage image={location.image} shape="card" ratio="6 / 5" priority={priority} sizes={CARD_PHOTO_SIZES} className={t.arch} />
      <div className={t.cardBody}>
        <div className={t.status}>
          <p className={`${t.iconRow} ${t.statusHours}`}>
            <ClockIcon />
            {hoursLine(location)}
          </p>
          <RatingRow location={location} />
        </div>
        <h2 id={`salon-${slug}`} className={t.cardName}>
          <a href={url(`/locations/${slug}/`)}>{name}</a>
        </h2>
        <address className={t.address}>
          {location.street}, {location.city}, {location.region} {location.postalCode}
          <br /> <a href={location.tel}>{location.phone}</a>{' '}
        </address>
        <p>{offerLine(location)}</p>
        <div className={t.actions}>
          <BookButton location={slug} label={`Book ${name}`} button="locations-index" />
          <Pill href={`/locations/${slug}/`} variant="outline" chevron>
            Salon details
          </Pill>
        </div>
        <p className={t.textLinks}>
          <a href={location.directionsUrl} rel="noopener" aria-label={`Directions to Meraki Spa ${name}`}>
            Directions
          </a>{' '}
          <a href={location.appleMapsUrl} rel="noopener" aria-label={`Meraki Spa ${name} in Apple Maps`}>
            Apple Maps
          </a>
        </p>
      </div>
    </article>
  );
}

const stateIcon: Record<FamilyStatus['state'], ReactNode> = {
  offered: <CheckIcon />,
  soon: <ClockIcon />,
  none: (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M4 8h8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
};

/** The seven main families by salon. The label in each cell carries the meaning; the dot is decoration. */
function AvailabilityMatrix() {
  return (
    <div className={t.matrixWrap}>
      <table className={t.matrix}>
        <caption>Service families offered at each Meraki Spa salon, from the current menu.</caption>
        <thead>
          <tr>
            <th scope="col">Service</th>
            {locationsV2.map((l) => (
              <th key={l.slug} scope="col">
                <a href={url(`/locations/${l.slug}/`)}>{l.name}</a>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {mainFamilies.map((f) => (
            <tr key={f.slug}>
              <th scope="row">
                <a href={url(`/services/${f.slug}/`)}>{f.name}</a>
              </th>
              {locationsV2.map((l) => {
                const status = familyStatus(l, f.slug);
                return (
                  <td key={l.slug}>
                    <span className={`${t.state} ${t[status.state]}`}>
                      <span className={t.dot}>{stateIcon[status.state]}</span>
                      {status.label}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LocationsIndexV2() {
  return (
    <ShellV2 currentPath="/locations/">
      <section className={`container ${t.indexHero}`}>
        <SectionIntro level="h1" title="Find your *Meraki*" lead="Two salons on the North Shore, in Lynnfield and Newburyport. Both are open seven days a week." />
        <ul className={t.cards}>
          {locationsV2.map((l, i) => (
            <li key={l.slug}>
              {/* Only the first photo loads first; two used to, and either could count as the page's largest picture. */}
              <LocationCard location={l} priority={i === 0} />
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${t.section}`} aria-labelledby="map">
        <SectionIntro id="map" title="Both salons on *one map*" lead="Select a pin for the address, hours and directions to that salon." />
        <LocationMap />
      </section>

      <DarkBand id="offered" title="What each salon *offers*" lead="Most of the menu is at both salons. Facials and HydraFacials are in Lynnfield only.">
        <AvailabilityMatrix />
      </DarkBand>

      <ReviewCarousel reviews={mixedReviews(10)} />

      <FaqSection id="faq" title="Good to know *before you choose*" lead="The two salons share one menu, with a few differences worth knowing." items={indexFaqs()}>
        <p className={t.faqMore}>
          <TextLink href="/faqs/">More questions answered</TextLink>
        </p>
      </FaqSection>
    </ShellV2>
  );
}
