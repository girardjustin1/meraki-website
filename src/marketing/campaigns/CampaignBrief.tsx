/**
 * One-page campaign brief. Everything a campaign needs agreed before any
 * creative is made: who it is for, what it says, where it runs, where it
 * sends people and how it is measured.
 *
 * Offer and budget are Meraki's to set. Until they are passed in, the brief
 * shows them as marked placeholders, so a draft can never read as a promise.
 */
import type { ReactNode } from 'react';
import '../../v2/v2.css';
import { Accent } from '../../lib/Accent';
import type { Campaign } from '../data/campaigns';
import { displayUrl } from '../data/utm';
import s from './brief.module.css';

export interface CampaignBriefProps {
  campaign: Campaign;
  /** A confirmed offer, with its terms and end date. Leave empty for none. */
  offer?: string;
  /** Total or per-channel budget, once Meraki has set it. */
  budget?: string;
  status?: string;
}

function Block({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section className={wide ? `${s.block} ${s.wide}` : s.block}>
      <h2 className={s.blockTitle}>{title}</h2>
      {children}
    </section>
  );
}

/** A slot the client fills. Dashed, labeled, and never styled like a fact. */
function Placeholder({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={`${s.block} ${s.placeholder}`}>
      <h2 className={s.blockTitle}>
        {title} <span className={s.tag}>Placeholder</span>
      </h2>
      <p>{children}</p>
    </section>
  );
}

export function CampaignBrief({ campaign: c, offer, budget, status = 'Draft for Meraki to review' }: CampaignBriefProps) {
  return (
    <div className={`v2 ${s.brief}`}>
      <header className={s.head}>
        <p className={s.kicker}>Campaign brief</p>
        <h1>{c.name}</h1>
        <p className={s.meta}>
          <span className={s.status}>{status}</span>
          <span>
            utm_campaign <code>{c.utmCampaign}</code>
          </span>
        </p>
      </header>

      <section className={s.message} aria-label="Key message">
        <h2 className={s.blockTitle}>Key message</h2>
        <p>{c.keyMessage}</p>
      </section>

      <div className={s.grid}>
        <Block title="Objective">
          <p>{c.objective}</p>
        </Block>

        <Block title="Audience">
          <ul className={s.list}>
            {c.audience.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Block>

        {offer ? (
          <Block title="Offer">
            <p>{offer}</p>
          </Block>
        ) : (
          <Placeholder title="Offer (optional)">No offer is planned. This campaign runs on the menu as it stands. If Meraki wants an offer, write it here with its terms and end date, and confirm it before any creative mentions it.</Placeholder>
        )}

        <Block title="Dates">
          <p>{c.dates}</p>
        </Block>

        {budget ? (
          <Block title="Budget">
            <p>{budget}</p>
          </Block>
        ) : (
          <Placeholder title="Budget">To be set by Meraki: a total for the flight, and how it splits between paid social, print and anything else.</Placeholder>
        )}

        <Block title="Landing page">
          <p>
            <strong>{c.destination.label}</strong>
          </p>
          <p>
            <code>{c.destination.href}</code>
          </p>
          <p className={s.quiet}>{c.destination.note}</p>
        </Block>

        <Block title="What we can say" wide>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Claim</th>
                <th scope="col">Where it comes from</th>
              </tr>
            </thead>
            <tbody>
              {c.proof.map((p) => (
                <tr key={p.claim}>
                  <td>{p.claim}</td>
                  <td className={s.quiet}>{p.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Block>

        <Block title="Channels" wide>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Channel</th>
                <th scope="col">Its job</th>
                <th scope="col">Creatives</th>
              </tr>
            </thead>
            <tbody>
              {c.channels.map((ch) => (
                <tr key={ch.channel}>
                  <th scope="row">{ch.channel}</th>
                  <td>{ch.role}</td>
                  <td>{ch.creatives}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Block>

        <Block title="Tagged links" wide>
          <ul className={s.links}>
            {c.links.map((l) => (
              <li key={l.channel}>
                <span>{l.channel}</span>
                <code>{l.href}</code>
              </li>
            ))}
          </ul>
          <p className={s.quiet}>Printed pieces show the short form, {displayUrl(c.links[0].href)}, and carry the tagged link in the QR code.</p>
        </Block>

        <Block title="How we will know it worked">
          <ul className={s.list}>
            {c.kpis.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </Block>

        <Block title="Creative checklist">
          <ul className={s.checks}>
            {c.checklist.map((item) => (
              <li key={item.item}>
                <span className={s.box} aria-hidden="true" />
                <span>
                  {item.item}
                  <small>{item.story}</small>
                </span>
              </li>
            ))}
          </ul>
        </Block>
      </div>

      <footer className={s.foot}>
        <p>
          <Accent text="Every price, time, address and review in this campaign is read from the site data. *Nothing here is invented.*" />
        </p>
      </footer>
    </div>
  );
}
