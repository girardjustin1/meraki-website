import { LocationsSection, HeroV2, ReviewCarousel, Split } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, CheckChip, Chevron, ClientTodo, Crumbs, MaskedImage, Pill, SectionIntro, TextLink, type Crumb } from '../components/ui';
import { aboutHero, amenities, meaning, ownerNote, values, workWithUs, type OwnerNote, type ValueIcon } from '../data/aboutContent';
import { portraits } from '../data/images';
import { mixedReviews } from '../data/reviews';
import { locationsV2 } from '../data/site';
import { Accent } from '../../lib/Accent';
import { useLaunchView } from '../../lib/launchView';
import { CallPills, IconCircle, type IconName } from './PlanVisitV2';
import c from './company.module.css';

export const aboutCrumbs: Crumb[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
];

const valueIcons: Record<ValueIcon, IconName> = { shield: 'shield', price: 'price', clock: 'clock', pin: 'pin', calendar: 'calendar', gift: 'gift' };

/**
 * A word from the owner. Until `ownerNote` is filled in (see aboutContent.ts)
 * this renders a clearly marked empty slot, so nobody mistakes filler for a quote.
 * A note marked `draft` (words written to show the direction, not the owner's) is
 * tagged "Draft" on staging and left out of production entirely.
 */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export function OwnerNoteBlock({ note, production: asProduction }: { note: OwnerNote; production?: boolean }) {
  const live = useLaunchView();
  const production = asProduction ?? live;
  const filled = Boolean(note.quote && note.name);
  if (filled && note.draft && production) return null;
  return (
    <section className={`container ${c.section}`} aria-labelledby="owner">
      <div className={`${c.owner} ${filled && !note.draft ? '' : c.ownerEmpty}`}>
        <div className={c.ownerMedia}>
          {note.portrait ? (
            <MaskedImage
              image={note.portrait}
              shape={note.portraitFrame?.shape ?? 'capsule'}
              ratio={note.portraitFrame?.shape === 'circle' ? undefined : note.portraitFrame?.ratio}
              focus={note.portraitFrame?.focus ?? '50% 40%'}
              sizes="(max-width: 44rem) 9rem, 14rem"
            />
          ) : (
            <div className={`${c.ownerBlank} ${note.name ? c.ownerInitials : ''}`} aria-hidden="true">
              {/* Initials stand in until there is a photo; with no name yet, the slot says what goes here. */}
              {note.name ? initials(note.name) : 'Portrait'}
            </div>
          )}
        </div>
        <div className={c.ownerCopy}>
          {(!filled || note.draft) && <span className={c.tag}>{filled ? 'Draft' : 'Placeholder'}</span>}
          <h2 id="owner">
            <Accent text="A word from *our owner*" />
          </h2>
          {filled ? (
            <>
              <blockquote className={c.ownerQuote}>{note.quote}</blockquote>
              <p className={c.ownerBy}>
                <strong>{note.name}</strong>
                {note.role && <>, {note.role}</>}
              </p>
              {note.draft && (
                <ClientTodo>
                  A draft to set the direction, not the owner’s words. Rewrite or approve it, confirm the title, and confirm the photo can be used. Hidden on the live site until then.
                </ClientTodo>
              )}
            </>
          ) : (
            <p>This space is held for a short note from Meraki’s owner, in their own words, with their name and a portrait. Nothing has been written on their behalf.</p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Real salon photos in a swipeable row on the page's one dark band. */
export function StepInside() {
  const photos = locationsV2.flatMap((l) => l.photos.map((image) => ({ image, salon: l.name })));
  return (
    <section className={c.band} aria-labelledby="inside" data-carousel>
      <div className="container">
        <SectionIntro
          id="inside"
          title="Step *inside*"
          lead="Bright rooms, comfortable chairs and everything in its place. Here is what you walk into."
          align="left"
          onDark
          action={
            <div className={c.sliderControls} data-carousel-controls hidden>
              <button type="button" className={`${c.sliderBtn} ${c.sliderPrev}`} data-carousel-prev aria-label="Previous photo">
                <Chevron />
              </button>
              <button type="button" className={c.sliderBtn} data-carousel-next>
                Next <Chevron />
              </button>
            </div>
          }
        />
      </div>
      <ul className={c.slider} data-carousel-track tabIndex={0} aria-label="Photos of the salons">
        {photos.map(({ image, salon }) => (
          <li key={image.src} className={c.slide}>
            <MaskedImage image={image} shape="card" className={c.slidePhoto} />
            <p className={c.slideCaption}>Meraki Spa {salon}</p>
          </li>
        ))}
      </ul>
      <div className="container">
        <ul className={c.amenities}>
          {amenities.map((a) => (
            <li key={a}>
              <CheckChip onDark>{a}</CheckChip>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The about hero's pictures. The page preloads the right one (`heroPreload`). */
export const aboutHeroPictures = { left: portraits.silver, right: portraits.relaxed, strip: [portraits.nails, portraits.brows] };

export function AboutV2() {
  const lynnfield = locationsV2[0];
  return (
    <ShellV2 currentPath="/about/">
      <HeroV2
        above={<Crumbs items={aboutCrumbs} />}
        title={aboutHero.title}
        lead={
          <>
            {aboutHero.lead} <strong>{aboutHero.leadStrong}</strong>
          </>
        }
        {...aboutHeroPictures}
        actions={
          <>
            <BookButton />
            <Pill href="/locations/" variant="outline">
              Find a salon
            </Pill>
          </>
        }
      />

      <Split id="meaning" image={lynnfield.photos[1] ?? lynnfield.image} title={meaning.title} ratio="4 / 3">
        {meaning.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className={c.splitLinks}>
          <TextLink href="/locations/">Visit a salon</TextLink>
          <TextLink href="/services/">See the menu</TextLink>
        </div>
      </Split>

      <section className={`container ${c.section}`} aria-labelledby="values">
        <SectionIntro id="values" title="What makes Meraki *different*" lead="Six things you can count on at every visit, in either salon." />
        <ul className={c.values}>
          {values.map((v) => (
            <li key={v.title} className={c.value}>
              <IconCircle name={valueIcons[v.icon]} />
              <h3>{v.title}</h3>
              <p className={c.valueBold}>{v.bold}</p>
              <p className={c.valueBody}>{v.body}</p>
              <TextLink href={v.link.href}>{v.link.label}</TextLink>
            </li>
          ))}
        </ul>
      </section>

      <StepInside />

      <OwnerNoteBlock note={ownerNote} />

      <LocationsSection title="Find us in *two towns*" lead="Lynnfield and Newburyport, both open seven days a week with evening hours on weekdays." />

      <ReviewCarousel reviews={mixedReviews(8)} title="In our guests’ *words*" />

      <section className={`container ${c.section}`} aria-labelledby="work">
        <div className={c.contact}>
          <h2 id="work">
            <Accent text={workWithUs.title} />
          </h2>
          <p>{workWithUs.body}</p>
          <div className={c.proseActions}>
            <CallPills />
          </div>
        </div>
      </section>
    </ShellV2>
  );
}
