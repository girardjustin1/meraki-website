import { getLocation } from '../../data/locations';
import { careersHub, mailtoHref, openJobs, PLACEHOLDER, type Job, type KeyFact } from '../../data/jobs';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { DarkBand, FaqSection } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { CheckList, ClientTodo, Pill, Rich, SectionIntro, TextLink, type Crumb } from '../components/ui';
import { PageHead } from './PlanVisitV2';
import c from './company.module.css';
import k from './careers.module.css';

export const careersCrumbs: Crumb[] = [
  { label: 'Home', href: '/' },
  { label: 'Careers', href: '/careers/' },
];

export const jobCrumbs = (job: Job): Crumb[] => [...careersCrumbs, { label: job.title, href: `/careers/${job.slug}/` }];

/** Copy from the data file. Each [placeholder], whole or inside a sentence, is marked so nobody mistakes it for final copy. */
function Copy({ text }: { text: string }) {
  const parts = text.split(new RegExp(`(${PLACEHOLDER.source})`, 'g')).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        new RegExp(`^${PLACEHOLDER.source}$`).test(part) ? (
          <span key={i} className={k.placeholder} data-placeholder="">
            {part}
          </span>
        ) : (
          <Rich key={i} text={part} />
        ),
      )}
    </>
  );
}

/** A section lead, when the copy has one. */
const lead = (text?: string) => (text ? <Copy text={text} /> : undefined);

/** The one apply action. The label says what happens: it opens an email. */
export function ApplyButton({ job }: { job: Job }) {
  return <Pill href={mailtoHref(job.apply)}>Email your application</Pill>;
}

