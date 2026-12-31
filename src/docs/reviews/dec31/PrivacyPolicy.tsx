/** The privacy policy as the page would look with a client account, and what's new in it. A draft. */
import { useState, type ReactNode } from 'react';
import { ShellV2 } from '../../../v2/components/ShellV2';
import { Rich } from '../../../v2/components/ui';
import { PageHead } from '../../../v2/templates/PlanVisitV2';
import l from '../../../v2/templates/legal.module.css';
import { Board, Frame, Frames } from './kit';
import { StillStart, StillStep } from './MakeProfile';
import { StillLogin } from './PhoneAccount';
import { fullProfile, phoneOnly, type PolicyLine, type PolicySection } from './policy';
import { Tag } from './ProfileParts';
import p from './policy.module.css';

type Version = 'phone' | 'profile';
const versions: Record<Version, { name: string; sections: PolicySection[]; line: string }> = {
  phone: { name: 'Phone number only', sections: phoneOnly, line: 'Only the lines about accounts are here.' },
  profile: { name: 'Full profile', sections: fullProfile, line: 'This is the whole page.' },
};

/** An opening **bold lead-in**, then words with [links](target). */
const Text = ({ text }: { text: string }) => {
  const [, lead, rest] = text.match(/^\*\*(.+?)\*\*(.*)$/s) ?? [, '', text];
  return (
    <>
      {lead && <strong>{lead}</strong>}
      <Rich text={rest ?? ''} />
    </>
  );
};

const Line = ({ line, marked }: { line: PolicyLine; marked: boolean }) => (
  <>
    {marked && line.mark && (
      <>
        <b className={p.mark} data-mark={line.mark}>
          {line.mark}
        </b>{' '}
      </>
    )}
    <Text text={line.text} />
    {line.hold && (
      <>
        {' '}
        <Tag>{line.hold}</Tag>
      </>
    )}
    {line.confirm && (
      <>
        {' '}
        <Tag>To confirm</Tag>
      </>
    )}
    {marked && line.was && (
      <span className={p.was}>
        <b>Was</b> <Text text={line.was} />
      </span>
    )}
  </>
);

/** Bullets that follow each other make one list. */
const Lines = ({ lines, marked }: { lines: PolicyLine[]; marked: boolean }) => {
  const groups: PolicyLine[][] = [];
  for (const line of lines) {
    const last = groups.at(-1);
    if (line.item && last?.[0].item) last.push(line);
    else groups.push([line]);
  }
  const mark = (line: PolicyLine) => (marked ? line.mark : undefined);
  return groups.map((group) =>
    group[0].item ? (
      <ul key={group[0].text}>
        {group.map((line) => (
          <li key={line.text} data-mark={mark(line)}>
            <Line line={line} marked={marked} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={group[0].text} data-mark={mark(group[0])}>
        <Line line={group[0]} marked={marked} />
      </p>
    ),
  );
};

const count = (sections: PolicySection[], mark: PolicyLine['mark']) => sections.flatMap((section) => section.lines).filter((line) => line.mark === mark).length;
const lines = (n: number) => `${n} ${n === 1 ? 'line' : 'lines'}`;

function Switch<Value extends string>({ label, options, value, onPick }: { label: string; options: [Value, string][]; value: Value; onPick: (value: Value) => void }) {
  return (
    <p className={p.switch} role="group" aria-label={label}>
      <span aria-hidden="true">{label}</span>
      {options.map(([key, name]) => (
        <button key={key} type="button" aria-pressed={value === key} onClick={() => onPick(key)}>
          {name}
        </button>
      ))}
    </p>
  );
}

const Summary = ({ version }: { version: Version }) => {
  const { sections, line } = versions[version];
  return (
    <>
      <p>
        <strong>
          {lines(count(sections, 'New'))} new, {lines(count(sections, 'Changed'))} changed.
        </strong>{' '}
        {line} The parts that are new for accounts are marked.
      </p>
      <ul className={p.jumps}>
        {sections
          .filter((section) => section.lines.some((one) => one.mark))
          .map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.heading}</a>
              {section.isNew && ' (new section)'}
            </li>
          ))}
      </ul>
    </>
  );
};

export function PrivacyPolicy({ version: first = 'profile', marked: start = false }: { version?: Version; marked?: boolean }) {
  const [version, setVersion] = useState<Version>(first);
  const [marked, setMarked] = useState(start);
  const { sections } = versions[version];
  const [intro, ...rest] = sections[0].id === 'intro' ? sections : [null, ...sections];
  return (
    <ShellV2 currentPath="/privacy/">
      <PageHead
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy', href: '/privacy/' },
        ]}
        title="Privacy *Policy*"
        lead="Effective date: none. This is a draft."
      />
      <article className={`container ${l.body}`}>
        <aside className={p.panel} aria-label="About this draft">
          <p>
            <strong>This whole page is a draft.</strong> Our current policy is at{' '}
            <a href="https://www.merakispainc.com/privacy/" target="_blank" rel="noopener">
              merakispainc.com/privacy/
            </a>
            .
          </p>
          <Switch
            label="Account"
            options={[
              ['phone', versions.phone.name],
              ['profile', versions.profile.name],
            ]}
            value={version}
            onPick={setVersion}
          />
          <Switch
            label="Show"
            options={[
              ['read', 'Read it'],
              ['new', 'What’s new'],
            ]}
            value={marked ? 'new' : 'read'}
            onPick={(value) => setMarked(value === 'new')}
          />
          <Summary version={version} />
        </aside>
        <div className={`${l.text} ${p.text}`}>
          {intro && <Lines lines={intro.lines} marked={marked} />}
          {rest.map(
            (section) =>
              section && (
                <section key={section.id} className={p.section}>
                  <h2 id={section.id}>
                    {section.heading}{' '}
                    {marked && section.isNew && (
                      <b className={p.mark} data-mark="New">
                        New
                      </b>
                    )}
                  </h2>
                  <Lines lines={section.lines} marked={marked} />
                </section>
              ),
          )}
        </div>
      </article>
    </ShellV2>
  );
}

const Place = ({ name, note, children }: { name: string; note: string; children: ReactNode }) => (
  <Frame name={name} note={note}>
    {children}
  </Frame>
);
export const PolicyPlaces = () => (
  <Board title="Where the policy appears" lead="One short link, next to each thing we ask for. It opens the policy, so nobody has to look for it." legend={false}>
    <Frames>
      <Place name="Signing in, both versions" note="Under the mobile number, before a code is sent">
        <StillLogin />
      </Place>
      <Place name="Version 2, start" note="Before the first question">
        <StillStart />
      </Place>
      <Place name="Version 2, step 1" note="Beside the first details">
        <StillStep step="you" />
      </Place>
      <Place name="Version 2, step 5" note="Beside Instagram and Facebook">
        <StillStep step="social" />
      </Place>
      <Place name="Version 2, step 8" note="Beside news and offers">
        <StillStep step="contact" />
      </Place>
    </Frames>
  </Board>
);
