/**
 * Menu and pricing for the Nov 15 version. Tend hides prices behind insurance;
 * a spa is paid in cash, so every service shows its price and time in the page
 * body. Rows are flat rounded fills, and options are a real <table> so prices
 * stay machine-readable.
 */
import { optionDetails } from '../../data/serviceDescriptions';
import type { Service } from '../../data/services';
import { url } from '../../lib/asset';
import { formatMinutes, formatMinutesRange, formatPrice } from '../../lib/format';
import { optionLabel, serviceLocations, serviceTitle } from '../data/familyContent';
import { bookLink, type BookTarget } from '../data/site';
import { Chevron, MaskedImage, Pill, TextLink } from './ui';
import m from './menu.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/** Booking link for one service. Carries the salon too when only one offers it; null when it cannot be booked. */
export const serviceBookTarget = (service: Service): BookTarget | null => {
  const where = serviceLocations(service);
  if (!where.length) return null;
  return { service: service.slug, ...(where.length === 1 && { location: where[0].slug }) };
};

/** "$60", or "From $65" when the options differ in price. */
export const priceSummary = (service: Service) => {
  const prices = new Set(service.options.map((o) => o.price));
  return `${prices.size > 1 && service.fromPrice !== null ? 'From ' : ''}${formatPrice(service.fromPrice)}`;
};

/** An option's name inside a line: "HydraFacial LED Light Therapy" becomes "LED light therapy". */
const midSentence = (label: string) =>
  label
    .replace(/^HydraFacial /, '')
    .split(' ')
    .map((word) => (/^[A-Z]{2,}$/.test(word) ? word : word.toLowerCase()))
    .join(' ');

/** One time when every option agrees, a range when they differ, and an honest note when some are unpublished. */
export const timeSummary = (service: Service) => {
  const timed = service.options.filter((o) => o.minutes);
  if (!timed.length) {
    if (service.timeRange) return formatMinutesRange(service.timeRange.low, service.timeRange.high);
    // One option with a confirmed range, named: "45 min to 1 hr (builder gel refill)".
    const [known] = Object.entries(service.optionTimes ?? {});
    return known ? `${formatMinutesRange(known[1].low, known[1].high)} (${midSentence(optionLabel(service, known[0]))})` : 'Confirmed when you book';
  }
  const all = timed.map((o) => o.minutes!);
  const [low, high] = [Math.min(...all), Math.max(...all)];
  if (timed.length < service.options.length) return `${formatMinutes(timed[0].minutes)} (${midSentence(optionLabel(service, timed[0].name))})`;
  return low === high ? formatMinutes(low) : `${formatMinutes(low)} to ${formatMinutes(high)}`;
};

