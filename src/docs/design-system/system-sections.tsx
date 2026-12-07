/**
 * Design System › Illustration system: the sets, and two concept samples that
 * show what they are for: choosing who you see when booking, and a service
 * page with its steps drawn.
 */
import { getService } from '../../data/services';
import type { SiteImage } from '../../data/images';
import { formatMinutes, formatPrice } from '../../lib/format';
import { BookButton, MaskedImage, Pill } from '../../v2/components/ui';
import { Facts, StatusTag, V2Stage } from '../components';
import { art, customers, elements, keystone, stepSets, stepsFor, swan, team, totals, type Step, type TeamMember } from './illustration-system';
import t from './system.module.css';

export { totals } from './illustration-system';

export const SystemFacts = () => (
  <Facts
    items={[
      [String(totals.customers), 'New smiling customers'],
      [String(totals.team), 'Team members, for booking'],
      [String(totals.elements), 'Standalone spa elements'],
      [String(totals.steps), 'Service step illustrations'],
    ]}
  />
);

const Plain = ({ image, className }: { image: SiteImage; className?: string }) => <img className={className} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />;

/** Three kinds of subject, one way of painting them. */
export const OneHand = () => (
  <div className={`sb-unstyled ${t.hand}`}>
    <figure>
      <Plain image={art('customers/curls')} className={t.capsule} />
      <figcaption>
        <b>Customers</b>
        <span>Relaxed and happy, each in their own way: serene, amused, proud, delighted.</span>
      </figcaption>
    </figure>
    <figure>
      <Plain image={art('team/braids')} className={t.circle} />
      <figcaption>
        <b>Team</b>
        <span>Looking at you, in the dark apron. They are ready for you.</span>
      </figcaption>
    </figure>
    <figure>
      <Plain image={keystone} className={t.card} />
      <figcaption>
        <b>Things</b>
        <span>The same two-tone brushwork, on the tools and the room’s small comforts.</span>
      </figcaption>
    </figure>
  </div>
);

export const Customers = () => (
  <div className={`sb-unstyled ${t.people}`}>
    {customers.map(({ key, image }) => (
      <Plain key={key} image={image} className={t.capsule} />
    ))}
  </div>
);

const Member = ({ member }: { member: TeamMember }) => (
  <figure className={t.member}>
    <Plain image={member.image} className={t.circle} />
    <figcaption>
      <b>{member.role}</b>
      <span>Name to come</span>
    </figcaption>
  </figure>
);

export const Team = () => (
  <div className={`sb-unstyled ${t.team}`}>
    {team.map((m) => (
      <Member key={m.key} member={m} />
    ))}
  </div>
);

