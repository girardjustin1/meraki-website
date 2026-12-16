import { DocTable } from '../components';
import prices from '../../data/competitor-prices.json';
import { NoData } from './charts';
import s from './competitorprices.module.css';

/**
 * "Competitor prices" (Justin, Dec 16, 2026): Meraki's menu prices beside the prices nearby salons publish.
 *
 * The data is src/data/competitor-prices.json, the SEO check's file, committed as it arrives. Until Dec 16 it was
 * kept off the published library; Justin then asked for all pricing and SEO data to be there, for the owner.
 * Each block still takes a `data` prop, so a story can show the empty state.
 */

/** price is null when the salon lists nothing comparable; the label then says what it does list. */
type Price = { price: number | null; label: string; derived: boolean; andUp: boolean };
/** A published price, or why there is none: "not shown", "not offered" or "no website". */
type Cell = Price | string;

interface Salon {
  id: string;
  name: string;
  town: string;
  market: string;
  site?: string;
  note?: string;
}

interface Row {
  id: string;
  service: string;
  meraki: Price;
  range: string;
  sits: string;
  note?: string;
  competitors: Record<string, Cell>;
}

export interface CompetitorPrices {
  title: string;
  stamp: string;
  internalOnly: boolean;
  sources: string[];
  caveats: string[];
  markets: string[];
  salons: Salon[];
  rows: Row[];
  summary: string[];
}

export const competitorPrices = prices as CompetitorPrices;

type Props = { data?: CompetitorPrices | null };
const use = (data: CompetitorPrices | null | undefined) => (data === undefined ? competitorPrices : data);

const usd = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

function PriceCell({ cell }: { cell: Cell | undefined }) {
  if (cell === undefined) return <span className={s.none}>not checked</span>;
  if (typeof cell === 'string') return <span className={s.none}>{cell}</span>;
  if (cell.price === null) return <span className={s.none}>{cell.label}</span>;
  return (
    <>
      <span className={s.price}>
        {usd(cell.price)}
        {cell.andUp && ' & up'}
      </span>
      {cell.derived && <span className={s.flag}>derived</span>}
      <span className={s.label}>{cell.label}</span>
    </>
  );
}

const siteHref = (site: string) => `https://${site.split(' ')[0]}`;

/** The empty state, for a copy without the data file. */
export function PricesEmpty() {
  return <NoData what="Competitor prices" />;
}

export function PricesSummary({ data }: Props) {
  const d = use(data);
  if (!d) return <PricesEmpty />;
  return (
    <ul className={s.summary}>
      {d.summary.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

export function PricesStamp({ data }: Props) {
  const d = use(data);
  if (!d) return null;
  return (
    <div className={s.stamp}>
      <p>
        <strong>{d.stamp}</strong>
      </p>
      <ul>
        {d.caveats.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

/** One market: services down the side, Meraki first, then each salon in that market. */
export function PricesByMarket({ data, market }: Props & { market: number }) {
  const d = use(data);
  if (!d) return null;
  const name = d.markets[market];
  const salons = d.salons.filter((x) => x.market === name);
  return (
    <>
      <DocTable caption={`${name}: published prices, with Meraki’s menu price first.`}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col" className={s.meraki}>
                Meraki
              </th>
              {salons.map((x) => (
                <th scope="col" key={x.id}>
                  {x.name}
                  <span className={s.label}>{x.town}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.service}</th>
                <td className={s.meraki}>
                  <PriceCell cell={row.meraki} />
                </td>
                {salons.map((x) => (
                  <td key={x.id}>
                    <PriceCell cell={row.competitors[x.id]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </DocTable>
      <ul className={s.notes}>
        {salons.map((x) => (
          <li key={x.id}>
            <strong>{x.name}</strong>
            {x.site && (
              <>
                {' '}
                (
                <a href={siteHref(x.site)} target="_blank" rel="noopener noreferrer nofollow">
                  {x.site}
                </a>
                )
              </>
            )}
            {x.note && `: ${x.note}`}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Every salon together: the published range for each service and where Meraki sits in it. */
export function PricesRange({ data }: Props) {
  const d = use(data);
  if (!d) return null;
  return (
    <DocTable caption="The range covers every salon above that publishes a price.">
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">Service</th>
            <th scope="col" className={s.meraki}>
              Meraki
            </th>
            <th scope="col">Published range</th>
            <th scope="col">Where Meraki sits</th>
            <th scope="col">Note</th>
          </tr>
        </thead>
        <tbody>
          {d.rows.map((row) => (
            <tr key={row.id}>
              <th scope="row">{row.service}</th>
              <td className={s.meraki}>
                <PriceCell cell={row.meraki} />
              </td>
              <td>{row.range}</td>
              <td>{row.sits}</td>
              <td>{row.note ?? ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </DocTable>
  );
}

export function PricesSources({ data }: Props) {
  const d = use(data);
  if (!d) return null;
  return (
    <ul className={s.notes}>
      {d.sources.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

/** The whole page body, for the story. */
export function CompetitorPricesReport({ data }: Props) {
  const d = use(data);
  if (!d) return <PricesEmpty />;
  return (
    <div className={s.root}>
      <PricesSummary data={d} />
      <PricesStamp data={d} />
      {d.markets.map((m, i) => (
        <section key={m}>
          <h3>{m}</h3>
          <PricesByMarket data={d} market={i} />
        </section>
      ))}
      <h3>All {d.salons.length} salons</h3>
      <PricesRange data={d} />
    </div>
  );
}
