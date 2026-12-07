import type { Location } from '../../data/locations';
import { Button } from '../Button/Button';
import { ConceptImage } from '../ConceptImage/ConceptImage';
import styles from './LocationCard.module.css';

export interface LocationCardProps {
  location: Location;
  showImage?: boolean;
  headingLevel?: 'h2' | 'h3';
}

const mapsUrl = (l: Location) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Meraki Spa ${l.street}, ${l.city}, ${l.region} ${l.postalCode}`)}`;

export function LocationCard({ location, showImage = true, headingLevel = 'h3' }: LocationCardProps) {
  const H = headingLevel;
  return (
    <article className={styles.card}>
      {showImage && <ConceptImage image={location.image} ratio="3 / 2" />}
      <div className={styles.body}>
        <H className={styles.title}>
          Meraki <em>{location.name}</em>
        </H>
        <address className={styles.address}>
          {location.street}
          <br />
          {location.city}, {location.region} {location.postalCode}
          <br />
          <a href={`tel:${location.phone.replace(/\D/g, '')}`}>{location.phone}</a>
        </address>
        {location.hours && (
          <ul className={styles.hours} aria-label={`${location.name} hours`}>
            {location.hours.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <p className={styles.summary}>{location.summary}</p>
        <div className={styles.actions}>
          <Button href={`/locations/${location.slug}/`} size="sm">
            Visit {location.name}
          </Button>
          <Button href={mapsUrl(location)} variant="secondary" size="sm" rel="noopener">
            Directions
          </Button>
        </div>
      </div>
    </article>
  );
}
