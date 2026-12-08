/**
 * Service hub (Nov 23, 2026): one page per kind of treatment, with the smaller
 * treatments as anchored sections. Data-driven from src/v2/data/hubs.ts; Nails
 * is the first hub and renders at /services/nails-and-pedicures/.
 *
 * Page order: one H1 and a short intro that answers what it is, who it is for,
 * the starting price, the time and where; a jump list; the treatment groups;
 * real photos (a placeholder until Meraki supplies them); a booking card per
 * salon; FAQs shown in full (the same items, and only those, feed FAQPage
 * structured data); reviews; related families.
 *
 * Every treatment section links to its existing detailed service page. No page
 * is removed by this template.
 */
import { Fragment } from 'react';
import type { SiteImage } from '../../data/images';
import { isPublishedService, type Service } from '../../data/services';
import type { ArticleSummary } from '../../journal/types';
import { topicSlug } from '../../journal/types';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { useLaunchView } from '../../lib/launchView';
import { formatMinutes, formatPrice } from '../../lib/format';
import { priceSummary, timeSummary } from '../components/MenuV2';
import { photoSlots } from '../../data/realPhotos';
import { HeroV2, JournalRow, RealPhotoBand, ReviewCarousel, Split } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, Chevron, CheckList, ClientTodo, Crumbs, Pill, Rich, SectionIntro, TextLink } from '../components/ui';
import { familyLocations, getFamilyContent, serviceLocations, serviceTitle, townList } from '../data/familyContent';
import { sectionServices, type HubSection, type ServiceHub } from '../data/hubs';
import { mixedReviews, reviewsMentioning } from '../data/reviews';
import { locationsV2 } from '../data/site';
import { GiftLine, LocationChoice, OtherFamilies } from './FamilyPageV2';
import t from './services.module.css';
import h from './serviceHub.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/** The painted look and stock portraits are decoration here, not information. */
const decorative = (image: SiteImage): SiteImage => ({ ...image, alt: '' });

const published = (section: HubSection) => sectionServices(section).filter(isPublishedService);

/** Lowest published "from" price of a section's services. */
export const sectionFrom = (section: HubSection): number | null => {
  const prices = published(section)
    .map((s) => s.fromPrice)
    .filter((p): p is number => typeof p === 'number');
  return prices.length ? Math.min(...prices) : null;
};

const allSections = (hub: ServiceHub) => hub.groups.flatMap((g) => g.sections);
const findSection = (hub: ServiceHub, id: string) => allSections(hub).find((s) => s.id === id);

/** "Manicures from $25, pedicures from $35, gel from $35…" */
export const hubPriceLine = (hub: ServiceHub) =>
  hub.priceFrom
    .map(({ section, label }) => {
      const found = findSection(hub, section);
      const low = found ? sectionFrom(found) : null;
      return low === null ? null : `${label} from ${formatPrice(low)}`;
    })
    .filter(Boolean)
    .join(', ');

/** Shortest and longest published time across the named sections, in minutes. */
export const hubTimeRange = (hub: ServiceHub) => {
  const minutes = hub.timeFrom
    .flatMap((id) => (findSection(hub, id) ? published(findSection(hub, id)!) : []))
    .flatMap((s) => s.options.map((o) => o.minutes))
    .filter((m): m is number => typeof m === 'number');
  return minutes.length ? { low: Math.min(...minutes), high: Math.max(...minutes) } : null;
};

/** Title, description, breadcrumb and the FAQs that are on the page. */
export const hubMeta = (hub: ServiceHub) => ({
  title: hub.title,
  description: hub.description,
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: hub.name, href: `/services/${hub.slug}/` },
  ],
  faq: hub.faqs,
});

/* ── Pieces ───────────────────────────────────────────── */

function ServiceRow({ service }: { service: Service }) {
  const where = serviceLocations(service);
  const timed = service.options.length === 1 && service.minutes;
  return (
    <li className={h.row}>
      <div className={h.rowCopy}>
        <a className={h.rowName} href={url(`/services/${service.slug}/`)}>
          {serviceTitle(service)}
        </a>
        {service.description && <p className={h.phoneFold}>{service.description}</p>}
        {where.length === 1 && <p className={h.rowWhere}>{where[0].name} only</p>}
      </div>
      <p className={h.rowMeta}>
        <span className={h.rowPrice}>{priceSummary(service)}</span>
        <span>{timed ? formatMinutes(service.minutes) : service.options.length > 1 ? `${service.options.length} options` : timeSummary(service)}</span>
      </p>
    </li>
  );
}

