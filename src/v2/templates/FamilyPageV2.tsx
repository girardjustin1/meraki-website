/**
 * Service family hub (/services/{family}/): Tend's service-detail template
 * translated for a spa (reference/tend-audit/audit-2-services.md, section 9b).
 * The open price menu takes the slot of Tend's insurance block, moved up.
 *
 * Add-ons use the same template in a lighter form (the sections they have no
 * copy for are left out). Massage is a status page with no booking; it and
 * packages are unpublished for now (services.ts), so neither page is built.
 * Families with a hub in src/v2/data/hubs.ts (Nails) render ServiceHubV2 instead.
 */
import { Fragment, type ReactNode } from 'react';
import { familySceneServices, serviceScene } from '../../data/serviceScenes';
import { getService, isPublishedFamily, servicesInFamily, type Service, type ServiceFamily } from '../../data/services';
import { site } from '../../data/site';
import type { ArticleSummary } from '../../journal/types';
import { topicSlug } from '../../journal/types';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { formatPrice } from '../../lib/format';
import { MenuV2, priceSummary, type MenuGroup } from '../components/MenuV2';
import { photoSlots, type PhotoSlotId } from '../../data/realPhotos';
import { DarkBand, ExpandPills, FamilyCardV2, FaqSection, HeroV2, IllustratedSteps, JournalRow, OfferBand, RatingLine, RealPhotoBand, ReviewCarousel, SceneStrip, Split, type SceneLink } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, CheckList, Crumbs, Pill, Rich, SectionIntro, TextLink } from '../components/ui';
import { ComparisonTable } from '../../journal/ComparisonTable/ComparisonTable';
import { familyFacts, familyLocations, fitDescription, fixedTitle, getFamilyContent, localTitle, serviceTitle, townList, type FamilyContent } from '../data/familyContent';
import { mixedReviews, reviewsMentioning } from '../data/reviews';
import { locationsV2, mainFamilies, type LocationV2 } from '../data/site';
import { familySteps } from '../data/steps';
import t from './services.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

// Copy with [label](/path/) links: `Rich` now lives with the other small pieces, so FAQ answers can use it too.
export { Rich };

/* ── Choose your location ─────────────────────────────── */

export interface LocationChoiceProps {
  /** Salons where this can be booked. The others say so plainly. */
  offered: LocationV2[];
  /** Family or service slug carried into the booking link. */
  service: string;
  /** What to say on a salon's card when it does not offer this. */
  unavailable: (location: LocationV2) => string;
}

