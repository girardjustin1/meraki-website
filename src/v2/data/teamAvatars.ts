/**
 * The painted team: illustrated stand-ins for staff who prefer not to be
 * photographed. Every face is invented. None is a portrait of a real Meraki
 * team member, and no name is attached to any of them.
 *
 * Roles follow how Meraki's menu divides the work; the split per person is a
 * placeholder. TODO(client): real names, roles, who performs which services at
 * which salon, and each person's agreement to be drawn.
 */
import type { SiteImage } from '../../data/images';
import { painted } from '../../data/painted';
import type { LocationV2 } from './site';

export interface TeamMember {
  key: string;
  role: string;
  /** Service families this person could be offered for in booking. */
  families: string[];
  image: SiteImage;
}

const member = (name: string, role: string, families: string[]): TeamMember => ({ key: name, role, families, image: painted(`team/${name}`) });

export const team: TeamMember[] = [
  member('ponytail', 'Nail technician', ['nails-and-pedicures']),
  member('hijab', 'Nail technician', ['nails-and-pedicures']),
  member('short-hair', 'Nail technician', ['nails-and-pedicures']),
  member('top-bun', 'Lash artist', ['lashes']),
  member('braids', 'Lash and brow artist', ['lashes', 'brows']),
  member('plait', 'Esthetician', ['facials', 'hydrafacials', 'waxing']),
  member('silver-bob', 'Esthetician', ['facials', 'hydrafacials', 'waxing']),
  member('waves', 'Front desk', []),
];

export interface TeamGroup {
  id: string;
  /** Wrap words in *asterisks* for the italic accent. */
  title: string;
  lead: string;
  members: TeamMember[];
}

const doing = (...families: string[]) => team.filter((m) => m.families.some((f) => families.includes(f)));

/** The team by the kind of work they do, in the order of the menu. */
export const teamGroups: TeamGroup[] = [
  { id: 'nails', title: 'Nails and *pedicures*', lead: 'Manicures, pedicures, gel, dip and nail art.', members: doing('nails-and-pedicures') },
  { id: 'lashes-brows', title: 'Lashes and *brows*', lead: 'Lash extensions, lifts and tints, and brow shaping.', members: doing('lashes', 'brows') },
  { id: 'skin', title: 'Skin and *waxing*', lead: 'Facials and HydraFacials in Lynnfield, and waxing at both salons.', members: doing('facials', 'hydrafacials', 'waxing') },
  { id: 'front-desk', title: 'At the *front desk*', lead: 'The first hello, and help with bookings and gift cards.', members: team.filter((m) => m.families.length === 0) },
];

/** The group a member belongs to, for linking to their part of the team page. */
export const groupOf = (member: TeamMember) => teamGroups.find((g) => g.members.includes(member))!;

/**
 * A few avatars for one salon: one per kind of work it offers, then the front
 * desk. Which real person works where is not known yet, so this only follows
 * the salon's menu. The second person in each group is preferred, so the row
 * does not repeat the three faces already shown in the "at work" circles.
 */
export const teamAt = (location: LocationV2, count = 4): TeamMember[] => {
  const here = (m: TeamMember) => m.families.length === 0 || m.families.some((f) => !location.unavailableFamilies.includes(f));
  return teamGroups
    .map((g) => {
      const people = g.members.filter(here);
      return people[1] ?? people[0];
    })
    .filter((m): m is TeamMember => Boolean(m))
    .slice(0, count);
};
