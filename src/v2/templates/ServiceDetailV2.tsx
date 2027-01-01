/**
 * Service page (/services/{service}/): a lighter page in the same shell as the
 * family hub. It answers "what is it, what does it cost, where can I book it",
 * then links up to the hub and across to sibling services.
 */
import { serviceScene } from '../../data/serviceScenes';
import { getFamily, type Service } from '../../data/services';
import type { ArticleSummary } from '../../journal/types';
import { url } from '../../lib/asset';
import { useLaunchView } from '../../lib/launchView';
import { OptionsTable, priceSummary, ServiceCardV2, serviceBookTarget, timeSummary } from '../components/MenuV2';
import { FaqSection, IllustratedSteps, JournalRow, NumberedSteps, ReviewCarousel } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, ClientTodo, Crumbs, Label, MaskedImage, Pill, SectionIntro, TextLink } from '../components/ui';
import { SERVICE_COPY_FIRST, SERVICE_PAGES_WITHOUT_COPY, servicePageCopy, servicePageCopyChecks, servicePageCopyDraft, servicePageCopyLinks } from '../../data/servicePageCopy.mjs';
import { fitDescription, getFamilyContent, localTitle, relatedServices, searchName, serviceFaqs, serviceHeading, serviceLocations, serviceSearchTitle, serviceTitle, townList } from '../data/familyContent';
import { mixedReviews, reviewsMentioning } from '../data/reviews';
import { serviceMenuIntro, serviceSteps, stepsLead } from '../data/serviceSteps';
import { familySteps, STEPS_HIDDEN_ON } from '../data/steps';
import { hubSectionFor } from '../data/hubs';
import { GiftLine, LocationChoice, OtherFamilies } from './FamilyPageV2';
import t from './services.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/** Title, description, breadcrumb and FAQ for a service page (audit-4, section 7d). */
export const serviceMeta = (service: Service) => {
  const family = getFamily(service.family)!;
  const name = serviceTitle(service);
  const where = serviceLocations(service);
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: family.name, href: `/services/${family.slug}/` },
    { label: name, href: `/services/${service.slug}/` },
  ];
  const faq = serviceFaqs(service);
  if (!where.length) {
    return {
      title: `${name} in Lynnfield, MA`,
      description: `${service.description ?? name} It is not offered in Newburyport, and booking is not open yet. See what you can book at Meraki Spa today.`,
      crumbs,
      faq,
    };
  }
  const price = service.fromPrice !== null ? `${priceSummary(service).toLowerCase()}` : 'price on request';
  const minutes = service.minutes ? `, ${timeSummary(service)}` : '';
  // About 150 characters: the facts that make it unique first, then a reason to book.
  const description = fitDescription(
    [`${name} at Meraki Spa in ${townList(where)}, MA: ${price}${minutes}.`, 'Book online in minutes.'],
    [service.description ?? '', 'Sterilized tools, prices up front.'],
  );
  // When only some options have a time, timeSummary names one option's time. It stays only when that
  // option is the one at the "from" price; otherwise it is cut out, so nothing else in the line moves (Dec 16, 2026).
  const timed = service.options.filter((o) => o.minutes);
  const timeFitsPrice = timed.length === service.options.length || timed[0]?.price === service.fromPrice;
  return {
    // "[Service] in [Town], MA | Meraki Spa" in about 60 characters; see localTitle. The pedicure and manicure
    // pages use the titles the owner approved on Dec 15, 2026.
    ...(serviceSearchTitle(service) ?? localTitle(searchName(service), where)),
    description: minutes && !timeFitsPrice ? description.replace(`${price}${minutes}.`, `${price}.`) : description,
    crumbs,
    faq,
  };
};

export interface ServiceDetailV2Props {
  service: Service;
  /** Journal articles already filtered to this service's topic. */
  articles?: ArticleSummary[];
  /** Storybook: paragraphs in place of servicePageCopy, to preview the layout once copy arrives. */
  copyOverride?: string[];
}

/** A service page's opening picture: the treatment scene, or the still life when there is no scene. */
export const serviceHero = (service: Service) => serviceScene(service.slug) ?? service.image;

/** How wide that picture is drawn (see `.detail` in services.module.css). The page preloads it with the same value. */
export const SERVICE_HERO_SIZES = '(max-width: 56rem) 92vw, min(39rem, 45vw)';

