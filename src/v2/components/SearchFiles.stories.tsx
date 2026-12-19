import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { AI_CRAWLER_POLICY, AI_CRAWLERS, CLARITY_ID, GA4_ID, PRODUCTION_ORIGIN } from '../../config/launch.mjs';
import { GET as robotsTxt } from '../../pages/robots.txt';
import lynnfieldCopy from './samples/lynnfield-copy.dec11.md?raw';
import legacySitemap from '../../../public/sitemap-legacy.xml?raw';
import vercel from '../../../vercel.json';

/**
 * What the site tells search engines and AI assistants, and what it loads to
 * measure visits. None of it changes what a visitor sees.
 *
 * - robots.txt is built by src/pages/robots.txt.ts from the settings in
 *   src/config/launch.mjs; the story below runs that same code, so it always
 *   shows the current file.
 * - Every public page has a Markdown copy at the same address ending in .md,
 *   made after each build from the page itself (src/integrations/agent-pages.mjs).
 *   The story shows the start of one copy as it was built on Dec 11, 2026.
 * - Measurement: GA4 only. Microsoft Clarity was paused on Dec 11, 2026.
 * - Old addresses (Dec 19, 2026): the Wix-era addresses Google still showed now
 *   reach their new page in one redirect, and public/sitemap-legacy.xml (temporary,
 *   until about Jan 30, 2027) asks Google to recrawl them. Read from vercel.json
 *   and that file, so the story stays true if either changes.
 */
const meta = {
  title: 'Components/Site components/Files for search and AI',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const frame: CSSProperties = { maxWidth: 820, fontFamily: 'system-ui, sans-serif', color: '#12343b', lineHeight: 1.5 };
const file: CSSProperties = {
  margin: '0.75rem 0 1rem',
  padding: '1rem 1.25rem',
  background: '#f4f8f7',
  border: '1px solid #d5e3e2',
  borderRadius: 8,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 14,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
};
const label: CSSProperties = { marginTop: '1.25rem', fontSize: 13, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#4b6b70' };
const table: CSSProperties = { width: '100%', borderCollapse: 'collapse', margin: '0.5rem 0 1rem', fontSize: 15 };
const cell: CSSProperties = { padding: '0.5rem 0.75rem', borderTop: '1px solid #d5e3e2', textAlign: 'left', verticalAlign: 'top' };

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={frame}>
      <h2 style={{ margin: '0 0 0.5rem', fontSize: 22 }}>{title}</h2>
      {children}
    </div>
  );
}

/** The robots.txt the live site serves, from the same code. */
function Robots() {
  const [text, setText] = useState('');
  useEffect(() => {
    // The route only reads `site`; the rest of Astro's context is not used.
    void (robotsTxt as unknown as (ctx: { site: URL }) => Response)({ site: new URL(PRODUCTION_ORIGIN) })
      .text()
      .then(setText);
  }, []);
  return (
    <Frame title="robots.txt: AI crawlers are allowed (Dec 11)">
      <p>
        Search engines and AI assistants may read every page. The owner’s decision on Dec 11, 2026 was to allow AI crawlers, so the site can be found and quoted in AI
        answers. The setting is <code>AI_CRAWLER_POLICY = '{AI_CRAWLER_POLICY}'</code>; set to <code>'block'</code>, the file would turn away these {AI_CRAWLERS.length}{' '}
        crawlers: {AI_CRAWLERS.join(', ')}.
      </p>
      <div style={label}>{PRODUCTION_ORIGIN}/robots.txt</div>
      <pre style={file}>{text || 'Loading…'}</pre>
    </Frame>
  );
}

/** The start of the Lynnfield page’s Markdown copy. */
function AgentCopy() {
  return (
    <Frame title="A page as an AI assistant reads it (Dec 11)">
      <p>
        Each public page has a plain-text copy beside it, made from the page itself on every build. The page’s head points to it, so assistants and search agents can find it.
        Below is the start of the Lynnfield page’s copy, as built on Dec 11, 2026. The menu, footer and pictures are left out; the text, prices, hours and links are the page’s own.
      </p>
      <div style={label}>In the page’s head</div>
      <pre style={file}>{`<link rel="alternate" type="text/markdown" href="${PRODUCTION_ORIGIN}/locations/lynnfield.md">`}</pre>
      <div style={label}>{PRODUCTION_ORIGIN}/locations/lynnfield.md (start)</div>
      <pre style={file}>{lynnfieldCopy.trim()}</pre>
    </Frame>
  );
}

