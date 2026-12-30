import { useEffect, type ReactNode } from 'react';
import '../../../v2/v2.css';
import { Logo } from '../../../components/Logo/Logo';
import type { SiteImage } from '../../../data/images';
import { familyCardImage } from '../../../data/lookImages';
import { serviceScene } from '../../../data/serviceScenes';
import { getService } from '../../../data/services';
import { site } from '../../../data/site';
import { Accent } from '../../../lib/Accent';
import { url } from '../../../lib/asset';
import { formatPrice } from '../../../lib/format';
import { responsive } from '../../../lib/responsive';
import { HandoffDialog } from '../../../v2/components/HandoffDialog';
import { BookButton, Chevron, PhoneIcon, PinIcon } from '../../../v2/components/ui';
import { familyFromPrice } from '../../../v2/data/fromPrice';
import { TILE_FROM_SERVICE } from '../../../v2/data/homeSettings';
import { giftArt } from '../../../v2/data/images';
import { giftRow, linkCards, linkHeadlines, linkReviews, linkSalons, menuRow, oneOffDays, type LinkRow } from '../../../v2/data/linksPage';
import { searchOffer, searchText } from '../../../v2/data/linksSearch';
import { offersFamily } from '../../../v2/data/site';
import { enhance } from '../../../v2/enhance';
import { linksSearch } from '../../../v2/linksSearch';
import { GiftCard, Reviews, Row, salonTodayData, type Salon } from '../../../v2/templates/LinksV2';
import { Offer, Popular, Salons, WeekHours } from '../../../v2/templates/LinksSearch';
import page from '../../../v2/templates/links.module.css';
import search from '../../../v2/templates/linksSearch.module.css';
import s from './linksConcepts.module.css';

export type LinksConcept = 'd' | 'e' | 'f';

const nailPricesRow: LinkRow = { title: searchText.nailPrices, href: '/services/nails-and-pedicures/', icon: 'price' };

/* ── Shared pieces ─────────────────────────────────────── */

/**
 * Where a row of nail photos goes. Empty until there are real photos of Meraki's nails, and an empty one
 * takes no room. No heading or caption says whose work a photo is, or which salon it is from.
 */
const NailPhotos = ({ kind }: { kind: 'row' | 'strip' }) => <ul className={s[kind]} data-nail-photos={kind}></ul>;

const Header = ({ title, line }: { title: string; line?: string }) => (
  <header className={`${page.header} ${s.header}`}>
    <div className={page.logo}>
      <Logo href="/" size={26} />
    </div>
    <h1>
      <Accent text={title} />
    </h1>
    {line && <p>{line}</p>}
  </header>
);

const CallAndDirections = ({ salon }: { salon: Salon }) => (
  <>
    <a href={salon.tel}>
      <PhoneIcon />
      <span className="visually-hidden">Call Meraki Spa {salon.name}</span>
    </a>{' '}
    <a href={salon.directionsUrl} rel="noopener">
      <PinIcon />
      <span className="visually-hidden">Directions to Meraki Spa {salon.name}</span>
    </a>
  </>
);

const Today = ({ salon }: { salon: Salon }) => <p className={s.today} data-today={JSON.stringify(salonTodayData(salon, oneOffDays, searchText.today))} hidden />;

/* ── D. Shop the look ──────────────────────────────────── */

interface Look {
  /** The photo that goes here (the picture shown until there is one is the service's own). */
  photo: string;
  /** The service page it opens, and the option whose price it shows. */
  slug: string;
  option: string;
  /** Shown instead of the option's name. */
  name?: string;
  /** The look in the photo can cost more than the price beside it. */
  from?: true;
  addOn?: true;
}

/** Only looks with a service and a price on the menu. */
const looks: Look[] = [
  { photo: 'snowflake-gel', slug: 'gel-manicure-pedicure', option: 'Gel Manicure', from: true },
  { photo: 'red-dip', slug: 'dip-powder', option: 'Dip Powder', from: true },
  { photo: 'nude-gelx', slug: 'gel-x-full-set', option: 'Gel X full set' },
  { photo: 'pedicure', slug: 'signature-pedicure', option: 'Signature Pedicure' },
  { photo: 'french', slug: 'french-polish-finish', option: 'French Polish Finish / French Tip Finish', name: 'French Tip Finish', addOn: true },
  { photo: 'natural', slug: 'signature-manicure', option: 'Signature Manicure' },
];

