import { useEffect, useState, type CSSProperties } from 'react';
import { images } from '../data/images';
import { asset } from '../lib/asset';

/* Reads token values from the live stylesheet so docs never drift from tokens.css. */
function useToken(name: string) {
  const [value, setValue] = useState('');
  useEffect(() => {
    setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
  }, [name]);
  return value;
}

function luminance(hex: string) {
  const h = hex.replace('#', '');
  if (h.length !== 6) return 0;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const grid: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16, margin: '24px 0' };
const mono: CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12 };

export function Swatch({ token, label, usage }: { token: string; label: string; usage: string }) {
  const value = useToken(token);
  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden', background: '#fff' }}>
      <div style={{ height: 88, background: `var(${token})`, borderBottom: '1px solid var(--border)' }} />
      <div style={{ padding: 12, fontSize: 13, lineHeight: 1.5 }}>
        <strong style={{ display: 'block' }}>{label}</strong>
        <span style={mono}>{token}</span>
        <br />
        <span style={mono}>{value.toUpperCase()}</span>
        <p style={{ marginTop: 6, color: 'var(--text-muted)' }}>{usage}</p>
      </div>
    </div>
  );
}

export function SwatchGrid({ items }: { items: { token: string; label: string; usage: string }[] }) {
  return (
    <div style={grid}>
      {items.map((i) => (
        <Swatch key={i.token} {...i} />
      ))}
    </div>
  );
}

function ContrastRow({ fg, bg, label }: { fg: string; bg: string; label: string }) {
  const f = useToken(fg);
  const b = useToken(bg);
  const ratio = f && b ? contrast(f, b) : 0;
  const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large / UI' : 'Fail';
  const pass = ratio >= 4.5;
  return (
    <tr>
      <td style={{ padding: 8 }}>
        <span style={{ display: 'inline-block', padding: '6px 12px', borderRadius: 6, background: `var(${bg})`, color: `var(${fg})`, border: '1px solid var(--border)', fontWeight: 600 }}>
          Aa {label}
        </span>
      </td>
      <td style={{ ...mono, padding: 8 }}>
        {fg} on {bg}
      </td>
      <td style={{ padding: 8, fontWeight: 700 }}>{ratio ? ratio.toFixed(2) : '…'}:1</td>
      <td style={{ padding: 8, color: pass ? 'var(--color-deep-700)' : '#9b1c1c', fontWeight: 600 }}>{level}</td>
    </tr>
  );
}

export function ContrastTable({ pairs }: { pairs: { fg: string; bg: string; label: string }[] }) {
  return (
    <table style={{ borderCollapse: 'collapse', margin: '24px 0', fontSize: 14 }}>
      <thead>
        <tr style={{ textAlign: 'left' }}>
          <th style={{ padding: 8 }}>Sample</th>
          <th style={{ padding: 8 }}>Tokens</th>
          <th style={{ padding: 8 }}>Ratio</th>
          <th style={{ padding: 8 }}>WCAG 2.2</th>
        </tr>
      </thead>
      <tbody>
        {pairs.map((p) => (
          <ContrastRow key={p.fg + p.bg} {...p} />
        ))}
      </tbody>
    </table>
  );
}

const scale = [
  { token: '--text-display', label: 'Display', sample: 'Make it *yours.*', weight: 600, tracking: 'var(--tracking-display)', leading: 'var(--leading-tight)' },
  { token: '--text-h1', label: 'Heading 1', sample: 'Every service, *one place.*', weight: 600, tracking: 'var(--tracking-display)', leading: 'var(--leading-heading)' },
  { token: '--text-h2', label: 'Heading 2', sample: 'More than *nails.*', weight: 600, tracking: 'var(--tracking-heading)', leading: 'var(--leading-heading)' },
  { token: '--text-h3', label: 'Heading 3', sample: 'Classic Lash Set', weight: 600, tracking: 'var(--tracking-heading)', leading: 'var(--leading-heading)' },
  { token: '--text-h4', label: 'Heading 4', sample: 'Pick a location and provider', weight: 600, tracking: '-0.02em', leading: 1.3 },
  { token: '--text-lead', label: 'Lead', sample: 'Nails, lashes, brows, facials and waxing, with the price and time up front.', weight: 400, tracking: 'normal', leading: 1.55 },
  { token: '--text-body', label: 'Body', sample: 'The base price covers the service as listed. Add-ons are confirmed before your provider starts.', weight: 400, tracking: 'normal', leading: 'var(--leading-body)' },
  { token: '--text-small', label: 'Small', sample: 'Menu snapshot from October 28, 2026.', weight: 400, tracking: 'normal', leading: 1.55 },
  { token: '--text-caption', label: 'Caption / Eyebrow', sample: 'LYNNFIELD & NEWBURYPORT', weight: 700, tracking: 'var(--tracking-eyebrow)', leading: 1.4 },
];

const renderAccent = (s: string) =>
  s.split(/(\*[^*]+\*)/g).filter(Boolean).map((p, i) =>
    p.startsWith('*') ? (
      <em key={i} style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontStyle: 'italic', letterSpacing: '-0.02em' }}>
        {p.slice(1, -1)}
      </em>
    ) : (
      <span key={i}>{p}</span>
    ),
  );