export function ServiceDetailV2({ service, articles = [], copyOverride }: ServiceDetailV2Props) {
  const live = useLaunchView();
  const family = getFamily(service.family)!;
  const content = getFamilyContent(service.family);
  const name = serviceTitle(service);
  const where = serviceLocations(service);
  // Massage: nothing to book, so no price, no options and no booking band.
  const paused = where.length === 0;
  const target = serviceBookTarget(service);
  const many = service.options.length > 1;
  const related = relatedServices(service);
  const reviews = content.reviewKeywords.length ? reviewsMentioning(content.reviewKeywords, 6) : mixedReviews(6);
  const hub = `/services/${family.slug}/`;
  // Services listed on a hub link to their own section there; the rest to the family menu.
  const inHub = hubSectionFor(service.slug);
  const menuHref = inHub?.href ?? hub;
  const menuLabel = inHub ? `${inHub.section.title} on the ${inHub.hub.name.toLowerCase()} page` : `${family.name} menu`;
  // The treatment itself, with a team member and the person receiving it; the still life when there is no scene.
  const hero = serviceHero(service);
  // The page’s own steps where it has them; otherwise the family’s, only where they describe this service (STEPS_HIDDEN_ON).
  // The link under the family’s steps goes to the family page’s own steps. A hub (nails) has no steps to link to, so its
  // services go without it (Dec 26, 2026).
  const own = paused ? undefined : serviceSteps[service.slug];
  const menuIntro = paused ? undefined : serviceMenuIntro[service.slug];
  const steps = paused || own || STEPS_HIDDEN_ON.has(service.slug) ? undefined : familySteps(family.slug);
  // A draft waiting for Meraki's approval shows on staging and in Storybook only, never on the live site.
  const draft = !copyOverride && !servicePageCopy[service.slug] && !live ? servicePageCopyDraft[service.slug] : undefined;
  const copy = copyOverride ?? servicePageCopy[service.slug] ?? draft ?? [];

  return (
    <ShellV2 currentPath="/services/" location={target?.location} closing={paused ? null : undefined}>
      <div className={cx('container', t.detailTop)}>
        <Crumbs
          items={[
            { label: 'Services', href: '/services/' },
            { label: family.name, href: hub },
            { label: name, href: `/services/${service.slug}/` },
          ]}
        />
        <div className={t.detail}>
          <MaskedImage image={hero} shape="xl" ratio="4 / 3" priority sizes={SERVICE_HERO_SIZES} />
          <div className={t.detailCopy}>
            <Label>{family.name}</Label>
            <h1 className={t.detailTitle}>{serviceHeading(service)}</h1>
            {service.description && <p className={t.detailLead}>{service.description}</p>}
            <dl className={t.detailFacts}>
              {paused ? (
                <div>
                  <dt>Status</dt>
                  <dd>Not bookable yet</dd>
                </div>
              ) : (
                <>
                  <div>
                    <dt>Price</dt>
                    <dd>{priceSummary(service)}</dd>
                  </div>
                  <div>
                    <dt>Time</dt>
                    <dd>{timeSummary(service)}</dd>
                  </div>
                  <div>
                    <dt>Where</dt>
                    <dd>
                      {where.map((l, i) => (
                        <span key={l.slug}>
                          {i > 0 && ' and '}
                          <a href={url(`/locations/${l.slug}/`)}>{l.name}</a>
                        </span>
                      ))}
                      {where.length === 1 && ' only'}
                    </dd>
                  </div>
                </>
              )}
            </dl>
            {/* With a Book now here, the phone bar waits until it has scrolled away (HERO_ACTIONS in mobileBar.ts). */}
            <div className={t.detailActions} data-hero-actions={target ? '' : undefined}>
              {target && <BookButton {...target} button="service-page" />}
              <Pill href={paused ? hub : menuHref} variant="outline">
                {paused ? 'About massage' : menuLabel}
              </Pill>
            </div>
            {!paused && !many && <p className={t.menuNote}>A base price from our menu of October 28, 2026. Gratuity is not included.</p>}
          </div>
        </div>
      </div>

      {/*
        The page’s own words about the treatment (src/data/servicePageCopy.mjs),
        once Meraki supplies them. Until then staging flags the pages that need
        them first; nothing is written here on Meraki’s behalf.
      */}
      {copy.length > 0 ? (
        <section className={cx('container', t.section)} aria-labelledby="about-treatment">
          <SectionIntro id="about-treatment" title={`About *${name}*`} />
          <div className={t.aboutTreatment}>
            {copy.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          {servicePageCopyLinks[service.slug] && (
            <p className={cx(t.menuNote, t.menuNoteCenter)}>
              <TextLink href={servicePageCopyLinks[service.slug].href}>{servicePageCopyLinks[service.slug].label}</TextLink>
            </p>
          )}
          {draft && (
            <ClientTodo>
              this is draft copy waiting for the owner&rsquo;s approval, so it is not on the live site yet.
              {servicePageCopyChecks[service.slug]?.length ? ` Please check: ${servicePageCopyChecks[service.slug].join('; ')}.` : ''}
            </ClientTodo>
          )}
        </section>
      ) : (
        SERVICE_COPY_FIRST.includes(service.slug) && (
          <div className="container">
            <ClientTodo>
              This page needs a few sentences of its own about {name}: what happens, who it suits, how it differs from the options beside it. Without them it reads almost the same as the other {family.name.toLowerCase()} pages.
              {SERVICE_PAGES_WITHOUT_COPY === 'hold' ? ' Held back from Google until then.' : ''}
            </ClientTodo>
          </div>
        )
      )}

      {menuIntro && (
        <section className={cx('container', t.section)} aria-labelledby="menu-intro">
          <SectionIntro id="menu-intro" title={menuIntro.title} />
          <div className={t.aboutTreatment}>
            <p>{menuIntro.text}</p>
          </div>
        </section>
      )}

      {/* A one-option service has already said its price and time above. */}
      {many && (
        <section className={cx('container', t.section)} aria-labelledby="options">
          <SectionIntro id="options" title="Options and *prices*" lead={`${name} has ${service.options.length} options. Choose the one you want when you book.`} />
          <div className={t.optionsCard}>
            <OptionsTable service={service} />
          </div>
          <p className={cx(t.menuNote, t.menuNoteCenter)}>
            Prices are base prices from our menu of October 28, 2026, and gratuity is not included. Where a time or price shows Ask, we confirm it when you book.{' '}
            <a href={url('/before-you-book/')}>Before you book</a> explains what a base price covers.
          </p>
        </section>
      )}

      {own && (
        <section className={cx('container', t.section)} aria-labelledby="steps">
          <SectionIntro id="steps" title={own.title} lead={own.lead} />
          <NumberedSteps steps={own.items} />
        </section>
      )}

      {steps && content.expect && (
        <section className={cx('container', t.section)} aria-labelledby="steps">
          <SectionIntro id="steps" title={content.expect.title} lead={stepsLead[service.slug] ?? content.expect.lead} />
          <IllustratedSteps steps={steps} ordered={content.expect.ordered} compact />
          {!inHub && (
            <p className={cx(t.menuNote, t.menuNoteCenter)}>
              <TextLink href={`${hub}#expect`}>Read each step on the {family.name.toLowerCase()} page</TextLink>
            </p>
          )}
        </section>
      )}

      <section className={cx('container', t.section)} aria-labelledby="locations">
        <SectionIntro
          id="locations"
          title={paused ? 'Where massage *stands today*' : 'Where to *book*'}
          lead={
            paused
              ? 'Neither salon is taking massage bookings right now.'
              : where.length === 1
                ? `${name} is offered at our ${where[0].name} salon.`
                : `${name} is on the menu at both salons.`
          }
        />
        <LocationChoice
          offered={where}
          service={service.slug}
          unavailable={(l) =>
            paused
              ? l.slug === 'lynnfield'
                ? 'Massage resumes here in January 2027. Booking is not open yet.'
                : 'Massage is not offered in Newburyport.'
              : `Not offered in ${l.name}. Please book at our ${townList(where)} salon.`
          }
        />
      </section>

      <FaqSection title="Good to *know*" items={serviceFaqs(service)}>
        <p className={t.faqMore}>
          <TextLink href="/before-you-book/">Before you book</TextLink>
          <TextLink href="/policies/">Spa policies</TextLink>
        </p>
      </FaqSection>

      {paused ? (
        <OtherFamilies current={family.slug} pairs={content.pairs} title="Services you can *book today*" />
      ) : (
        <section className={cx('container', t.section)} aria-labelledby="related">
          <SectionIntro
            id="related"
            title="You might also *like*"
            align="left"
            action={
              <Pill href={hub} variant="solid">
                {family.name} menu
              </Pill>
            }
          />
          <ul className={t.related}>
            {related.map((s) => (
              <li key={s.slug}>
                <ServiceCardV2 service={s} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {!paused && <ReviewCarousel reviews={reviews} />}

      {paused && <GiftLine>A Meraki gift card can be used for any service on our menu, at either salon.</GiftLine>}

      <JournalRow articles={articles} title="From the *journal*" />
    </ShellV2>
  );
}
