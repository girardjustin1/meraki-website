import { NoData } from './charts';
import { dates, day, num, ownerName, plain, report as defaultReport, type AbTest, type CampaignLink, type SeoReport } from './data';
import c from './campaigns.module.css';
import s from './report.module.css';

/**
 * Tagged links and the /services/ test (Dec 14, 2026).
 *
 * CampaignWatchTable: every tagged (UTM) link we expect to bring visitors, with
 * the first day Google Analytics showed it, so a link that was set up but never
 * shows is caught. AbTestPlan: the plan for the /services/ A/B test now, and its
 * weekly readout once it is live. Both read only shares, rates and dates.
 */

/** The link's status in words, with an icon that repeats it (never color alone). */
function LinkStatus({ link }: { link: CampaignLink }) {
  const st = link.status.toLowerCase();
  const [tone, icon, words] =
    st === 'seen'
      ? [s.better, '✓', 'Seen']
      : st === 'planned'
        ? [s.same, '◷', link.expectedFrom ? `Planned, from ${day(link.expectedFrom)}` : 'Planned']
        : [c.waiting, '○', 'Not seen yet'];
  return (
    <span className={`${s.badge} ${tone}`}>
      <span aria-hidden="true">{icon}</span>
      {words}
    </span>
  );
}

const tagText = (u: CampaignLink['utm']) => `${u.source} / ${u.medium} / ${u.campaign}`;

