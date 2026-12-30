import { useEffect } from 'react';
import '../v2.css';
import { Logo } from '../../components/Logo/Logo';
import { serviceScene } from '../../data/serviceScenes';
import { getFamily } from '../../data/services';
import { site } from '../../data/site';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { formatPrice } from '../../lib/format';
import { responsive } from '../../lib/responsive';
import { HandoffDialog } from '../components/HandoffDialog';
import { LineIcon } from '../components/LineIcon';
import { BookButton, Chevron, PhoneIcon, PinIcon } from '../components/ui';
import { giftRow, linkSalons, menuRow, oneOffDays } from '../data/linksPage';
import { otherServices, popularServices, searchOffer, searchText, type DatedOffer } from '../data/linksSearch';
import { enhance } from '../enhance';
import { linksSearch } from '../linksSearch';
import { GiftCard, Hours, Reviews, Row, salonTodayData, sharedHours } from './LinksV2';
import page from './links.module.css';
import s from './linksSearch.module.css';

export interface LinksSearchProps {
  /** The dated offer near the top; null leaves it out. */
  offer?: DatedOffer | null;
  oneOff?: typeof oneOffDays;
}

export const Offer = ({ offer }: { offer: DatedOffer }) => (
  <p className={s.offer} data-until={offer.until} hidden>
    <LineIcon name="gift" />
    <span>
      <a href={url(giftRow.href)} rel="noopener" data-gift-button={giftRow.giftButton}>
        {offer.title}
      </a>{' '}
      <span>{offer.line}</span>
    </span>{' '}
    <Chevron />
  </p>
);

export const Salons = ({ oneOff }: { oneOff: typeof oneOffDays }) => (
  <ul className={s.salons} data-salon-cards>
    {linkSalons.map((l) => (
      <li key={l.slug} data-salon={l.slug}>
        <img src={l.image.src} {...responsive(l.image, { sizes: '8rem', lazy: false })} alt="" width={l.image.width} height={l.image.height} decoding="async" />
        <div>
          <h2>
            <a href={url(`/locations/${l.slug}/`)}>Meraki Spa {l.name}</a>
          </h2>
          <p>
            {l.street}, {l.city}
          </p>
          <p className={s.today} data-today={JSON.stringify(salonTodayData(l, oneOff, searchText.today))} hidden />
        </div>
        <div className={s.actions}>
          <BookButton location={l.slug} label={`Book ${l.name}`} button="links-page" />
          <a href={l.tel}>
            <PhoneIcon />
            <span className="visually-hidden">Call Meraki Spa {l.name}</span>
          </a>{' '}
          <a href={l.directionsUrl} rel="noopener">
            <PinIcon />
            <span className="visually-hidden">Directions to Meraki Spa {l.name}</span>
          </a>
        </div>
      </li>
    ))}
  </ul>
);

/** Keeps a word such as "chip-resistant" on one line. */
const unsplit = (text: string) => text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i}>{part}</span> : part));

export const Popular = () => (
  <section className={s.section} aria-labelledby="links-booked">
    <h2 id="links-booked">
      <Accent text={searchText.booked} />
    </h2>
    <ul className={s.menu}>
      {popularServices.map(({ service, name, line, from, price }) => {
        const image = serviceScene(service.slug) ?? service.image;
        return (
          <li key={name}>
            <img src={image.src} {...responsive(image, { sizes: '6rem' })} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
            <div>
              <a href={url(`/services/${service.slug}/`)}>{name}</a>
              <p>{unsplit(line)}</p>
            </div>{' '}
            <span>
              {from && 'from '}
              {formatPrice(price)}
            </span>{' '}
            <Chevron />
          </li>
        );
      })}
    </ul>
    <p className={s.note}>{searchText.bookedNote}</p>
    <div className={page.rows}>
      <Row row={{ title: searchText.nailPrices, href: '/services/nails-and-pedicures/', icon: 'price' }} />
      <Row row={menuRow} />
    </div>
  </section>
);

const Others = () => (
  <section className={s.section} aria-labelledby="links-more">
    <h2 id="links-more">
      <Accent text={searchText.more} />
    </h2>
    <ul className={s.others}>
      {otherServices.map(({ slug, note }) => (
        <li key={slug}>
          <a href={url(`/services/${slug}/`)}>{getFamily(slug)!.name}</a> {note && <span>{note}</span>}
        </li>
      ))}
    </ul>
  </section>
);

/** The whole week and the holidays, as on /links/: once while both salons keep the same hours. */
export const WeekHours = () => (
  <div className={s.section}>
    {(sharedHours ? linkSalons.slice(0, 1) : linkSalons).map((l) => (
      <div key={l.slug}>
        {!sharedHours && <h2>{l.name}</h2>}
        <Hours salon={l} />
      </div>
    ))}
  </div>
);

/**
 * The search-led version of the Instagram link page, to compare with /links/ (LinksV2). Same look and
 * parts; the order follows what people who find the salons on Google open: the salons, then nails and
 * pedicures, gift cards and the rest of the menu.
 */
export function LinksSearch({ offer = searchOffer, oneOff = oneOffDays }: LinksSearchProps) {
  // Storybook only: Astro pages are static HTML and run both from the page.
  useEffect(() => {
    enhance();
    linksSearch();
  }, []);
  return (
    <div className={`v2 ${page.page} ${s.page}`} id="top">
      <main className={page.column}>
        <header className={`${page.header} ${s.header}`}>
          <div className={page.logo}>
            <Logo href="/" size={26} />
          </div>
          <h1>
            <Accent text={searchText.title} />
          </h1>
        </header>
        {offer && <Offer offer={offer} />}
        <Salons oneOff={oneOff} />
        <Popular />
        <GiftCard />
        <Others />
        <Reviews />
        <WeekHours />
        <footer className={page.foot}>
          <a href={url('/privacy/')}>Privacy</a>{' '}
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
        </footer>
      </main>
      <div className={page.bar} data-late-bar hidden>
        <div>
          {linkSalons.map((l) => (
            <BookButton key={l.slug} location={l.slug} label={`Book ${l.name}`} button="links-page" />
          ))}
        </div>
      </div>
      {/* Explains Meevo before a guest leaves for it, as on every page (BOOK_INTERSTITIAL in src/data/site.ts). */}
      <HandoffDialog />
    </div>
  );
}