/** A real radio group, so the sample behaves like the step it proposes. */
function Picker({ family, id }: { family: string; id: string }) {
  const people = team.filter((m) => m.families.includes(family));
  return (
    <fieldset className={t.picker}>
      <legend className={t.pickerLegend}>Choose who you see</legend>
      <div className={t.options}>
        <label className={t.option}>
          <input type="radio" name={id} defaultChecked />
          <span className={t.any} aria-hidden="true">
            Any
          </span>
          <b>No preference</b>
          <span>First available</span>
        </label>
        {people.map((m) => (
          <label key={m.key} className={t.option}>
            <input type="radio" name={id} />
            <Plain image={{ ...m.image, alt: '' }} className={t.circle} />
            <b>Name to come</b>
            <span>{m.role}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Concept: a "who" step added to the booking chooser. */
export const ProviderPicker = () => (
  <figure className={`sb-unstyled ${t.sample}`}>
    <V2Stage className={t.stage}>
      <p className={t.kicker}>Lash extensions · Lynnfield</p>
      <Picker family="lashes" id="who-lashes" />
      <div className={t.actions}>
        <BookButton label="Continue" service="lashes" location="lynnfield" />
      </div>
    </V2Stage>
    <figcaption className={t.note}>Concept: a “who” step in the booking chooser. It works as a real radio group. Names are left blank on purpose.</figcaption>
  </figure>
);

export const Elements = () => (
  <div className={`sb-unstyled ${t.elements}`}>
    {elements.map(({ key, name, image }) => (
      <figure key={key}>
        <div className={t.tile}>
          <Plain image={image} />
        </div>
        <figcaption>{name.replace(/-/g, ' ')}</figcaption>
      </figure>
    ))}
  </div>
);

/** Elements used the way they are meant to be: tucked around content, on any brand color. */
export const Treatments = () => (
  <figure className={`sb-unstyled ${t.sample}`}>
    <V2Stage className={t.treatments}>
      <div className={`${t.band} ${t.bandMint}`}>
        <Plain image={{ ...art('elements/towel-stack'), alt: '' }} className={t.cornerLeft} />
        <Plain image={{ ...art('elements/polish-trio'), alt: '' }} className={t.cornerRight} />
        <p className={t.display}>
          A little time for you <em>is never wasted.</em>
        </p>
        <BookButton />
      </div>
      <div className={`${t.band} ${t.bandDark}`}>
        <Plain image={{ ...art('elements/ribbon-bow'), alt: '' }} className={t.cornerRight} />
        <p className={t.display}>
          Give the gift of <em>time off</em>
        </p>
        <Pill href="/gift-cards/" variant="light">
          Buy a gift card
        </Pill>
      </div>
      <div className={t.divider} aria-hidden="true">
        {['droplets', 'towel-roll', 'swatch-row', 'hand-mirror', 'ribbon-bow'].map((name) => (
          <Plain key={name} image={{ ...art(`elements/${name}`), alt: '' }} />
        ))}
      </div>
    </V2Stage>
    <figcaption className={t.note}>In use: elements at the corners of a closing band, on the dark band, and as a divider row. The files are transparent, so they sit on any brand color. “Give the gift of time off” is sample wording.</figcaption>
  </figure>
);

const StepList = ({ steps }: { steps: Step[] }) => (
  <ol className={t.steps}>
    {steps.map((step) => (
      <li key={step.label}>
        <span className={t.spot}>
          <Plain image={{ ...step.image, alt: '' }} />
        </span>
        <b>{step.label}</b>
        <span>{step.detail}</span>
      </li>
    ))}
  </ol>
);

/** Every written step on the six family pages, with its picture. */
export const AllSteps = () => (
  <>
    {stepSets.map((set) => (
      <section key={set.slug} className={`sb-unstyled ${t.stepSet}`}>
        <h3 className={t.stepTitle}>{set.title}</h3>
        <StepList steps={set.steps} />
      </section>
    ))}
  </>
);

/** Concept: a service page that uses all four sets together. */
export function ServicePage() {
  const service = getService('signature-manicure')!;
  const set = stepsFor('nails-and-pedicures');
  return (
    <figure className={`sb-unstyled ${t.sample}`}>
      <V2Stage className={t.page}>
        <header className={t.pageHead}>
          <div className={t.pageCopy}>
            <p className={t.kicker}>Nails &amp; pedicures</p>
            <p className={t.display}>{service.name}</p>
            <p className={t.lead}>{service.description}</p>
            <p className={t.meta}>
              {formatPrice(service.fromPrice)} · {formatMinutes(service.minutes)}
            </p>
            <BookButton service={service.slug} />
          </div>
          <div className={t.pageArt}>
            <Plain image={{ ...art('elements/swatch-row'), alt: '' }} className={t.floatTop} />
            <MaskedImage image={art('customers/fringe')} shape="capsule" />
            <Plain image={{ ...art('elements/polish-trio'), alt: '' }} className={t.floatBottom} />
          </div>
        </header>
        <section className={t.pageSection}>
          <p className={t.sectionTitle}>{set.title}</p>
          <StepList steps={set.steps} />
        </section>
        <section className={t.pageSection}>
          <Picker family="nails-and-pedicures" id="who-nails" />
        </section>
      </V2Stage>
      <figcaption className={t.note}>
        Concept: one service page built from all four sets. The name, description, price, time and step wording are the live site data. The layout is a sketch, not the current template.
      </figcaption>
    </figure>
  );
}

/** Staff and customers together. The same cast as the avatars above. */
export const Scenes = () => (
  <div className={`sb-unstyled ${t.scenes}`}>
    {sceneKeys.map(([key, label]) => (
      <figure key={key}>
        <Plain image={art(`scenes/${key}`)} className={t.card} />
        <figcaption>{label}</figcaption>
      </figure>
    ))}
  </div>
);

const sceneKeys: [key: string, label: string][] = [
  ['manicure', 'Manicure'],
  ['pedicure', 'Pedicure'],
  ['lashes', 'Lash extensions'],
  ['brows', 'Brow tinting'],
  ['facial', 'Facial'],
  ['consultation', 'Skin consultation'],
  ['waxing', 'Waxing'],
  ['front-desk', 'Front desk welcome'],
  ['gift', 'Giving a gift card'],
  ['friends', 'Pedicures with a friend'],
  ['reveal', 'The finished manicure'],
];

/** The swan as a painted character: full images, then standalone pieces. */
export const Swan = () => (
  <>
    <div className={`sb-unstyled ${t.swanWide}`}>
      {[swan.glide, swan.withCustomer, swan.pair, swan.evening].map((image) => (
        <Plain key={image.src} image={image} className={t.card} />
      ))}
    </div>
    <div className={`sb-unstyled ${t.swanSmall}`}>
      <Plain image={swan.portrait} className={t.capsule} />
      {[swan.float, swan.resting, swan.ribbon, swan.feather].map((image) => (
        <div key={image.src} className={t.tile}>
          <Plain image={image} />
        </div>
      ))}
    </div>
  </>
);

export const Tag = () => <StatusTag status="draft">Concept</StatusTag>;
