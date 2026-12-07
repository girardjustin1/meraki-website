/**
 * Campaign landing page: one promise, one action. Built from the same
 * sections as the site (hero, reviews, locations, FAQ, closing band) with two
 * of its own: three benefit points and a short price list.
 *
 * Storybook only for now. To publish one, add a route in src/pages/ that
 * renders this template inside BaseLayout, following src/pages/index.astro.
 * Links inside the page are never UTM-tagged: tags belong on the way in.
 */
import type { ReactNode } from 'react';
import { FaqSection, HeroV2, LocationMap, LocationRow, LocationsSection, ReviewCarousel } from '../../v2/components/sections';
import { ShellV2 } from '../../v2/components/ShellV2';
import { BookButton, CheckChip, Label, Pill, SectionIntro, TextLink } from '../../v2/components/ui';
import { portraits } from '../../v2/data/images';
import type { BenefitIcon, Campaign, LandingContent } from '../data/campaigns';
import { salon } from '../data/picks';
import s from './landing.module.css';

const paths: Record<BenefitIcon, string> = {
  price: 'M12 3v18M16 7.5c-.8-1-2.2-1.5-4-1.5-2.2 0-4 1.1-4 3s1.8 2.6 4 3 4 1.1 4 3-1.8 3-4 3c-1.8 0-3.2-.5-4-1.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2',
  shield: 'M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4',
  pin: 'M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Zm0-8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  gift: 'M4.5 11h15v9.5h-15zM3 7.5h18V11H3zM12 7.5v13M12 7.5C10 3.5 6 4 6.5 6s3 1.5 5.5 1.5Zm0 0C14 3.5 18 4 17.5 6s-3 1.5-5.5 1.5Z',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  calendar: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
  heart: 'M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20Z',
};

const Icon = ({ name }: { name: BenefitIcon }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
);

/** The page's one action: a booking deep link, or an outside link such as the gift card shop. */
function Primary({ action }: { action: LandingContent['primary'] }) {
  return action.kind === 'book' ? (
    <BookButton {...action.target} />
  ) : (
    <Pill href={action.href} variant="solid" rel="noopener">
      {action.label}
    </Pill>
  );
}

function Benefits({ page }: { page: LandingContent }) {
  // Pictures only when every benefit has one, so a row never mixes pictures and icons.
  const pictured = page.benefits.every((b) => b.image);
  return (
    <section className={`container ${s.section}`} aria-labelledby="benefits">
      <SectionIntro id="benefits" title={page.benefitsTitle} />
      <ul className={s.benefits}>
        {page.benefits.map((b) => (
          <li key={b.title} className={pictured ? `${s.benefit} ${s.pictured}` : s.benefit}>
            {pictured && b.image ? (
              <img className={s.picture} src={b.image.src} alt={b.image.alt} width={b.image.width} height={b.image.height} loading="lazy" />
            ) : (
              <span className={s.icon}>
                <Icon name={b.icon} />
              </span>
            )}
            <h3>{b.title}</h3>
            <p>{b.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A short excerpt of the real menu. Names, times and prices come from src/data/services.ts. */
function MenuExcerpt({ page, action }: { page: LandingContent; action: ReactNode }) {
  return (
    <section className={`container ${s.section}`} id="menu" aria-labelledby="menu-title">
      <SectionIntro id="menu-title" title={page.menuTitle} lead={page.menuLead} />
      <ul className={s.menu}>
        {page.menu.map((row) => (
          <li key={row.name} className={s.menuRow}>
            <div className={s.menuName}>
              <h3>{row.name}</h3>
              {row.detail && <p>{row.detail}</p>}
            </div>
            <p className={s.menuMeta}>
              {row.time && <span className={s.menuTime}>{row.time}</span>}
              <strong>{row.price}</strong>
            </p>
          </li>
        ))}
      </ul>
      <div className={s.menuFoot}>
        <p className={s.menuNote}>{page.menuNote}</p>
        <div className={s.menuActions}>
          {action}
          <TextLink href={page.menuLink.href}>{page.menuLink.label}</TextLink>
        </div>
      </div>
    </section>
  );
}

export function CampaignLandingPage({ campaign }: { campaign: Campaign }) {
  const page = campaign.landing;
  const place = page.location ? salon(page.location) : undefined;
  const primary = <Primary action={page.primary} />;
  return (
    <ShellV2 currentPath={`/lp/${campaign.slug}/`} location={page.location} closing={page.closing} closingAction={primary}>
      <HeroV2
        above={<Label>{page.label}</Label>}
        title={page.title}
        lead={page.lead}
        left={page.heroLeft}
        right={page.heroRight}
        strip={[portraits.lashProfile, portraits.silver].filter((img) => img !== page.heroLeft && img !== page.heroRight)}
        actions={
          <>
            {primary}
            {page.secondary && (
              <Pill href={page.secondary.href} variant="outline">
                {page.secondary.label}
              </Pill>
            )}
          </>
        }
        below={
          <ul className={s.points}>
            {page.points.map((point) => (
              <li key={point}>
                <CheckChip>{point}</CheckChip>
              </li>
            ))}
          </ul>
        }
      />

      <Benefits page={page} />
      <MenuExcerpt page={page} action={primary} />
      <ReviewCarousel reviews={page.reviews} title={page.reviewsTitle} location={place} />

      {place ? (
        <section className={`container ${s.section}`} aria-labelledby="locations">
          <SectionIntro id="locations" title={page.locationsTitle} lead={page.locationsLead} />
          <div className={s.oneLocation}>
            <LocationRow location={place} />
            <LocationMap locations={[place]} label={`Map of Meraki Spa ${place.name}`} className={s.map} />
          </div>
        </section>
      ) : (
        <LocationsSection title={page.locationsTitle} lead={page.locationsLead} />
      )}

      <FaqSection title={page.faqTitle} items={page.faqs} />
    </ShellV2>
  );
}