const Looks = () => (
  <section className={s.looks} aria-label="Nail services with prices">
    <ul>
      {looks.map(({ photo, slug, option, name = option, from, addOn }, i) => {
        const service = getService(slug)!;
        const image = serviceScene(slug) ?? service.image;
        const price = formatPrice(service.options.find((o) => o.name === option)!.price);
        return (
          <li key={photo}>
            <img
              data-look={photo}
              src={image.src}
              {...responsive(image, { sizes: '78vw', lazy: i > 1 })}
              alt=""
              width={image.width}
              height={image.height}
              loading={i > 1 ? 'lazy' : 'eager'}
              decoding="async"
            />
            <div>
              <a href={url(`/services/${slug}/`)}>{name}</a> <span>{addOn ? `${price} add-on` : from ? `from ${price}` : price}</span> <Chevron />
            </div>
          </li>
        );
      })}
    </ul>
    {/* From the live questions page. */}
    <p>Nail art, removals, upgrades and add-ons are priced separately.</p>
  </section>
);

const ShopTheLook = () => (
  <>
    <Header title={linkHeadlines['1'].title} />
    <Looks />
    <div className={s.after}>
      <Salons oneOff={oneOffDays} />
    </div>
    <div className={page.rows}>
      <Row row={nailPricesRow} />
      <Row row={menuRow} />
    </div>
    <Reviews />
    <GiftCard />
    <WeekHours />
  </>
);

/* ── E. Pick your salon ────────────────────────────────── */

/** What the salon offers today, with its own "from" price. Massage is left out until it can be booked. */
const SalonServices = ({ salon }: { salon: Salon }) => (
  <ul className={s.services}>
    {linkCards
      .filter(({ slug }) => offersFamily(salon, slug))
      .map(({ slug, family }) => {
        const image = familyCardImage(slug) ?? family.image;
        const from = familyFromPrice(slug, TILE_FROM_SERVICE[slug], salon.slug);
        return (
          <li key={slug}>
            <img src={image.src} {...responsive(image, { sizes: '6rem' })} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
            <a href={url(`/services/${slug}/`)}>{family.name}</a> {from !== null && <span>from {formatPrice(from)}</span>}
          </li>
        );
      })}
  </ul>
);

/**
 * The switch is two radio buttons, and CSS shows the parts of the chosen salon (data-only). So it works
 * with a keyboard and without JavaScript, and Back returns to the salon that was chosen. A browser too old
 * for :has() shows both salons, one after the other.
 */
const PickYourSalon = () => (
  <>
    <Header title="Choose your *salon*" />
    <fieldset className={s.switch}>
      <legend className="visually-hidden">Choose your salon</legend>
      {linkSalons.map((l, i) => (
        <label key={l.slug}>
          <input type="radio" name="salon" value={l.slug} defaultChecked={i === 0} />
          <span>{l.name}</span>
        </label>
      ))}
    </fieldset>
    <div data-only="lynnfield">
      <Offer offer={searchOffer} />
    </div>
    <div data-salon-cards>
      {linkSalons.map((l) => (
        <section key={l.slug} className={s.salon} data-only={l.slug} data-salon={l.slug} aria-labelledby={`pick-${l.slug}`}>
          <img
            src={l.image.src}
            {...responsive(l.image, { sizes: '(min-width: 48rem) 30rem, 94vw', lazy: false })}
            alt=""
            width={l.image.width}
            height={l.image.height}
            decoding="async"
          />
          <h2 id={`pick-${l.slug}`}>
            <a href={url(`/locations/${l.slug}/`)}>Meraki Spa {l.name}</a>
          </h2>
          <p>
            {l.street}, {l.city}
          </p>
          <Today salon={l} />
          <div className={search.actions}>
            <BookButton location={l.slug} label={`Book ${l.name}`} button="links-page" /> <CallAndDirections salon={l} />
          </div>
        </section>
      ))}
    </div>
    {linkSalons.map((l) => (
      <section key={l.slug} className={search.section} data-only={l.slug} aria-labelledby={`services-${l.slug}`}>
        <h2 id={`services-${l.slug}`}>Find your service</h2>
        <SalonServices salon={l} />
      </section>
    ))}
    {/* Both salons do nails, so the photos are not tied to one. "Recent nails" is a stand-in: not approved. */}
    <section className={`${search.section} ${s.photos}`} aria-labelledby="links-nails">
      <h2 id="links-nails">Recent nails</h2>
      <NailPhotos kind="row" />
    </section>
    <Popular />
    {linkSalons.map((l) => (
      <div key={l.slug} data-only={l.slug}>
        <Reviews reviews={linkReviews.filter((r) => r.location === l.slug)} id={`reviews-${l.slug}`} />
      </div>
    ))}
    <GiftCard />
    <WeekHours />
  </>
);