function TreatmentSection({ hub, section }: { hub: ServiceHub; section: HubSection }) {
  const list = published(section);
  // A section with no confirmed menu entry yet (acrylics, Nov 24, 2026) still shows, without prices.
  if (!list.length && !section.todo) return null;
  const single = list.length === 1 ? list[0] : undefined;
  return (
    <article className={h.treatment} id={section.id} aria-labelledby={`${section.id}-title`}>
      <header className={h.treatmentHead}>
        <h3 id={`${section.id}-title`}>{section.title}</h3>
        {sectionFrom(section) !== null && <p className={h.from}>From {formatPrice(sectionFrom(section))}</p>}
      </header>
      <p className={cx(h.summary, list.length > 0 && h.phoneFold)}>{section.summary}</p>
      {list.length > 0 && (
        <ul className={h.rows}>
          {list.map((s) => (
            <ServiceRow key={s.slug} service={s} />
          ))}
        </ul>
      )}
      {section.todo && <ClientTodo>{section.todo}</ClientTodo>}
      <div className={h.treatmentActions}>
        <BookButton service={single?.slug ?? hub.slug} size="sm" />
        {single ? (
          <TextLink href={`/services/${single.slug}/`}>
            All options<span className="visually-hidden"> for {serviceTitle(single)}</span>
          </TextLink>
        ) : (
          <TextLink href="#where">Where to book</TextLink>
        )}
        {/*
          Phones only (audit, Nov 24, 2026): the section’s summary and each
          service’s description start folded, leaving names, prices, times and
          Book. The text is always in the HTML; wider screens fold nothing.
        */}
        {list.length > 0 && (
          <details className={h.phoneToggle}>
            <summary>
              <span className={h.toggleClosed}>Details</span>
              <span className={h.toggleOpen}>Hide details</span>
              <Chevron />
            </summary>
          </details>
        )}
      </div>
    </article>
  );
}

/* ── Page ─────────────────────────────────────────────── */

export interface ServiceHubV2Props {
  hub: ServiceHub;
  /** Journal articles already filtered to this hub's topic. */
  articles?: ArticleSummary[];
  /** Real photos of Meraki's work, once supplied. */
  photos?: SiteImage[];
  /** Show TODO(client) placeholders. Defaults to every build except production. */
  placeholders?: boolean;
}