export function TypeScale() {
  return (
    <div style={{ margin: '24px 0' }}>
      {scale.map((s) => (
        <div key={s.token} style={{ display: 'grid', gridTemplateColumns: '170px 1fr', gap: 24, padding: '20px 0', borderTop: '1px solid var(--border)', alignItems: 'baseline' }}>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>
            <strong>{s.label}</strong>
            <br />
            <span style={mono}>{s.token}</span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: `var(${s.token})`,
              fontWeight: s.weight,
              letterSpacing: s.tracking,
              lineHeight: s.leading,
              textTransform: s.label.startsWith('Caption') ? 'uppercase' : undefined,
            }}
          >
            {renderAccent(s.sample)}
          </div>
        </div>
      ))}
    </div>
  );
}

export function FontSpecimen({ family, name, note, italic }: { family: string; name: string; note: string; italic?: boolean }) {
  return (
    <div style={{ padding: 24, background: 'var(--surface-tint)', margin: '16px 0' }}>
      <div style={{ fontFamily: family, fontStyle: italic ? 'italic' : 'normal', fontSize: 56, lineHeight: 1.05, letterSpacing: italic ? '-0.02em' : '-0.04em', fontWeight: italic ? 400 : 600 }}>
        {name}
      </div>
      <div style={{ fontFamily: family, fontStyle: italic ? 'italic' : 'normal', fontSize: 22, marginTop: 12 }}>
        Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm 0123456789 $ & ?
      </div>
      <p style={{ marginTop: 12, fontSize: 14, color: 'var(--text-muted)' }}>{note}</p>
    </div>
  );
}

export function SpacingScale() {
  const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  return (
    <div style={{ margin: '24px 0' }}>
      {steps.map((n) => {
        const token = `--space-${n}`;
        return <SpaceRow key={n} token={token} />;
      })}
    </div>
  );
}

function SpaceRow({ token }: { token: string }) {
  const value = useToken(token);
  return (
    // The label columns give way on a phone so the widest bar (--space-10, 128px) still fits; from a tablet up they are 120px and 90px as before.
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(84px, 120px) minmax(48px, 90px) minmax(128px, 1fr)', gap: 16, alignItems: 'center', padding: '6px 0' }}>
      <span style={mono}>{token}</span>
      <span style={mono}>{value}</span>
      <span style={{ height: 16, width: `var(${token})`, background: 'var(--surface-brand)', borderRadius: 2 }} />
    </div>
  );
}

export function RadiusScale() {
  const items = ['--radius-sm', '--radius-md', '--radius-lg', '--radius-pill'];
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', margin: '24px 0' }}>
      {items.map((t) => (
        <div key={t} style={{ textAlign: 'center' }}>
          <div style={{ width: 120, height: 72, background: 'var(--surface-tint)', border: '2px solid var(--border-strong)', borderRadius: `var(${t})` }} />
          <div style={{ ...mono, marginTop: 8 }}>{t}</div>
        </div>
      ))}
    </div>
  );
}

export function LogoGrid() {
  const logos = [
    { src: asset('/brand/meraki-swan-teal.svg'), name: 'Swan — aqua', file: 'meraki-swan-teal.svg', bg: '#fff' },
    { src: asset('/brand/meraki-wordmark-teal.svg'), name: 'Wordmark — aqua', file: 'meraki-wordmark-teal.svg', bg: '#fff' },
    { src: asset('/brand/meraki-stacked.svg'), name: 'Stacked lockup (supplied)', file: 'meraki-stacked.svg', bg: '#fff' },
    { src: asset('/brand/meraki-isolated.svg'), name: 'Isolated wordmark (supplied)', file: 'meraki-isolated.svg', bg: '#fff' },
    { src: asset('/brand/meraki-swan-teal.svg'), name: 'Swan on ink', file: 'meraki-swan-teal.svg', bg: 'var(--surface-inverse)' },
    { src: asset('/brand/meraki-wordmark-teal.svg'), name: 'Wordmark on ink', file: 'meraki-wordmark-teal.svg', bg: 'var(--surface-inverse)' },
  ];
  return (
    <div style={grid}>
      {logos.map((l) => (
        <figure key={l.name} style={{ margin: 0, border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ background: l.bg, height: 140, display: 'grid', placeItems: 'center', padding: 20 }}>
            <img src={l.src} alt={l.name} style={{ maxHeight: 100, width: 'auto' }} />
          </div>
          <figcaption style={{ padding: 12, fontSize: 13 }}>
            <strong>{l.name}</strong>
            <br />
            <a href={l.src} download style={mono}>
              {l.file}
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ImageLibrary() {
  return (
    <div style={{ ...grid, gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
      {Object.entries(images).map(([key, img]) => (
        <figure key={key} style={{ margin: 0 }}>
          <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }} />
          <figcaption style={{ fontSize: 12, lineHeight: 1.5, marginTop: 8 }}>
            <span style={mono}>images.{key}</span>
            <br />
            <span style={{ color: 'var(--text-muted)' }}>{img.description ?? img.alt}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
