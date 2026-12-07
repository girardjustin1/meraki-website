/**
 * Gallery of the painted stand-ins for real photos (src/data/realPhotos.ts),
 * grouped by the slot they fill. Added Nov 23, 2026.
 */
import { allPhotoSlots, STAND_INS_IN_PRODUCTION } from '../../data/realPhotos';
import { site } from '../components';

export const standInCount = allPhotoSlots.reduce((n, slot) => n + (slot.standIns?.length ?? 0), 0);
export const standInsLive = STAND_INS_IN_PRODUCTION;

export function StandInGallery() {
  return (
    <div style={{ display: 'grid', gap: '2rem' }}>
      {allPhotoSlots.map((slot) => (
        <section key={slot.id}>
          <h3 style={{ margin: '0 0 0.25rem' }}>
            <a href={site(slot.href)}>{slot.page}</a>
          </h3>
          <p style={{ margin: '0 0 0.75rem' }}>
            {slot.standIns?.length
              ? `${slot.standIns.length} stand-ins, shown as "${(slot.standInTitle ?? '').replace(/\*/g, '')}" until real photos (${slot.count}) arrive.`
              : 'No stand-in on purpose. This slot needs a real photo.'}
          </p>
          {slot.standIns?.length ? (
            <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.75rem', margin: 0, padding: 0, listStyle: 'none' }}>
              {slot.standIns.map((img) => (
                <li key={img.src}>
                  <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 16, display: 'block' }} />
                  <span style={{ display: 'block', marginTop: '0.35rem', fontSize: 13, lineHeight: 1.35 }}>{img.alt.replace(/^Illustration: /, '')}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}