/** Every option of one service with its time and price. Sits on a soft surface. */
export function OptionsTable({ service }: { service: Service }) {
  const range = service.timeRange;
  const timed = service.options.some((o) => o.minutes) || !!range || !!service.optionTimes;
  // A range covers the full set or overlay; refill times are confirmed when you book.
  const optionTime = (name: string, minutes?: number) =>
    minutes ? formatMinutes(minutes) : service.optionTimes?.[name] ? formatMinutesRange(service.optionTimes[name].low, service.optionTimes[name].high) : range && !/\brefill\b/i.test(name) ? formatMinutesRange(range.low, range.high) : 'Ask';
  return (
    <table className={m.table}>
      <caption className="visually-hidden">{serviceTitle(service)}: options and prices</caption>
      <thead>
        <tr>
          <th scope="col">Option</th>
          {timed && <th scope="col">Time</th>}
          <th scope="col">Price</th>
        </tr>
      </thead>
      <tbody>
        {service.options.map((o) => (
          <tr key={o.name}>
            <th scope="row">
              {optionLabel(service, o.name)} {optionDetails[o.name] && <span className={m.optionDetail}>{optionDetails[o.name]}</span>}
            </th>
            {timed && <td>{optionTime(o.name, o.minutes)}</td>}
            <td className={m.price}>{formatPrice(o.price)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MenuRow({ service, heading: H, collapseOver }: { service: Service; heading: 'h3' | 'h4'; collapseOver: number }) {
  const name = serviceTitle(service);
  const href = `/services/${service.slug}/`;
  const single = service.options.length === 1;
  const target = serviceBookTarget(service);
  return (
    <article className={cx(m.row, single && m.rowSingle)}>
      <div className={m.info}>
        <H className={m.name}>
          <a href={url(href)}>{name}</a>
        </H>
        {service.description && <p className={cx(m.desc, !single && m.phoneFold)}>{service.description}</p>}
        {!single && (
          <p className={m.count}>
            {service.options.length} options · {priceSummary(service).toLowerCase()}
            {/* Phones show the time here, since the table with each option’s time starts folded. */}
            <span className={m.phoneOnly}> · {timeSummary(service)}</span>
          </p>
        )}
      </div>
      <div className={cx(m.side, !single && service.options.length <= collapseOver && m.phoneFold)}>
        {single ? (
          <dl className={m.facts}>
            {service.minutes && (
              <div>
                <dt className="visually-hidden">Time</dt>
                <dd className={m.factTime}>{formatMinutes(service.minutes)}</dd>
              </div>
            )}
            <div>
              <dt className="visually-hidden">Price</dt>
              <dd className={m.factPrice}>{formatPrice(service.fromPrice)}</dd>
            </div>
          </dl>
        ) : service.options.length > collapseOver ? (
          <details className={m.fold}>
            <summary>
              <span className={m.foldClosed}>Show all {service.options.length} prices</span> <span className={m.foldOpen}>Hide prices</span>
              <Chevron />
            </summary>
            <OptionsTable service={service} />
          </details>
        ) : (
          <OptionsTable service={service} />
        )}
      </div>
      <div className={m.links}>
        {target && (
          <Pill {...bookLink(target, 'menu-row').attrs} href={bookLink(target).href} variant="book" size="sm" aria-label={`Book now: ${name}`}>
            Book now
          </Pill>
        )}
        {/*
          Phones only (audit, Nov 24, 2026): the description and the options
          table start folded, so a long menu is a list of names, prices, times
          and Book buttons. This toggle opens them; the text is always in the
          HTML. Wider screens hide the toggle and fold nothing.
        */}
        {!single && service.options.length <= collapseOver && (
          <details className={m.phoneToggle}>
            <summary>
              <span className={m.foldClosed}>Show prices</span> <span className={m.foldOpen}>Hide prices</span>
              <Chevron />
            </summary>
          </details>
        )}
        <TextLink href={href}>
          Details<span className="visually-hidden">: {name}</span>
        </TextLink>
      </div>
    </article>
  );
}

export interface MenuGroup {
  /** Quiet label above the rows. Leave out for a single ungrouped list. */
  label?: string;
  services: Service[];
}

export interface MenuV2Props {
  groups: MenuGroup[];
  /** Fold option tables longer than this behind a toggle (long nail lists). */
  collapseOver?: number;
}

/** A family's services as rounded rows: name, description, price, time, options, and a book link each. */
export function MenuV2({ groups, collapseOver = Infinity }: MenuV2Props) {
  const labeled = groups.some((g) => g.label);
  return (
    <div className={m.menu}>
      {groups.map((g, i) => (
        <div key={g.label ?? i} className={m.group}>
          {g.label && <h3 className={m.groupLabel}>{g.label}</h3>}
          <ul className={m.rows}>
            {g.services.map((service) => (
              <li key={service.slug}>
                <MenuRow service={service} heading={labeled ? 'h4' : 'h3'} collapseOver={collapseOver} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Photo card for one service, used for sibling services. The whole card is the link. */
export function ServiceCardV2({ service, headingLevel: H = 'h3' }: { service: Service; headingLevel?: 'h2' | 'h3' }) {
  return (
    <article className={m.card}>
      <MaskedImage image={service.image} shape="card" ratio="4 / 3" />
      <p className={m.cardFamily}>{service.familyName}</p>
      <H className={m.cardName}>
        <a href={url(`/services/${service.slug}/`)}>{serviceTitle(service)}</a>
      </H>
      {service.description && <p>{service.description}</p>}
      <p className={m.cardMeta}>
        {priceSummary(service)}
        {service.options.length === 1 && service.minutes ? ` · ${formatMinutes(service.minutes)}` : ''}
      </p>
    </article>
  );
}