/* ── F. Quick links ────────────────────────────────────── */

const Round = ({ image }: { image: SiteImage }) => (
  <img src={image.src} {...responsive(image, { sizes: '4rem', lazy: false })} alt="" width={image.width} height={image.height} decoding="async" />
);

const quickLinks: { row: LinkRow; image: SiteImage }[] = [
  { row: { ...nailPricesRow, title: 'Nail & pedicure prices' }, image: serviceScene('signature-manicure') ?? getService('signature-manicure')!.image },
  { row: menuRow, image: familyCardImage('facials') ?? linkCards[3].family.image },
  { row: giftRow, image: giftArt.friends },
];

const QuickLinks = () => (
  <>
    <Header title={linkHeadlines['2'].title} />
    <NailPhotos kind="strip" />
    <ul className={s.quick}>
      {linkSalons.map((l) => (
        <li key={l.slug} className={s.book} data-salon={l.slug}>
          <Round image={l.image} />
          <div>
            <BookButton location={l.slug} label={`Book ${l.name}`} button="links-page" />
            <Today salon={l} />
          </div>
          <CallAndDirections salon={l} />
        </li>
      ))}
      {quickLinks.map(({ row, image }) => (
        <li key={row.title}>
          <Round image={image} />
          <a href={url(row.href)} rel={/^https?:/.test(row.href) ? 'noopener' : undefined} data-gift-button={row.giftButton}>
            {row.title}
          </a>{' '}
          <Chevron />
        </li>
      ))}
    </ul>
  </>
);

/* ── The page ──────────────────────────────────────────── */

const concepts: Record<LinksConcept, () => ReactNode> = { d: ShopTheLook, e: PickYourSalon, f: QuickLinks };

/**
 * Three more ideas for the Instagram link page (Dec 29, 2026), built from the parts of round 3 and the
 * search-led version. On the review build only: /links/d/, /links/e/ and /links/f/. No live page uses them.
 */
export function LinksConcepts({ concept }: { concept: LinksConcept }) {
  // Storybook only: Astro pages are static HTML and run both from the page.
  useEffect(() => {
    enhance();
    linksSearch();
  }, []);
  const Layout = concepts[concept];
  return (
    <div className={`v2 ${page.page} ${search.page} ${s.page} ${s[concept]}`} id="top">
      <main className={page.column}>
        <Layout />
        <footer className={page.foot}>
          <a href={url('/privacy/')}>Privacy</a>{' '}
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
        </footer>
      </main>
      {/* D opens on the photos, so its bar is there from the start. F has nothing to scroll away from. */}
      {concept !== 'f' && (
        <div className={page.bar} data-late-bar={concept === 'd' ? 'early' : ''} hidden={concept === 'e'}>
          <div>
            {linkSalons.map((l) => (
              <span key={l.slug} data-only={concept === 'e' ? l.slug : undefined}>
                <BookButton location={l.slug} label={`Book ${l.name}`} button="links-page" />
              </span>
            ))}
          </div>
        </div>
      )}
      {/* Explains Meevo before a guest leaves for it, as on every page (BOOK_INTERSTITIAL in src/data/site.ts). */}
      <HandoffDialog />
    </div>
  );
}