export function CampaignWatchTable({ data = defaultReport }: { data?: SeoReport | null }) {
  const w = data?.campaignWatch;
  if (!w) return <NoData what="Tagged links" />;
  const sum = w.summary;
  return (
    <div className={s.root}>
      <figure className={s.figure}>
        <figcaption>
          <p className={s.title}>Tagged links: has Google Analytics seen each one yet?</p>
          {sum && (
            <p className={s.takeaway}>
              {sum.seen} of {sum.total} tagged links have shown up so far; {sum.notSeenYet} not seen yet
              {sum.planned ? `, and ${sum.planned} planned` : ''}. A link still “not seen yet” after its owner has put it in place is either not live yet or typed wrong.
            </p>
          )}
        </figcaption>
        <div className={c.scroll}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Link</th>
                <th scope="col">Tag (source / medium / campaign)</th>
                <th scope="col">Goes to</th>
                <th scope="col">Who puts it in place</th>
                <th scope="col">Status</th>
                <th scope="col">First seen</th>
              </tr>
            </thead>
            <tbody>
              {w.expected.map((link) => (
                <tr key={link.id}>
                  <th scope="row" className={c.linkCell}>
                    {link.label}
                    {link.note && <span className={c.sub}>{plain(link.note)}</span>}
                    {link.flag && <span className={c.sub}>Check: {plain(link.flag)}</span>}
                  </th>
                  <td>
                    <span className={c.tag}>{tagText(link.utm)}</span>
                    {link.utm.content?.length ? <span className={c.sub}>Content: {link.utm.content.join(', ')}</span> : null}
                  </td>
                  <td>
                    <span className={c.tag}>{link.linksTo}</span>
                  </td>
                  <td>{ownerName(link.owner)}</td>
                  <td className={c.statusCell}>
                    <LinkStatus link={link} />
                    {link.status === 'seen' && link.utm.content && link.utm.content.length > 1 && (
                      <span className={c.sub}>
                        {link.contentSeen.length === link.utm.content.length ? 'Seen for each' : `Seen for ${link.contentSeen.length ? link.contentSeen.join(', ') : 'none'} only`}
                      </span>
                    )}
                  </td>
                  <td>
                    {link.firstSeen ? (
                      <>
                        {day(link.firstSeen)}
                        {link.lastSeen && link.lastSeen !== link.firstSeen && <span className={c.sub}>Last seen {day(link.lastSeen)}</span>}
                        {typeof link.sessions === 'number' && <span className={c.sub}>{num(link.sessions)} visits</span>}
                      </>
                    ) : (
                      '–'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {w.utmConvention && <p className={c.sub}>How the tags are named: {plain(w.utmConvention)}</p>}
        {w.otherCampaignsSeen?.length ? (
          <div className={c.block}>
            <h4>Also seen, not one of ours</h4>
            <ul>
              {w.otherCampaignsSeen.map((o) => (
                <li key={o.campaign}>
                  <span className={c.tag}>{o.campaign}</span>, first seen {day(o.firstSeen)}. {plain(o.note)}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <p className={s.caption}>
          Data from: {w.source} {dates(w.window)}, through {day(w.dataThrough)}. When it’s checked: {plain(w.checkCadence)}
        </p>
      </figure>
    </div>
  );
}

/** The test's status in words and an icon. */
function TestStatus({ status }: { status: AbTest['status'] }) {
  const st = status.toLowerCase();
  const [tone, icon, words] = st === 'live' ? [s.better, '▶', 'Running'] : st === 'done' ? [s.same, '■', 'Finished'] : [c.waiting, '◷', 'Planned, not live yet'];
  return (
    <span className={`${s.badge} ${tone}`}>
      <span aria-hidden="true">{icon}</span>
      {words}
    </span>
  );
}

/** The mixed-sessions guardrail from a weekly readout, once there is one. */
function MixedSessions({ readout }: { readout: NonNullable<AbTest['readout']> }) {
  if (typeof readout.mixedSessionsPct !== 'number') return null;
  const limit = readout.mixedThresholdPct;
  const over = readout.mixedTripped ?? (typeof limit === 'number' && readout.mixedSessionsPct > limit);
  return (
    <p>
      <strong>Visitors who saw both versions:</strong> {readout.mixedSessionsPct}%{typeof limit === 'number' ? ` (the limit is ${limit}%)` : ''}.{' '}
      <span className={`${s.badge} ${over ? s.worse : s.better}`}>
        <span aria-hidden="true">{over ? '▲' : '✓'}</span>
        {over ? 'Over the limit' : 'Under the limit'}
      </span>
      {over && readout.mixedAction ? <> {plain(readout.mixedAction)}</> : null}
    </p>
  );
}

export function AbTestPlan({ data = defaultReport }: { data?: SeoReport | null }) {
  const t = data?.abTest;
  if (!t) return <NoData what="The /services/ test" />;
  const all = t.baseline?.allViewers;
  const landing = t.baseline?.landingOnly;
  const dim = t.tracking?.customDimension;
  const secondary = t.metrics.secondary.map((m) => ({ ...m, why: plain(m.why) }));
  return (
    <div className={s.root}>
      <figure className={s.figure}>
        <figcaption>
          <p className={s.title}>{plain(t.title)}</p>
          <TestStatus status={t.status} />
          <p className={s.takeaway}>{plain(t.question)}</p>
        </figcaption>

        <div className={c.variants}>
          {Object.entries(t.variants).map(([key, text]) => (
            <div key={key} className={c.variant}>
              <h4>Version {key}</h4>
              <p>{plain(text)}</p>
            </div>
          ))}
        </div>

        <div className={c.block}>
          <h4>How visitors are split</h4>
          <p>{plain(t.assignment)}</p>
        </div>

        <div className={c.block}>
          <h4>What decides it: {t.metrics.primary.name.toLowerCase()}</h4>
          <p>{plain(t.metrics.primary.definition)}</p>
          <div className={c.figures}>
            {all && (
              <div className={c.figureTile}>
                <strong>{all.rate}%</strong>
                <span>of people who saw /services/ took a next step, {dates(all.window)} (before the test)</span>
              </div>
            )}
            {t.sample?.primary && (
              <div className={c.figureTile}>
                <strong>
                  {t.sample.primary.from}% → {t.sample.primary.to}%
                </strong>
                <span>the smallest change the test is sized to find</span>
              </div>
            )}
            {t.sample?.duration && (
              <div className={c.figureTile}>
                <strong>{plain(t.sample.duration).match(/about [\d–-]+ (days|weeks)/i)?.[0] ?? '–'}</strong>
                <span>how long the main answer takes</span>
              </div>
            )}
          </div>
          {all?.note && <p>{plain(all.note)}</p>}
          <p>{plain(t.metrics.primary.why)}</p>
          {t.sample?.traffic && <p className={s.caption}>{plain(t.sample.traffic)}</p>}
        </div>

        {secondary.length > 0 && (
          <div className={c.block}>
            <h4>Also read, but they don’t decide it</h4>
            <ul>
              {secondary.map((m) => (
                <li key={m.name}>
                  <strong>{m.name}.</strong> {m.why}
                </li>
              ))}
            </ul>
            {landing && (
              <p className={s.caption}>
                Before the test, sessions that started on /services/: {landing.rate}% went on to a next step ({dates(landing.window)}). {plain(landing.note)}
              </p>
            )}
          </div>
        )}

        <div className={c.block}>
          <h4>Safety checks, every week</h4>
          <ul>
            {t.metrics.guardrails.map((g) => (
              <li key={g.name}>
                <strong>{g.name}.</strong> {plain(g.rule)}
              </li>
            ))}
          </ul>
        </div>

        <div className={c.block}>
          <h4>When it stops</h4>
          <ul>
            {t.stoppingRule.map((r) => (
              <li key={r}>{plain(r)}</li>
            ))}
          </ul>
        </div>

        <div className={c.block}>
          <h4>How we decide</h4>
          <ul>
            {t.decisionRule.map((r) => (
              <li key={r}>{plain(r)}</li>
            ))}
          </ul>
        </div>

        {dim?.required && (
          <div className={c.block}>
            <h4>Before it can start</h4>
            <ul className={c.checklist}>
              <li>
                <span className={`${s.badge} ${dim.registered ? s.better : c.waiting}`}>
                  <span aria-hidden="true">{dim.registered ? '✓' : '○'}</span>
                  {dim.registered ? 'Done' : 'Waiting'}
                </span>
                <span>
                  Register <span className={c.tag}>{t.tracking?.parameter.split(',')[0]}</span> as a custom dimension in Google Analytics, so the two versions can be told apart.{' '}
                  {dim.whoDoesIt ? `Who: ${plain(dim.whoDoesIt).split(/[.(]/)[0].trim()}.` : ''}
                  {dim.registeredCheckedOn ? ` ${dim.registered ? 'Registered' : 'Not registered yet'} (checked ${day(dim.registeredCheckedOn)}).` : ''}
                </span>
              </li>
            </ul>
            <p>{plain(dim.why)}</p>
          </div>
        )}

        {t.readout && (
          <div className={c.block}>
            <h4>Readout</h4>
            {t.readout.verdict && <p>{plain(t.readout.verdict)}</p>}
            <MixedSessions readout={t.readout} />
          </div>
        )}

        <details className={s.details}>
          <summary>Privacy, search engines and the method</summary>
          {t.tracking?.consentNote && <p>{plain(t.tracking.consentNote)}</p>}
          {t.tracking?.seoNote && <p>{plain(t.tracking.seoNote)}</p>}
          {t.sample?.method && <p>{plain(t.sample.method)}</p>}
          {t.sample?.primary?.note && <p>{plain(t.sample.primary.note)}</p>}
        </details>
        <p className={s.caption}>
          Who: {plain(t.owner)}. {t.cadence ? plain(t.cadence) : ''}
        </p>
      </figure>
    </div>
  );
}
