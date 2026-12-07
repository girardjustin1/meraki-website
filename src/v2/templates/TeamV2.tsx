import { LOOK } from '../../data/look';
import { painted } from '../../data/painted';
import { providers, type Provider } from '../../data/providers';
import { getFamily } from '../../data/services';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, Label, MaskedImage, Pill, type Crumb } from '../components/ui';
import { locationsV2 } from '../data/site';
import { teamGroups, type TeamMember } from '../data/teamAvatars';
import { aboutCrumbs } from './AboutV2';
import { ChipNav, LineIcon, PageHead } from './PlanVisitV2';
import c from './company.module.css';
import m from './team.module.css';

export const teamCrumbs: Crumb[] = [...aboutCrumbs, { label: 'Team', href: '/team/' }];

const slugOf = (name: string) => locationsV2.find((l) => l.name === name)?.slug;

/**
 * One painted profile: a round avatar, the role, a place for the name, the
 * services that role covers and a way to book them. No name is invented.
 */
function AvatarProfile({ member }: { member: TeamMember }) {
  const families = member.families.map((slug) => getFamily(slug)!);
  const first = member.families[0];
  return (
    <li className={m.profile}>
      <MaskedImage image={member.image} shape="circle" className={m.face} />
      <Label>{member.role}</Label>
      <h3 className={m.name}>Name to come</h3>
      {families.length > 0 ? (
        <ul className={m.does} aria-label="Services">
          {families.map((f) => (
            <li key={f.slug}>
              <a href={url(`/services/${f.slug}/`)}>{f.name}</a>
            </li>
          ))}
        </ul>
      ) : (
        <p className={m.desk}>Bookings, gift cards and a hello when you arrive.</p>
      )}
      <div className={m.profileAction}>
        {first ? (
          <BookButton service={first} size="sm" />
        ) : (
          <Pill href="/plan-your-visit/" variant="outline" size="sm" chevron>
            Plan your visit
          </Pill>
        )}
      </div>
    </li>
  );
}

/** The painted team: avatar profiles grouped by the work they do, then a welcome and the two salons. */
function PaintedTeam() {
  const welcome = painted('locations/welcome');
  return (
    <>
      <PageHead
        crumbs={teamCrumbs}
        title="Our *team*"
        lead="Nail technicians, lash and brow artists, estheticians and the front desk. Find the kind of care you are after, then book it at the salon that suits you."
      >
        <ChipNav label="Team by service" items={teamGroups.map((g) => ({ label: g.title.replace(/\*/g, ''), href: `#team-${g.id}` }))} />
      </PageHead>

      <div className="container">
        <p className={c.notice} role="note">
          <strong>Illustrated for now</strong>
          <span>
            These are drawings, not portraits of real people. Many of the team prefer not to be photographed, so each role is drawn in our own style. Names, specialties and the salon each person works at
            will be added once Meraki confirms them.
          </span>
        </p>
      </div>

      {teamGroups.map((g) => (
        <section key={g.id} id={`team-${g.id}`} className={`container ${m.group} ${c.anchor}`} aria-labelledby={`team-${g.id}-title`}>
          <div className={m.groupHead}>
            <h2 id={`team-${g.id}-title`}>
              <Accent text={g.title} />
            </h2>
            <p>{g.lead}</p>
          </div>
          <ul className={m.profiles}>
            {g.members.map((member) => (
              <AvatarProfile key={member.key} member={member} />
            ))}
          </ul>
        </section>
      ))}

      <section className={`container ${c.section}`} aria-labelledby="team-welcome">
        <div className={m.welcome}>
          <MaskedImage image={welcome} shape="card" ratio="3 / 2" className={m.welcomeMedia} />
          <div className={m.welcomeCopy}>
            <h2 id="team-welcome">
              A warm welcome, <em>at either salon</em>
            </h2>
            <p>Whoever looks after you, the visit starts the same way: a hello at the front desk, then time with someone who does not rush. Choose a salon to book, and pick your service on the way.</p>
            <ul className={m.salons}>
              {locationsV2.map((l) => (
                <li key={l.slug}>
                  <p>
                    <strong>{l.name}</strong>
                    <span>
                      {l.street}, {l.city}, {l.region} {l.postalCode}
                    </span>
                  </p>
                  <div className={m.salonActions}>
                    <BookButton location={l.slug} size="sm" label={`Book ${l.name}`} />
                    <Pill href={`/locations/${l.slug}/`} variant="outline" size="sm" chevron>
                      Salon details
                    </Pill>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

/** Role label above the name, then specialties, salons and a short bio. Works without a photo. */
function TeamCard({ provider }: { provider: Provider }) {
  return (
    <li className={c.teamCard}>
      {provider.sample && <span className={c.tag}>Sample</span>}
      <div className={c.avatar}>{provider.image ? <MaskedImage image={provider.image} shape="circle" /> : <LineIcon name="person" />}</div>
      <Label>{provider.role}</Label>
      <h3>{provider.name}</h3>
      <ul className={c.specs} aria-label="Specialties">
        {provider.specialties.map((sp) => (
          <li key={sp}>{sp}</li>
        ))}
      </ul>
      <p className={c.worksAt}>
        Works at:{' '}
        {provider.locations.map((name, i) => (
          <span key={name}>
            {i > 0 && ', '}
            <a href={url(`/locations/${slugOf(name)}/`)}>{name}</a>
          </span>
        ))}
      </p>
      <p className={c.teamBio}>{provider.bio}</p>
    </li>
  );
}

/** The photo look: the sample profiles in providers.ts, grouped by salon. */
function SampleTeam() {
  return (
    <>
      <PageHead
        crumbs={teamCrumbs}
        title="Our *team*"
        lead="Nail technicians, lash and brow specialists and estheticians. Find the person whose specialties match the look you want, at the salon that suits you."
      >
        <ChipNav label="Team by salon" items={locationsV2.map((l) => ({ label: `${l.name} team`, href: `#team-${l.slug}` }))} />
      </PageHead>

      <div className="container">
        <p className={c.notice} role="note">
          <strong>Sample profiles</strong>
          <span>
            These profiles show the format. They are not real Meraki staff and will be replaced with approved bios and specialties. Photos are optional, since many of the team prefer not to be
            pictured.
          </span>
        </p>
      </div>

      {locationsV2.map((l) => {
        const people = providers.filter((p) => p.locations.includes(l.name as Provider['locations'][number]));
        return (
          <section key={l.slug} id={`team-${l.slug}`} className={`container ${c.section} ${c.anchor}`} aria-labelledby={`team-${l.slug}-title`}>
            <div className={c.teamHead}>
              <div>
                <h2 id={`team-${l.slug}-title`}>
                  In <em>{l.name}</em>
                </h2>
                <p>
                  {l.street}, {l.city}, {l.region} {l.postalCode}
                </p>
              </div>
              <div className={c.proseActions}>
                <BookButton location={l.slug} label={`Book ${l.name}`} />
                <Pill href={`/locations/${l.slug}/`} variant="outline" chevron>
                  Salon details
                </Pill>
              </div>
            </div>
            <ul className={c.teamGrid}>
              {people.map((p) => (
                <TeamCard key={p.slug} provider={p} />
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}

/**
 * Team directory. In the painted look it shows illustrated avatar profiles by
 * role, with no names until Meraki supplies them. In the photo look it shows
 * the sample profiles from providers.ts. Either way the page says plainly that
 * these are not real staff, and its route stays noindex.
 */
export function TeamV2() {
  return <ShellV2 currentPath="/team/">{LOOK === 'painted' ? <PaintedTeam /> : <SampleTeam />}</ShellV2>;
}
