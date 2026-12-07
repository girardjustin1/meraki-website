import { useEffect, useState } from 'react';
import { Cta } from './Doc';
import s from './screenIndex.module.css';

interface Entry {
  id: string;
  title: string;
  name: string;
  type: 'story' | 'docs';
}

interface Group {
  title: string;
  label: string;
  entries: Entry[];
}

/** Storybook's own list of every page and story, served beside the preview frame. */
const loadIndex = async (): Promise<Entry[]> => {
  const response = await fetch('./index.json');
  if (!response.ok) throw new Error(String(response.status));
  const data = (await response.json()) as { entries: Record<string, Entry> };
  return Object.values(data.entries);
};

const isPhone = (name: string) => /mobile|phone/i.test(name);

/**
 * Every story under one sidebar folder, grouped by page, each a link. It reads
 * Storybook's index when the page opens, so it lists what exists today: a new
 * story appears here without anyone editing this page.
 *
 * `notes` adds a line under a group, keyed by the group's name in the sidebar.
 * `skip` leaves out one folder inside `prefix`.
 */
export function ScreenIndex({ prefix, skip, notes = {} }: { prefix: string; skip?: string; notes?: Record<string, string> }) {
  const [groups, setGroups] = useState<Group[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    loadIndex()
      .then((entries) => {
        if (!live) return;
        const found = new Map<string, Group>();
        for (const entry of entries) {
          if (entry.type !== 'story' || !(entry.title === prefix || entry.title.startsWith(`${prefix}/`))) continue;
          if (skip && (entry.title === skip || entry.title.startsWith(`${skip}/`))) continue;
          const label = entry.title === prefix ? prefix.split('/').slice(-1)[0] : entry.title.slice(prefix.length + 1).replace(/\//g, ' › ');
          if (!found.has(entry.title)) found.set(entry.title, { title: entry.title, label, entries: [] });
          found.get(entry.title)?.entries.push(entry);
        }
        setGroups([...found.values()]);
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [prefix, skip]);

  if (failed) return <p className={`sb-unstyled ${s.state}`}>The list could not be loaded. Open the folder in the sidebar instead.</p>;
  if (!groups) return <p className={`sb-unstyled ${s.state}`}>Loading the list of pages…</p>;
  if (!groups.length) return <p className={`sb-unstyled ${s.state}`}>Nothing is published in this folder yet.</p>;

  return (
    <div className={`sb-unstyled ${s.index}`}>
      {groups.map((group) => {
        const desktop = group.entries.filter((e) => !isPhone(e.name));
        const phone = group.entries.filter((e) => isPhone(e.name));
        return (
          <section key={group.title} className={s.group}>
            <div className={s.head}>
              <h3 className={s.name}>{group.label}</h3>
              <span className={s.count}>
                {group.entries.length} {group.entries.length === 1 ? 'view' : 'views'}
              </span>
            </div>
            {notes[group.label] && <p className={s.note}>{notes[group.label]}</p>}
            <ul className={s.links}>
              {desktop.map((e) => (
                <li key={e.id}>
                  <Cta href={`./?path=/story/${e.id}`}>{e.name}</Cta>
                </li>
              ))}
            </ul>
            {phone.length > 0 && (
              <>
                <div className={s.sub}>On a phone</div>
                <ul className={s.links}>
                  {phone.map((e) => (
                    <li key={e.id}>
                      <Cta href={`./?path=/story/${e.id}`}>{e.name}</Cta>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
