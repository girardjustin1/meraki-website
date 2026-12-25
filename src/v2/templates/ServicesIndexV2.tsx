/**
 * Services index (/services/): one page for the seven families, per the Tend
 * audit (reference/tend-audit/audit-2-services.md, section 9a). The 43 priced
 * services live on the family hubs; the finder below the cards is for guests
 * who already know the name of what they want.
 */
import type { ReactNode } from 'react';
import { indexSceneServices, serviceScene } from '../../data/serviceScenes';
import { getService, isPublishedFamily, type ServiceFamily } from '../../data/services';
import { site } from '../../data/site';
import type { ArticleSummary } from '../../journal/types';
import { url } from '../../lib/asset';
import { formatPrice } from '../../lib/format';
import { DarkBand, FamilyCardV2, HeroV2, JournalRow, SceneStrip } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, CheckList, Label, MaskedImage, Pill, SectionIntro, TextLink } from '../components/ui';
import { familyFacts, familyLocations, serviceCount, serviceTitle, townList } from '../data/familyContent';
import { giftArt, portraits } from '../data/images';
import { extraFamilies, locationsV2, mainFamilies } from '../data/site';
import t from './services.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/** Quiet labels over the family cards. Every main family belongs to one. */
const groups: { label: string; slugs: string[] }[] = [
  { label: 'Nails', slugs: ['nails-and-pedicures'] },
  { label: 'Lashes & brows', slugs: ['lashes', 'brows'] },
  { label: 'Face', slugs: ['facials', 'hydrafacials'] },
  { label: 'Body', slugs: ['waxing', 'massage'] },
];

/** Unpublished families (packages, massage: see services.ts) are left out everywhere on the index. */
const inGroup = (slugs: string[]) => mainFamilies.filter((f) => slugs.includes(f.slug) && isPublishedFamily(f.slug));
const extras = () => extraFamilies.filter((f) => isPublishedFamily(f.slug));

/** "Facials and HydraFacials are offered at our Lynnfield salon." Built from the menu, so it follows what is published. */
const singleSalonNote = () => {
  const only = mainFamilies.filter((f) => isPublishedFamily(f.slug) && familyLocations(f.slug).length === 1);
  if (!only.length) return null;
  const names = only.map((f) => f.name);
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0];
  return `${list} ${names.length > 1 ? 'are' : 'is'} offered at our ${townList(familyLocations(only[0].slug))} salon.`;
};