/** What the site loads to measure visits, from the launch settings. */
function Tracking() {
  const rows: [string, boolean, string][] = [
    ['Google Analytics (GA4)', Boolean(GA4_ID), 'Counts visits and the book and phone clicks. Production site only.'],
    ['Microsoft Clarity (session recordings)', Boolean(CLARITY_ID), 'Paused Dec 11, 2026 for legal risk. It stays off until there is a consent setup and the go-ahead.'],
    ['Meta or TikTok pixels', false, 'Not on the site. Not added without a consent setup.'],
  ];
  return (
    <Frame title="What the site loads to measure visits (Dec 11)">
      <p>The first two rows are read from the launch settings, so they stay true if a setting changes.</p>
      <table style={table}>
        <thead>
          <tr>
            <th style={cell}>Tool</th>
            <th style={cell}>On the site</th>
            <th style={cell}>Why</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, on, why]) => (
            <tr key={name}>
              <td style={cell}>{name}</td>
              <td style={{ ...cell, fontWeight: 600 }}>{on ? 'On' : 'Off'}</td>
              <td style={cell}>{why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

/** The old addresses in the temporary sitemap, each with the page it now lands on, from vercel.json. */
function OldAddresses() {
  const redirects = (vercel as { redirects: { source: string; destination: string; statusCode?: number }[] }).redirects;
  const landing = (path: string) => {
    const exact = redirects.find((r) => r.source === path);
    if (exact) return exact.destination;
    const wild = redirects.find((r) => !('has' in r) && r.source !== '/:path*' && r.source.endsWith('/:path*') && path.startsWith(r.source.slice(0, -'/:path*'.length) + '/'));
    return wild ? wild.destination : `${path}/`;
  };
  const paths = [...legacySitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const reviews = redirects.filter((r) => r.source.startsWith('/review/') && r.source.endsWith('/'));
  return (
    <Frame title="Old addresses: one redirect each (Dec 19)">
      <p>
        After the switch from Wix, Google still showed {paths.length} old addresses in its results; the two we checked (/nails and /contact) it last visited before the switch.
        Most took two redirects to reach their new page: first Vercel added a slash, then the redirect ran. Now Vercel reads the redirects first, so each old address lands in one step. A temporary list of them, linked
        from robots.txt, asks Google to visit them again and see where they go. The list comes out around Jan 30, 2027.
      </p>
      <table style={table}>
        <thead>
          <tr>
            <th style={cell}>Old address</th>
            <th style={cell}>Lands on</th>
            <th style={cell}>Redirects</th>
          </tr>
        </thead>
        <tbody>
          {paths.map((path) => (
            <tr key={path}>
              <td style={cell}>
                <code>{path}</code>
              </td>
              <td style={cell}>
                <code>{landing(path)}</code>
              </td>
              <td style={cell}>1</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The review shortcuts take one step too, with or without the slash: {reviews.map((r) => r.source).join(' and ')} go straight to that salon’s Google review form. They have
        been live since launch.
      </p>
      <div style={label}>{PRODUCTION_ORIGIN}/sitemap-legacy.xml</div>
      <pre style={file}>{legacySitemap.trim()}</pre>
    </Frame>
  );
}

export const OldAddressesDec19: Story = { name: 'Old addresses: one redirect each (Dec 19)', tags: ['in-review'], render: () => <OldAddresses /> };
export const RobotsDec11: Story = { name: 'robots.txt · AI crawlers allowed (Dec 11)', tags: ['completed'], render: () => <Robots /> };
export const AgentCopyDec11: Story = { name: 'A page as an AI assistant reads it (Dec 11)', tags: ['completed'], render: () => <AgentCopy /> };
export const TrackingDec11: Story = { name: 'What loads to measure visits: Clarity paused (Dec 11)', tags: ['completed'], render: () => <Tracking /> };
