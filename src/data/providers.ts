import type { SiteImage } from './images';

/**
 * SAMPLE profiles that demonstrate the provider format from the pitch.
 * These are not real Meraki staff. Replace with approved bios, photos and
 * verified specialties before launch.
 */
export interface Provider {
  slug: string;
  name: string;
  role: string;
  specialties: string[];
  locations: ('Lynnfield' | 'Newburyport')[];
  bio: string;
  /** Optional: many of the team prefer not to be pictured, so cards work without a photo. */
  image?: SiteImage;
  sample: true;
}

export const providers: Provider[] = [
  {
    slug: 'provider-a',
    name: 'Provider A',
    role: 'Nail artist',
    specialties: ['Structured gel', 'Fine-line art', 'French'],
    locations: ['Lynnfield'],
    bio: 'A sample profile showing how a nail artist could introduce their style, favorite services and recent work.',
    sample: true,
  },
  {
    slug: 'provider-b',
    name: 'Provider B',
    role: 'Lash & brow specialist',
    specialties: ['Classic lashes', 'Lash lift', 'Brow lamination'],
    locations: ['Lynnfield', 'Newburyport'],
    bio: 'A sample profile for a lash and brow specialist, with the services they focus on and where they work.',
    sample: true,
  },
  {
    slug: 'provider-c',
    name: 'Provider C',
    role: 'Esthetician',
    specialties: ['HydraFacial', 'Hydrating facials', 'Waxing'],
    locations: ['Lynnfield'],
    bio: 'A sample profile for an esthetician, with treatments, skin-care focus and location.',
    sample: true,
  },
];
