/**
 * Tables for the Marketing/Overview page, drawn from the kit's own data so the
 * page cannot disagree with the components.
 */
import type { CSSProperties } from 'react';
import { formats, sizeLabel, type Format } from './data/formats';
import { channelTags, trackedLinks, utmUrl } from './data/utm';

const table: CSSProperties = { width: '100%', borderCollapse: 'collapse', margin: '16px 0 24px', fontSize: 14, lineHeight: 1.5 };
const th: CSSProperties = { padding: '8px 12px 8px 0', textAlign: 'left', verticalAlign: 'bottom', borderBottom: '2px solid #d0e0e4' };
const td: CSSProperties = { padding: '10px 12px 10px 0', verticalAlign: 'top', borderBottom: '1px solid #d0e0e4' };
const code: CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', fontSize: 12.5, overflowWrap: 'anywhere' };

const sentence = (s?: string) => (s && !s.endsWith('.') ? `${s}.` : (s ?? ''));
const tag: CSSProperties = { ...code, whiteSpace: 'nowrap', overflowWrap: 'normal' };

const safeNote = (f: Format) => {
  if (!('safe' in f) || !f.safe) return 'None';
  const { top, right, bottom, left } = f.safe;
  return [top && `top ${top}`, bottom && `bottom ${bottom}`, right && `right ${right}`, left && `left ${left}`].filter(Boolean).join(', ') + ' px';
};

/** Every artboard size in the kit, from data/formats.ts. */
export function FormatsTable() {
  return (
    <table style={table}>
      <thead>
        <tr>
          <th style={th}>Format</th>
          <th style={th}>Size</th>
          <th style={th}>Where it runs</th>
          <th style={th}>Keep clear</th>
        </tr>
      </thead>
      <tbody>
        {(Object.values(formats) as Format[]).map((f) => (
          <tr key={f.key}>
            <td style={td}>
              <strong>{f.name}</strong>
            </td>
            <td style={{ ...td, whiteSpace: 'nowrap' }}>{sizeLabel(f)}</td>
            <td style={td}>
              {[f.channel, f.use, f.note].filter(Boolean).map(sentence).join(' ')}
            </td>
            <td style={{ ...td, whiteSpace: 'nowrap' }}>{safeNote(f)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** One tagged example per channel, built with the same helper the creatives use. */
export function UtmTable({ campaign = 'hydrafacial-lynnfield', path = '/book/?location=lynnfield&service=hydrafacials' }: { campaign?: string; path?: string }) {
  return (
    <table style={table}>
      <thead>
        <tr>
          <th style={th}>Channel</th>
          <th style={th}>utm_source</th>
          <th style={th}>utm_medium</th>
          <th style={th}>Example link</th>
        </tr>
      </thead>
      <tbody>
        {channelTags.map((c) => (
          <tr key={c.channel}>
            <td style={td}>
              <strong>{c.channel}</strong>
              {c.note && <div style={{ color: '#536970', fontSize: 13 }}>{c.note}</div>}
            </td>
            <td style={td}>
              <code style={tag}>{c.source}</code>
            </td>
            <td style={td}>
              <code style={tag}>{c.medium}</code>
            </td>
            <td style={td}>
              <code style={code}>{utmUrl(path, { source: c.source, medium: c.medium, campaign, content: c.content })}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The exact links for every place Meraki controls (data/utm.ts, trackedLinks), to copy as they are. */
export function TrackedLinksTable() {
  return (
    <table style={table}>
      <thead>
        <tr>
          <th style={th}>Where</th>
          <th style={th}>Link to paste</th>
        </tr>
      </thead>
      <tbody>
        {trackedLinks.map((l) => (
          <tr key={l.place}>
            <td style={{ ...td, width: '32%' }}>
              <strong>{l.place}</strong>
              {l.note && <div style={{ color: '#536970', fontSize: 13 }}>{sentence(l.note)}</div>}
            </td>
            <td style={td}>{l.url ? <code style={code}>{l.url}</code> : <span style={{ color: '#536970' }}>No tags</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