/** Two fixed salon cards in place of Tend's geolocated carousel. */
export function LocationChoice({ offered, service, unavailable }: LocationChoiceProps) {
  // Label standard (Justin, Nov 29, 2026): "Book now", or "Book {Salon}" only where both salons offer it.
  const bookLabel = (l: LocationV2) => (offered.length > 1 ? `Book ${l.name}` : 'Book now');
  return (
    <div className={t.choice}>
      {locationsV2.map((l) => {
        const on = offered.includes(l);
        return (
          <article key={l.slug} className={cx(t.choiceCard, !on && t.choiceOff)}>
            <h3 className={t.choiceName}>
              <a href={url(`/locations/${l.slug}/`)}>{l.name}</a>
            </h3>
            <address className={t.choiceAddress}>
              {l.street}, {l.city}, {l.region} {l.postalCode}
              <br /> <a href={l.tel}>{l.phone}</a>{' '}
            </address>
            {l.hours && (
              <ul className={t.choiceHours} aria-label={`${l.name} hours`}>
                {l.hours.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            {!on && <p className={t.choiceNote}>{unavailable(l)}</p>}
            <div className={t.choiceActions}>
              {on && <BookButton location={l.slug} service={service} label={bookLabel(l)} size="sm" />}
              <TextLink href={`/locations/${l.slug}/`}>
                Salon details<span className="visually-hidden">: {l.name}</span>
              </TextLink>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ── Other families ───────────────────────────────────── */

/** The other main families as cards, natural pairings first. Always six, so the grid has no orphan. */
export function OtherFamilies({ current, pairs, title = 'Other services at *Meraki Spa*', lead }: { current: string; pairs: string[]; title?: string; lead?: string }) {
  const rank = (slug: string) => (pairs.includes(slug) ? pairs.indexOf(slug) : pairs.length);
  // Unpublished families (packages, massage) are never suggested.
  const others = mainFamilies
    .filter((f) => f.slug !== current && isPublishedFamily(f.slug))
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .slice(0, 6);
  return (
    <section className={cx('container', t.section, t.anchor)} id="other" aria-labelledby="other-title">
      <SectionIntro id="other-title" title={title} lead={lead} />
      <ul className={t.famGrid}>
        {others.map((f) => (
          <li key={f.slug}>
            <FamilyCardV2 family={f} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── Gift card line ───────────────────────────────────── */

export function GiftLine({ title = 'Give someone *time off*', children }: { title?: string; children: ReactNode }) {
  return (
    <section className={cx('container', t.section)} aria-labelledby="gift">
      <div className={t.giftLine}>
        <div className={t.giftCopy}>
          <h2 id="gift">
            <Accent text={title} />
          </h2>
          <p>{children}</p>
        </div>
        <div className={t.giftActions}>
          <Pill href={site.giftUrl} variant="solid" rel="noopener" data-gift-button="service-line">
            Buy a gift card
          </Pill>
          <TextLink href="/gift-cards/">How gift cards work</TextLink>
        </div>
      </div>
    </section>
  );
}

/* ── Page facts shared with the route ─────────────────── */

const massageStatus: Record<string, string> = {
  lynnfield: 'Massage resumes here in January 2027. Booking is not open yet.',
  newburyport: 'Massage is not offered in Newburyport.',
};

/** Title, description and breadcrumb for a family hub (audit-4, section 7d). */
export const familyMeta = (family: ServiceFamily) => {
  const content = getFamilyContent(family.slug);
  const where = familyLocations(family.slug);
  const { low } = familyFacts(family.slug);
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: family.name, href: `/services/${family.slug}/` },
  ];
  if (family.slug === 'massage') {
    return {
      title: 'Massage in Lynnfield, MA: returns January 2027',
      description: 'Massage resumes at Meraki Spa Lynnfield in January 2027 and is not offered in Newburyport. See what you can book today, and how gift cards work.',
      crumbs,
      faq: content.faqs,
    };
  }
  return {
    // "[Family] in [Town], MA | Meraki Spa" in about 60 characters; see localTitle. Lashes and facials use the
    // titles the owner approved on Dec 15, 2026.
    ...(content.searchTitle ? fixedTitle(content.searchTitle) : localTitle(family.name, where)),
    // About 150 characters: what it is and where, then a reason to book.
    description:
      content.metaDescription ??
      fitDescription(
        [`${family.name}${low !== null ? ` from ${formatPrice(low)}` : ''} at Meraki Spa in ${townList(where)}, MA.`, 'Book online in minutes.'],
        [family.summary, 'Prices and times up front.'],
      ),
    crumbs,
    faq: content.faqs,
  };
};

const journalLink = (content: FamilyContent) =>
  content.journalCategory
    ? { allHref: `/journal/topic/${topicSlug(content.journalCategory)}/`, allLabel: `All ${content.journalCategory.toLowerCase()} guides` }
    : {};

/** Menu groups from the family's copy, with anything the copy forgot listed last so no service is dropped. */
const menuGroups = (family: ServiceFamily, content: FamilyContent): MenuGroup[] => {
  const all = servicesInFamily(family.slug);
  if (!content.menu.groups) return [{ services: all }];
  const groups = content.menu.groups.map((g) => ({ label: g.label, services: g.services.map((slug) => getService(slug)).filter((s): s is Service => s !== undefined) }));
  const listed = new Set(groups.flatMap((g) => g.services.map((s) => s.slug)));
  const rest = all.filter((s) => !listed.has(s.slug));
  return rest.length ? [...groups, { label: 'More', services: rest }] : groups;
};

export interface FamilyPageV2Props {
  family: ServiceFamily;
  /** Journal articles already filtered to this family's topic. Fewer than three is fine. */
  articles?: ArticleSummary[];
  /** Storybook: show the first-time offer band although OFFER_ENABLED is off. */
  offerPreview?: boolean;
}

/* ── Massage: an honest status page ───────────────────── */

function MassagePage({ family, content }: { family: ServiceFamily; content: FamilyContent }) {
  return (
    <ShellV2 currentPath="/services/" closing={null}>
      <HeroV2
        above={
          <Crumbs
            items={[
              { label: 'Services', href: '/services/' },
              { label: family.name, href: `/services/${family.slug}/` },
            ]}
          />
        }
        title={content.h1}
        lead={<span className={t.heroIntro}>{content.intro}</span>}
        left={content.hero[0]}
        right={content.hero[1]}
        actions={
          <>
            <Pill href="#other" variant="solid">
              See other services
            </Pill>
            <Pill href={site.giftUrl} variant="outline" rel="noopener" data-gift-button="service-hero">
              Buy a gift card
            </Pill>
          </>
        }
        below={
          <ul className={t.status}>
            {content.bullets.map((line) => {
              const [label, ...rest] = line.split(': ');
              return (
                <li key={line}>
                  <strong>{label}</strong> {rest.join(': ')}
                </li>
              );
            })}
          </ul>
        }
      />

      <section className={cx('container', t.section)} aria-labelledby="locations">
        <SectionIntro id="locations" title="Where massage *stands today*" lead="Neither salon is taking massage bookings right now. Here is the plan for each." />
        <LocationChoice offered={[]} service={family.slug} unavailable={(l) => massageStatus[l.slug]} />
      </section>

      {content.why && (
        <Split id="meantime" image={family.image} title={content.why.title}>
          {content.why.paragraphs.map((p) => (
            <p key={p} className={t.prose}>
              <Rich text={p} />
            </p>
          ))}
          <TextLink href="/services/nails-and-pedicures/">See the nail menu</TextLink>
        </Split>
      )}

      <FaqSection title="Have questions about *massage?*" lead="The short answers, as things stand today." items={content.faqs} />

      <OtherFamilies current={family.slug} pairs={content.pairs} title="Services you can *book today*" lead="Massage is on its way back. Everything below is open for booking now." />

      <GiftLine>A Meraki gift card can be used for any service on our menu, at either salon.</GiftLine>
    </ShellV2>
  );
}

/* ── Family hub ───────────────────────────────────────── */

/** Painted scenes of a few services in the family, each linking to its page. Empty in the photo look. */
export const familyScenes = (slug: string): SceneLink[] =>
  (familySceneServices[slug] ?? []).flatMap((s) => {
    const service = getService(s);
    const image = serviceScene(s);
    return service && image ? [{ image, title: serviceTitle(service), meta: priceSummary(service), href: `/services/${service.slug}/` }] : [];
  });

/** Families with a real-photo slot (src/data/realPhotos.ts). Nails has its own on the hub page. */
const realPhotoSlot: Partial<Record<string, PhotoSlotId>> = { lashes: 'lashes-work', brows: 'brows-work', hydrafacials: 'hydrafacial-machine' };

export function FamilyPageV2({ family, articles = [], offerPreview }: FamilyPageV2Props) {
  const content = getFamilyContent(family.slug);
  if (family.slug === 'massage') return <MassagePage family={family} content={content} />;

  const where = familyLocations(family.slug);
  const only = where.length === 1 ? where[0] : undefined;
  const lynnfield = locationsV2[0];
  const reviews = content.reviewKeywords.length ? reviewsMentioning(content.reviewKeywords) : mixedReviews(8);
  const steps = familySteps(family.slug);

  return (
    <ShellV2 currentPath="/services/" location={only?.slug}>
      <HeroV2
        above={
          <Crumbs
            items={[
              { label: 'Services', href: '/services/' },
              { label: family.name, href: `/services/${family.slug}/` },
            ]}
          />
        }
        title={content.h1}
        lead={<span className={t.heroIntro}>{content.intro}</span>}
        left={content.hero[0]}
        right={content.hero[1]}
        actions={
          <>
            <BookButton service={family.slug} location={only?.slug} />
            <Pill href="#menu" variant="outline">
              See the menu
            </Pill>
          </>
        }
        below={
          <div className={t.heroBelow}>
            <CheckList items={content.bullets.map((b) => <Rich key={b} text={b} />)} />
            <RatingLine location={only} textOnly />
          </div>
        }
      />

      <section className={cx('container', t.section)} aria-labelledby="locations">
        <SectionIntro
          id="locations"
          title="Choose your *location*"
          lead={only ? `${family.name} are offered at our ${only.name} salon.` : 'Book at the salon that suits you. Each has its own team and phone number.'}
        />
        <LocationChoice
          offered={where}
          service={family.slug}
          unavailable={(l) => `${family.name} are not offered in ${l.name}. Please book them at our ${townList(where)} salon.`}
        />
      </section>

      {content.why && (
        <Split id="why" image={family.image} title={content.why.title}>
          {content.why.paragraphs.map((p) => (
            <p key={p} className={t.prose}>
              <Rich text={p} />
            </p>
          ))}
        </Split>
      )}

      {content.compare && (
        <section className={cx('container', t.section, t.anchor)} id="compare" aria-labelledby="compare-title">
          <SectionIntro id="compare-title" title={content.compare.title} lead={content.compare.lead} />
          <ComparisonTable caption={content.compare.title.replace(/\*/g, '')} captionHidden columns={content.compare.columns} rows={content.compare.rows} />
          {content.compare.after && (
            <p className={cx(t.menuNote, t.menuNoteCenter)}>
              <Rich text={content.compare.after} />
            </p>
          )}
        </section>
      )}

      <section className={cx('container', t.section, t.anchor)} id="menu" aria-labelledby="menu-title">
        <SectionIntro id="menu-title" title={content.menu.title} lead={content.menu.lead} />
        <MenuV2 groups={menuGroups(family, content)} collapseOver={content.menu.collapseOver} />
        <p className={t.menuNote}>
          Prices are base prices from our menu of October 28, 2026, and gratuity is not included. Where a time or price shows Ask, we confirm it when you book.{' '}
          <a href={url('/before-you-book/')}>What the base price covers</a>
        </p>
      </section>

      {/* First-time offer on a higher-margin service: off until Meraki sets it (src/v2/data/offer.ts). */}
      <OfferBand family={family} preview={offerPreview} />

      <SceneStrip
        id="scenes"
        title="A look at the *treatments*"
        lead="Services on this page. Choose one for its price, time and details."
        scenes={familyScenes(family.slug)}
      />

      {/* Real photos of Meraki’s work (src/data/realPhotos.ts): the brief on staging until they arrive, nothing in production. */}
      {realPhotoSlot[family.slug] && <RealPhotoBand slot={photoSlots[realPhotoSlot[family.slug]!]} title={family.slug === 'hydrafacials' ? 'In the *treatment room*' : 'Recent *work*'} lead={family.slug === 'hydrafacials' ? 'Our HydraFacial machine at Meraki Lynnfield.' : `${family.name} by our team.`} />}

      {content.expect && (
        <DarkBand id="expect" title={content.expect.title} lead={content.expect.lead}>
          {steps ? <IllustratedSteps steps={steps} ordered={content.expect.ordered} onDark /> : <ExpandPills items={content.expect.items} ordered={content.expect.ordered} />}
        </DarkBand>
      )}

      {content.touch && (
        <Split id="touch" image={family.slug === 'nails-and-pedicures' ? lynnfield.photos[1] : lynnfield.photos[2]} title="The Meraki *touch*" flip ratio="4 / 3">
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

      {content.prep && content.aftercare && (
        <section className={cx('container', t.section)} aria-labelledby="care">
          <SectionIntro id="care" title="Before you come, *and after*" lead="A little preparation helps your appointment go smoothly, and simple aftercare helps the result last." />
          <div className={t.care}>
            <article className={t.careCard}>
              <h3>Before your appointment</h3>
              <CheckList items={content.prep} />
            </article>
            <article className={t.careCard}>
              <h3>Aftercare</h3>
              <CheckList items={content.aftercare} />
            </article>
          </div>
          <p className={t.careLink}>
            <TextLink href="/before-you-book/">Read the before-you-book guide</TextLink>
          </p>
        </section>
      )}

      <FaqSection title={`Have questions about *${content.noun}?*`} lead="Short, direct answers to what guests ask us most. For anything else, call either salon." items={content.faqs}>
        <p className={t.faqMore}>
          <TextLink href="/policies/">Spa policies</TextLink>
          <TextLink href="/faqs/">All FAQs</TextLink>
        </p>
      </FaqSection>

      {content.expect && <ReviewCarousel reviews={reviews} />}

      <OtherFamilies current={family.slug} pairs={content.pairs} />

      <GiftLine title="Know someone who would *love this?*">
        A Meraki gift card can be used for any service on our menu{only ? `, including ${content.noun} in ${only.name}` : ', at either salon'}. Buy one online and send it in minutes.
      </GiftLine>

      <JournalRow articles={articles} title="From the *journal*" {...journalLink(content)} />
    </ShellV2>
  );
}