function FamilyGroup({ label, families }: { label: string; families: ServiceFamily[] }) {
  return (
    <div className={t.group} role="group" aria-label={label} style={{ ['--span' as string]: families.length }}>
      <Label>{label}</Label>
      <ul className={t.groupCards}>
        {families.map((f) => (
          <li key={f.slug}>
            <FamilyCardV2 family={f} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Add-ons: a lighter, horizontal card, since they are booked with something else. */
function ExtraCard({ family }: { family: ServiceFamily }) {
  const { low } = familyFacts(family.slug);
  const href = `/services/${family.slug}/`;
  return (
    <article className={t.extraCard}>
      <MaskedImage image={family.image} shape="card" ratio="1 / 1" className={t.extraMedia} />
      <div className={t.extraCopy}>
        <h3>
          <a href={url(href)}>{family.name}</a>
        </h3>
        <p>{family.summary}</p>
        {low !== null && <p className={t.extraMeta}>From {formatPrice(low)}</p>}
        <TextLink href={href}>View {family.name.toLowerCase()}</TextLink>
      </div>
    </article>
  );
}

/** The services index hero's pictures. The page preloads the right one (`heroPreload`). */
export const servicesHero = { left: portraits.nails, right: portraits.lashes, strip: [portraits.brows, portraits.glow] };

export interface ServicesIndexV2Props {
  /**
   * The ServiceFinder island. Astro passes it in with client:visible so only
   * the finder ships JavaScript; without it the full list still renders.
   */
  finder?: ReactNode;
  articles?: ArticleSummary[];
}

export function ServicesIndexV2({ finder, articles = [] }: ServicesIndexV2Props) {
  return (
    <ShellV2 currentPath="/services/">
      <HeroV2
        title="Spa and nail services at *Meraki*"
        lead={
          <span className={t.heroIntro}>
            Nails, lashes, brows, facials, HydraFacials and waxing across our two North Shore salons, each listed with a base price and time. Choose a family below, or search the full menu if you
            already know what you want.
          </span>
        }
        {...servicesHero}
        actions={
          <>
            <BookButton />
            <Pill href="/locations/" variant="outline">
              Both locations
            </Pill>
          </>
        }
        below={
          <ul className={t.phones}>
            {locationsV2.map((l) => (
              <li key={l.slug}>
                {l.name} <a href={l.tel}>{l.phone}</a>{' '}
              </li>
            ))}
          </ul>
        }
      />

      <section className={cx('container', t.section)} aria-labelledby="families">
        <SectionIntro id="families" title="Choose where to *start*" lead="Each family has its own page with the full menu, prices, what to expect and answers to common questions." />
        <div className={t.groups}>
          {groups.slice(0, 2).map((g) => (
            <FamilyGroup key={g.label} label={g.label} families={inGroup(g.slugs)} />
          ))}
          <div className={cx(t.group, t.helper)}>
            <Label>New here?</Label>
            <div className={t.helperCard}>
              <h3>Not sure where to start?</h3>
              <p>Search all {serviceCount} services by name, or read what to expect before your first visit.</p>
              <TextLink href="#finder">Search the menu</TextLink>
              <TextLink href="/before-you-book/">Before you book</TextLink>
            </div>
          </div>
          {groups.slice(2).map((g) => (
            <FamilyGroup key={g.label} label={g.label} families={inGroup(g.slugs)} />
          ))}
        </div>
        {singleSalonNote() && <p className={t.availability}>{singleSalonNote()}</p>}
      </section>

      <SceneStrip
        id="scenes"
        title="What a visit *looks like*"
        lead="Four services on the menu. Choose one for its price, time and details."
        scenes={indexSceneServices.flatMap((slug) => {
          const service = getService(slug);
          const image = serviceScene(slug);
          return service && image ? [{ image, title: service.familyName, meta: serviceTitle(service), href: `/services/${service.family}/` }] : [];
        })}
      />

      <section className={cx('container', t.section)} aria-labelledby="extras">
        <SectionIntro id="extras" title="Add a little *extra*" lead="Small extras to add to a service: masks and boosters for skin, and finishes and upgrades for nails." />
        <div className={t.extras}>
          {extras().map((f) => (
            <ExtraCard key={f.slug} family={f} />
          ))}
        </div>
      </section>

      <section className={cx('container', t.section, t.anchor)} id="finder" aria-labelledby="finder-title">
        <SectionIntro id="finder-title" title="Search the full *menu*" lead={`All ${serviceCount} services in one list, grouped by family, with base prices and times.`} />
        <div className={t.finder}>{finder}</div>
      </section>

      <DarkBand id="gift" title="Give the gift of *time off*" lead="A Meraki gift card works for any service at either salon, and you can send one online in minutes.">
        <div className={t.giftBand}>
          <div className={t.giftBandCopy}>
            <CheckList onDark items={['Good for any service on the menu', 'Use it in Lynnfield or Newburyport', 'Buy online and send it by email']} />
            <div className={t.giftActions}>
              <Pill href={site.giftUrl} variant="light" rel="noopener" data-gift-button="services-band">
                Buy a gift card
              </Pill>
              <TextLink href="/gift-cards/" onDark>
                How gift cards work
              </TextLink>
            </div>
          </div>
          <MaskedImage image={giftArt.cards} shape="card" ratio="3 / 2" className={t.giftBandImage} />
        </div>
      </DarkBand>

      <JournalRow articles={articles} title="From the *journal*" />
    </ShellV2>
  );
}