export function ServiceHubV2({ hub, articles = [], photos = [], placeholders: showPlaceholders }: ServiceHubV2Props) {
  const live = useLaunchView();
  const placeholders = showPlaceholders ?? !live;
  const content = getFamilyContent(hub.slug);
  const where = familyLocations(hub.slug);
  const range = hubTimeRange(hub);
  const reviews = content.reviewKeywords.length ? reviewsMentioning(content.reviewKeywords) : mixedReviews(8);
  const lynnfield = locationsV2[0];
  const journal = content.journalCategory ? { allHref: `/journal/topic/${topicSlug(content.journalCategory)}/`, allLabel: `All ${content.journalCategory.toLowerCase()} guides` } : {};

  return (
    <ShellV2 currentPath="/services/">
      <HeroV2
        above={
          <Crumbs
            items={[
              { label: 'Services', href: '/services/' },
              { label: hub.name, href: `/services/${hub.slug}/` },
            ]}
          />
        }
        title={hub.h1}
        lead={<span className={t.heroIntro}>{hub.what}</span>}
        left={decorative(content.hero[0])}
        right={decorative(content.hero[1])}
        actions={
          <>
            {where.map((l) => (
              <BookButton key={l.slug} location={l.slug} service={hub.slug} label={where.length > 1 ? `Book ${l.name}` : undefined} />
            ))}
          </>
        }
        below={
          <>
            <dl className={h.facts}>
              <div>
                <dt>Who it’s for</dt>
                <dd>{hub.who}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>{hubPriceLine(hub)}. Gratuity not included.</dd>
              </div>
              {range && (
                <div>
                  <dt>Time</dt>
                  <dd>
                    {formatMinutes(range.low)} to {formatMinutes(range.high)} {hub.timeLabel}. {hub.timeNote}
                  </dd>
                </div>
              )}
              <div>
                <dt>Where</dt>
                <dd>
                  {where.length > 1 ? 'Both salons: ' : ''}
                  {where.map((l, i) => (
                    <Fragment key={l.slug}>
                      {i > 0 && ' and '}
                      <a href={url(`/locations/${l.slug}/`)}>
                        {l.name}, {l.region}
                      </a>
                    </Fragment>
                  ))}
                  . Open seven days.
                </dd>
              </div>
            </dl>
            {hub.todos?.map((todo) => (
              <ClientTodo key={todo}>{todo}</ClientTodo>
            ))}
          </>
        }
      />

      <nav className={cx('container', h.jump)} aria-labelledby="jump-title">
        <h2 id="jump-title" className={h.jumpTitle}>
          On this page
        </h2>
        <div className={h.jumpGroups}>
          {hub.groups.map((g) => (
            <div key={g.id}>
              <a className={h.jumpGroup} href={`#${g.id}`}>
                <Accent text={g.title} />
              </a>
              <ul>
                {g.sections
                  .filter((s) => published(s).length || s.todo)
                  .map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>
                        <span>{s.title}</span>
                        {sectionFrom(s) !== null && <span className={h.jumpPrice}>from {formatPrice(sectionFrom(s))}</span>}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      {hub.groups.map((g) => (
        <section key={g.id} className={cx('container', t.section, t.anchor)} id={g.id} aria-labelledby={`${g.id}-title`}>
          <SectionIntro id={`${g.id}-title`} title={g.title} lead={g.lead} align="left" />
          <div className={h.treatments}>
            {g.sections.map((s) => (
              <TreatmentSection key={s.id} hub={hub} section={s} />
            ))}
          </div>
        </section>
      ))}

      <p className={cx('container', t.menuNote, t.menuNoteCenter)}>
        Prices are base prices from our menu of October 28, 2026, and gratuity is not included. Where a time shows Ask or options, we confirm it when you book.{' '}
        <a href={url('/before-you-book/')}>What the base price covers</a>
      </p>

      {/* Real work only (src/data/realPhotos.ts): the brief on staging until photos arrive, nothing in production. */}
      <RealPhotoBand
        slot={photos.length ? { ...photoSlots['nails-work'], photos: photos.map((p) => ({ ...p, source: '', permission: '' })) } : photoSlots['nails-work']}
        id="work"
        title="Recent *work*"
        lead={`${hub.name} by our team in Lynnfield and Newburyport.`}
        placeholders={placeholders}
      />

      <section className={cx('container', t.section, t.anchor)} id="where" aria-labelledby="where-title">
        <SectionIntro
          id="where-title"
          title="Book at your *salon*"
          lead={where.length > 1 ? `${hub.name} are on the menu at both salons. Each has its own team, phone number and booking.` : `${hub.name} are offered in ${townList(where)}.`}
        />
        <LocationChoice
          offered={where}
          service={hub.slug}
          unavailable={(l) => `${hub.name} are not offered in ${l.name}. Please book at our ${townList(where)} salon.`}
        />
      </section>

      {content.touch && (
        <Split id="touch" image={lynnfield.photos[1]} title="The Meraki *touch*" flip ratio="4 / 3">
          <p className={t.prose}>{content.touch.lead}</p>
          <CheckList
            items={content.touch.bullets.map((b) => (
              <Fragment key={b.label}>
                <strong>{b.label}:</strong> {b.text}
              </Fragment>
            ))}
          />
          <TextLink href="/policies/">Read our spa policies</TextLink>
        </Split>
      )}

      <section className={cx('container', t.section)} aria-labelledby="faq">
        <SectionIntro id="faq" title={`Questions about *${hub.noun}*`} lead="Short, direct answers to what guests ask us most." />
        <div className={h.faqs}>
          {hub.faqs.map((f) => (
            <div key={f.question} className={h.faq}>
              <h3>{f.question}</h3>
              <p>
                <Rich text={f.answer} />
              </p>
            </div>
          ))}
        </div>
        <p className={t.faqMore}>
          <TextLink href="/policies/">Spa policies</TextLink>
          <TextLink href="/faqs/">All FAQs</TextLink>
        </p>
      </section>

      <ReviewCarousel reviews={reviews} />

      <OtherFamilies current={hub.slug} pairs={hub.pairs} />

      <GiftLine title="Know someone who would *love this?*">A Meraki gift card can be used for any service on our menu, at either salon. Buy one online and send it in minutes.</GiftLine>

      <JournalRow articles={articles} title="From the *journal*" {...journal} />

      <div className={cx('container', h.closing)}>
        <Pill href="/services/" variant="outline">
          All services
        </Pill>
      </div>
    </ShellV2>
  );
}
