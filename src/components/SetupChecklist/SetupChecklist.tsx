import { useEffect, useId, useMemo, useState } from 'react';
import type { ChecklistSection, ChecklistStatus, Owner } from '../../data/setupChecklist';
import { Accent } from '../../lib/Accent';
import { Chip } from '../Chip/Chip';
import { Tag } from '../Tag/Tag';
import styles from './SetupChecklist.module.css';

export interface SetupChecklistProps {
  sections: ChecklistSection[];
  /** Start filtered to one owner, e.g. "Meraki" for the client's own to-dos. */
  initialOwner?: Owner | 'All';
  /** Hide the owner filter (for print or a single-owner view). */
  showFilter?: boolean;
  /** Remember ticked items in this browser under this key. */
  storageKey?: string;
}

const statusLabel: Record<ChecklistStatus, string> = {
  done: 'Done',
  'in-progress': 'In progress',
  waiting: 'Waiting',
  todo: 'To do',
};

const owners: (Owner | 'All')[] = ['All', 'Meraki', 'Justin', 'Together'];

/**
 * An ordered, phase-by-phase setup checklist. Steps keep their numbers when
 * filtered so everyone can refer to "step 12" in conversation.
 */
export function SetupChecklist({ sections, initialOwner = 'All', showFilter = true, storageKey }: SetupChecklistProps) {
  const baseId = useId();
  const [owner, setOwner] = useState<Owner | 'All'>(initialOwner);
  const [checked, setChecked] = useState<Set<string>>(
    () => new Set(sections.flatMap((s) => s.items.filter((i) => i.status === 'done').map((i) => i.id))),
  );

  useEffect(() => {
    if (!storageKey) return;
    const saved = window.localStorage.getItem(storageKey);
    if (saved) setChecked(new Set(JSON.parse(saved) as string[]));
  }, [storageKey]);

  const toggle = (id: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      if (storageKey) window.localStorage.setItem(storageKey, JSON.stringify([...next]));
      return next;
    });

  // Stable step numbers across the whole list.
  const numbered = useMemo(() => {
    let n = 0;
    return sections.map((s) => ({ ...s, items: s.items.map((i) => ({ ...i, step: ++n })) }));
  }, [sections]);

  const all = numbered.flatMap((s) => s.items);
  const scope = owner === 'All' ? all : all.filter((i) => i.owner === owner);
  const doneCount = scope.filter((i) => checked.has(i.id)).length;
  const pct = scope.length ? Math.round((doneCount / scope.length) * 100) : 0;

  return (
    <div className={styles.checklist}>
      <div className={styles.toolbar}>
        <div className={styles.progress}>
          <p className={styles.progressLabel} id={`${baseId}-progress`}>
            <strong>
              {doneCount} of {scope.length}
            </strong>{' '}
            {owner === 'All' ? 'steps complete' : `${owner === 'Together' ? 'shared' : `${owner}’s`} steps complete`}
          </p>
          <progress className={styles.bar} max={scope.length} value={doneCount} aria-labelledby={`${baseId}-progress`}>
            {pct}%
          </progress>
        </div>
        {showFilter && (
          <div role="group" aria-label="Show steps for" className={styles.filters}>
            {owners.map((o) => (
              <Chip key={o} selected={owner === o} onClick={() => setOwner(o)}>
                {o === 'All' ? 'Everything' : o}
              </Chip>
            ))}
          </div>
        )}
      </div>

      {numbered.map((section, si) => {
        const items = owner === 'All' ? section.items : section.items.filter((i) => i.owner === owner);
        if (!items.length) return null;
        const sectionDone = items.filter((i) => checked.has(i.id)).length;
        const headingId = `${baseId}-${section.id}`;
        return (
          <section key={section.id} className={styles.section} aria-labelledby={headingId}>
            <header className={styles.sectionHead}>
              <span className={styles.phase}>Phase {si + 1}</span>
              <h2 id={headingId} className={styles.sectionTitle}>
                <Accent text={section.title} />
              </h2>
              <p className={styles.summary}>{section.summary}</p>
              <p className={styles.sectionCount}>
                {sectionDone}/{items.length} done
              </p>
            </header>
            <ol className={styles.items}>
              {items.map((item) => {
                const isDone = checked.has(item.id);
                const inputId = `${baseId}-${item.id}`;
                return (
                  <li key={item.id} value={item.step} className={`${styles.item} ${isDone ? styles.done : ''}`}>
                    <input
                      id={inputId}
                      type="checkbox"
                      className={styles.box}
                      checked={isDone}
                      onChange={() => toggle(item.id)}
                      aria-describedby={`${inputId}-detail`}
                    />
                    <div className={styles.body}>
                      <label htmlFor={inputId} className={styles.title}>
                        <span className={styles.step}>{item.step}.</span> {item.title}
                      </label>
                      <p id={`${inputId}-detail`} className={styles.detail}>
                        {item.detail}
                      </p>
                      {item.how && (
                        <p className={styles.how}>
                          <span className={styles.howLabel}>How</span>
                          {item.how}
                        </p>
                      )}
                      <div className={styles.meta}>
                        <Tag tone={item.owner === 'Meraki' ? 'inverse' : 'tint'}>{item.owner}</Tag>
                        <Tag tone="outline">{isDone ? 'Done' : statusLabel[item.status]}</Tag>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