function Facts({ facts, onDark, className }: { facts: KeyFact[]; onDark?: boolean; className?: string }) {
  return (
    <dl className={[k.facts, onDark && k.factsDark, className].filter(Boolean).join(' ')}>
      {facts.map((fact) => (
        <div key={fact.label} className={k.fact}>
          <dt>{fact.label}</dt>
          <dd>
            <Copy text={fact.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The address, the cc (if any) and the subject line as plain text, for anyone without a mail app. Copy buttons appear once the page script runs (enhance.ts). */
function EmailDetails({ job }: { job: Job }) {
  const rows = [
    { label: 'Email', value: job.apply.to, copy: 'Copy the email address' },
    ...(job.apply.cc ? [{ label: 'Cc', value: job.apply.cc, copy: 'Copy the cc address' }] : []),
    { label: 'Subject', value: job.apply.subject, copy: 'Copy the subject line' },
  ];
  return (
    <div className={k.emailBox} data-copy-group="">
      <dl className={k.emailRows}>
        {rows.map((row) => (
          <div key={row.label} className={k.emailRow}>
            <dt>{row.label}</dt>
            <dd>
              <span className={k.emailValue}>{row.value}</span>
              <button type="button" className={k.copy} data-copy={row.value} aria-label={row.copy} hidden>
                Copy
              </button>
            </dd>
          </div>
        ))}
      </dl>
      <p className="visually-hidden" role="status" data-copy-status="" />
    </div>
  );
}

const DraftNote = () => (
  <ClientTodo className={k.draftNote}>
    This is a draft for review. Nothing links to it, search engines are told to skip it, and the live site leaves it out until the owner approves the post.
  </ClientTodo>
);

/**
 * A job post (Dec 9, 2026). Hidden from the live site until the owner approves
 * it (CAREERS_LIVE). The sections follow the copywriter's outline: hero, why
 * Meraki, the role, the duties, what we're looking for, pay and perks, how to
 * apply, then the FAQ. Applications go by email only. A filled role keeps its
 * page, with a notice in place of the apply buttons.
 */
export function CareerRoleV2({ job }: { job: Job }) {
  const { copy } = job;
  const salons = job.locations.map((slug) => getLocation(slug)!);
  if (!job.open) return <FilledRole job={job} />;
  return (
    <ShellV2 currentPath={`/careers/${job.slug}/`} closing={copy.closing ?? null} closingAction={<ApplyButton job={job} />} mobileAction={{ href: mailtoHref(job.apply), label: 'Email your application' }}>
      <PageHead
        crumbs={jobCrumbs(job)}
        title={copy.heading}
        lead={<Copy text={copy.lead} />}
        actions={
          <>
            <ApplyButton job={job} />
            <TextLink href="#apply">How to apply</TextLink>
          </>
        }
      >
        <Facts facts={copy.facts} />
        <DraftNote />
      </PageHead>

      <section id="why" className={`container ${c.section} ${c.anchor}`} aria-labelledby="why-title">
        <SectionIntro id="why-title" title={copy.why.title} lead={lead(copy.why.lead)} />
        <ul className={k.reasons}>
          {copy.why.points.map((point) => (
            <li key={point.title} className={k.reason}>
              <h3>
                <Copy text={point.title} />
              </h3>
              <p>
                <Copy text={point.body} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="role" className={`container ${c.section} ${c.anchor}`} aria-labelledby="role-title">
        <div className={k.split}>
          <div className={k.splitCopy}>
            <h2 id="role-title">
              <Accent text={copy.role.title} />
            </h2>
            {copy.role.paragraphs.map((p) => (
              <p key={p}>
                <Copy text={p} />
              </p>
            ))}
            <p>
              <TextLink href="/about/">About Meraki</TextLink>
            </p>
          </div>
          <div className={k.salons}>
            {salons.map((salon) => (
              <aside key={salon.slug} className={k.salonCard} aria-labelledby={`salon-${salon.slug}`}>
                <h3 id={`salon-${salon.slug}`}>Meraki Spa {salon.name}</h3>
                <p>
                  {salon.street}, {salon.city}, {salon.region} {salon.postalCode}
                </p>
                {salon.hours && (
                  <>
                    <h4 className={k.salonHoursTitle}>Salon hours</h4>
                    <ul className={k.salonHours}>
                      {salon.hours.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </>
                )}
                <TextLink href={`/locations/${salon.slug}/`}>Where you’d work</TextLink>
              </aside>
            ))}
          </div>
        </div>
      </section>

      <section id="duties" className={`container ${c.section} ${c.anchor}`} aria-labelledby="duties-title">
        <SectionIntro id="duties-title" title={copy.duties.title} lead={lead(copy.duties.lead)} />
        <div className={k.panel}>
          <CheckList items={copy.duties.items.map((item) => <Copy key={item} text={item} />)} />
        </div>
      </section>

      <section id="looking-for" className={`container ${c.section} ${c.anchor}`} aria-labelledby="looking-title">
        <SectionIntro id="looking-title" title={copy.lookingFor.title} lead={lead(copy.lookingFor.lead)} />
        <div className={k.columns}>
          <div className={k.panel}>
            <h3>Must-haves</h3>
            <CheckList items={copy.lookingFor.mustHave.map((item) => <Copy key={item} text={item} />)} />
          </div>
          <div className={`${k.panel} ${k.panelQuiet}`}>
            <h3>Nice to have</h3>
            <CheckList items={copy.lookingFor.niceToHave.map((item) => <Copy key={item} text={item} />)} />
          </div>
        </div>
      </section>

      <DarkBand id="pay-title" title={copy.pay.title} lead={lead(copy.pay.lead)}>
        <div className={k.payGrid}>
          <Facts facts={copy.pay.facts} onDark />
          <div>
            <h3 className={k.perksTitle}>Perks</h3>
            <CheckList onDark items={copy.pay.perks.map((item) => <Copy key={item} text={item} />)} />
          </div>
        </div>
      </DarkBand>

      <section id="apply" className={`container ${c.section} ${c.anchor}`} aria-labelledby="apply-title">
        <SectionIntro id="apply-title" title={copy.apply.title} lead={<Copy text={copy.apply.lead} />} />
        <div className={k.applyCard}>
          <ApplyButton job={job} />
          <p className={k.applyOr}>No mail app? Send it from any email account to:</p>
          <EmailDetails job={job} />
          <p className={k.applyNote}>
            <Copy text={copy.apply.closing} />
          </p>
        </div>
      </section>

      <FaqSection id="careers-faq" title="Questions about *the job*" items={copy.faqs} answer={(text) => <Copy text={text} />}>
        <div className={c.faqAfter}>
          <TextLink href="#apply">How to apply</TextLink>
          <TextLink href="/careers/">All careers</TextLink>
        </div>
      </FaqSection>
    </ShellV2>
  );
}

/** A filled role: the notice and a way back to the hub. No apply buttons, and no JobPosting on the page. */
function FilledRole({ job }: { job: Job }) {
  return (
    <ShellV2 currentPath={`/careers/${job.slug}/`}>
      <PageHead
        crumbs={jobCrumbs(job)}
        title={job.copy.heading}
        lead="This position has been filled."
        actions={<Pill href="/careers/">See open roles</Pill>}
      />
    </ShellV2>
  );
}

/** /careers/: one card per open role, or a short note when none is open. No JobPosting here. */
export function CareersV2({ jobs = openJobs }: { jobs?: Job[] }) {
  return (
    <ShellV2 currentPath="/careers/">
      <PageHead crumbs={careersCrumbs} title={careersHub.title} lead={<Copy text={careersHub.lead} />}>
        <DraftNote />
      </PageHead>
      <section className={`container ${c.section}`} aria-labelledby="roles-title">
        <SectionIntro id="roles-title" title="Open *roles*" />
        {jobs.length ? (
          <ul className={k.roleCards}>
            {jobs.map((job) => (
              <li key={job.slug} className={k.roleCard}>
                <h3>
                  <a href={url(`/careers/${job.slug}/`)} className={k.roleLink}>
                    {job.title}
                  </a>
                </h3>
                <p className={k.roleWhere}>
                  <Copy text={job.copy.card.where} />
                </p>
                <p>
                  <Copy text={job.copy.card.summary} />
                </p>
                <TextLink href={`/careers/${job.slug}/`}>See the role</TextLink>
              </li>
            ))}
          </ul>
        ) : (
          <p className={k.noRoles}>
            <Copy text={careersHub.noOpenRoles} />
          </p>
        )}
      </section>
    </ShellV2>
  );
}
