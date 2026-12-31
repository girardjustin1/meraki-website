import { asset } from '../../../lib/asset';
import type { SiteImage } from '../../../data/images';
import s from './searchPhoto.module.css';

const before = '/images/system/swan/with-customer.jpg';
const squares = [184, 104, 72];

/** Storybook only: the photo the home page suggests for search results and shared links, and how it crops to a square. */
export function SearchPhoto({ photo, schema }: { photo: SiteImage; schema: Record<string, unknown> }) {
  const rows: [string, string, string][] = [
    ['Before', asset(before), 'The illustration the home page suggested before.'],
    ['New', photo.src, photo.alt],
  ];
  return (
    <div className={s.page}>
      <h1>The photo Google can show for the home page</h1>
      <p>Google chooses the picture itself, so this is a suggestion and not a promise. A change can take days or weeks to appear, or never appear.</p>
      {rows.map(([label, src, alt]) => (
        <section key={label} aria-label={label}>
          <h2>{label}</h2>
          <div className={s.row}>
            <img className={s.share} src={src} alt={alt} />
            {squares.map((size) => (
              <figure key={size}>
                <img className={s.square} src={src} alt="" width={size} height={size} />
                <figcaption>{size} px</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      <h2>The search-engine data</h2>
      <pre>{JSON.stringify(schema, null, 2)}</pre>
    </div>
  );
}
