// @ts-check
/**
 * Agent-readable pages (Dec 11, 2026). After the build, every public page gets a
 * Markdown copy next to its HTML (/locations/lynnfield/ → /locations/lynnfield.md),
 * converted from the page's own rendered <main>, so it says exactly what the page
 * says and nothing is written by hand. Then:
 *   - each page's <head> gets <link rel="alternate" type="text/markdown"> to its copy;
 *   - /llms-full.txt holds every copy in one file;
 *   - /llms.txt links to the copies, and to /llms-full.txt;
 *   - scripts/check-agent-pages.mjs compares every copy with its page (prices,
 *     times, phone numbers, emails, and which salon offers what), and the build
 *     fails on any difference.
 *
 * A page is public when it is in the sitemap (the `include` test from
 * astro.config.mjs), its canonical is itself, and, in the production build, it is
 * not noindex. The site's header, menus and footer are left out of the copies.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import rehypeParse from 'rehype-parse';
import rehypeRemark from 'rehype-remark';
import remarkGfm from 'remark-gfm';
import remarkStringify from 'remark-stringify';
import { unified } from 'unified';
import { checkAgentPages } from '../../scripts/check-agent-pages.mjs';

/** Elements that are never part of the text a visitor reads. */
const DROP = new Set(['script', 'style', 'noscript', 'template', 'svg', 'img', 'picture', 'video', 'audio', 'iframe', 'canvas', 'button', 'dialog', 'form', 'input', 'select', 'textarea', 'map']);

/** @param {any} node */
const isHidden = (node) => {
  const p = node.properties ?? {};
  return p.hidden !== undefined && p.hidden !== false ? true : p.ariaHidden === 'true' || p.ariaHidden === true;
};

/** @param {any} node @param {(n: any) => boolean} test @returns {any} */
const find = (node, test) => {
  if (test(node)) return node;
  for (const child of node.children ?? []) {
    const hit = find(child, test);
    if (hit) return hit;
  }
  return null;
};

/** @param {any} node @param {(n: any) => boolean} test @param {any[]} [out] */
const findAll = (node, test, out = []) => {
  if (test(node)) out.push(node);
  for (const child of node.children ?? []) findAll(child, test, out);
  return out;
};

/** Plain text of a hast node. @param {any} node @returns {string} */
const textOf = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join(''));

/**
 * Strip what a reader never sees, unwrap the decorative accent inside headings,
 * and make links absolute so they work outside the site.
 * @param {any} node @param {string} origin @param {boolean} inHeading
 */
const clean = (node, origin, inHeading = false) => {
  if (!node.children) return;
  const heading = inHeading || /^h[1-6]$/.test(node.tagName ?? '');
  // Side-by-side elements with nothing between them (a label and its value, styled as two lines) get a
  // space, or their words would run together ("Manicuresfrom $25").
  node.children = node.children.flatMap((/** @type {any} */ child, /** @type {number} */ i, /** @type {any[]} */ all) =>
    child.type === 'element' && all[i - 1]?.type === 'element' ? [{ type: 'text', value: ' ' }, child] : [child],
  );
  node.children = node.children.flatMap((/** @type {any} */ child) => {
    if (child.type === 'comment') return [];
    if (child.type !== 'element') return [child];
    if (DROP.has(child.tagName) || isHidden(child)) return [];
    // A picture made of characters, such as a star rating, reads as its label, the way a screen reader says it.
    if (child.properties?.role === 'img') return child.properties.ariaLabel ? [{ type: 'text', value: String(child.properties.ariaLabel) }] : [];
    clean(child, origin, heading);
    if (heading && ['em', 'i', 'strong', 'b', 'span'].includes(child.tagName)) return child.children;
    // A "View more" toggle is a control, not content; any other summary is a question, so it reads as a heading.
    if (child.tagName === 'summary') {
      if (/\b(view|show|see|read) (more|less)\b/i.test(textOf(child))) return [];
      clean(child, origin, true);
      return [{ ...child, tagName: 'h3' }];
    }
    if (child.tagName === 'a') {
      const href = String(child.properties?.href ?? '');
      if (!textOf(child).trim()) return [];
      if (href.startsWith('/')) child.properties.href = new URL(href, origin).toString();
      if (href.startsWith('#')) return child.children;
    }
    return [child];
  });
};

/**
 * Some lists are drawn twice, once for wide screens and once inside a phone-only "View more"; a reader sees
 * one of them. Keep the first. @param {any} root
 */
const dropRepeatedLists = (root) => {
  const seen = new Set();
  const walk = (/** @type {any} */ node) => {
    if (!node.children) return;
    node.children = node.children.filter((/** @type {any} */ child) => {
      if (child.tagName === 'ul' || child.tagName === 'ol') {
        const key = textOf(child).replace(/\s+/g, ' ').trim();
        if (seen.has(key)) return false;
        seen.add(key);
      }
      walk(child);
      return true;
    });
  };
  walk(root);
};

/** @param {any} tree @param {string} name */
const meta = (tree, name) => find(tree, (n) => n.tagName === 'meta' && n.properties?.name === name)?.properties?.content;

/** /locations/lynnfield/ → locations/lynnfield.md; / → index.md. @param {string} path */
export const mdPathFor = (path) => (path === '/' ? 'index.md' : `${path.replace(/^\/|\/$/g, '')}.md`);

/** Reading order for /llms-full.txt. @param {string} path */
const rank = (path) => {
  const order = ['/', '/locations/', '/services/', '/plan-your-visit/', '/before-you-book/', '/policies/', '/faqs/', '/gift-cards/', '/about/', '/careers/', '/journal/', '/sitemap/', '/privacy/', '/terms/'];
  const i = order.findIndex((p) => (p === '/' ? path === '/' : path.startsWith(p)));
  return i === -1 ? order.length : i;
};

/**
 * @param {{ include: (path: string) => boolean, production: boolean }} options
 * @returns {import('astro').AstroIntegration}
 */
export default function agentPages({ include, production }) {
  let site = '';
  let base = '/';
  return {
    name: 'agent-pages',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site ?? '';
        base = config.base ?? '/';
      },
      'astro:build:done': async ({ dir, pages, logger }) => {
        const out = fileURLToPath(dir);
        const prefix = base.replace(/\/$/, '');
        const origin = new URL(prefix + '/', site).toString();
        const parse = unified().use(rehypeParse);
        const toMarkdown = unified()
          .use(rehypeRemark)
          .use(remarkGfm)
          .use(remarkStringify, { bullet: '-', emphasis: '*', strong: '*', rule: '-', listItemIndent: 'one' });

        /** @type {{ path: string, title: string, description: string, url: string, body: string, htmlFile: string, mdFile: string }[]} */
        const copies = [];
        for (const { pathname } of pages) {
          const path = `/${pathname}`.replace(/\/?$/, '/').replace(/^\/\//, '/');
          if (path === '/404/' || !include(path)) continue;
          const htmlFile = join(out, path === '/' ? 'index.html' : join(path, 'index.html'));
          let html;
          try {
            html = readFileSync(htmlFile, 'utf8');
          } catch {
            continue;
          }
          const tree = parse.parse(html);
          const canonical = find(tree, (n) => n.tagName === 'link' && [n.properties?.rel ?? []].flat().includes('canonical'))?.properties?.href;
          const url = new URL(prefix + path, site).toString();
          if (canonical && canonical !== url) continue;
          if (production && /noindex/.test(meta(tree, 'robots') ?? '')) continue;
          const main = find(tree, (n) => n.tagName === 'main');
          if (!main) continue;
          clean(main, origin);
          dropRepeatedLists(main);
          const title = textOf(find(tree, (n) => n.tagName === 'title') ?? { children: [] }).trim();
          const description = meta(tree, 'description') ?? '';
          const mdast = await toMarkdown.run(/** @type {any} */ ({ type: 'root', children: [main] }));
          const body = String(toMarkdown.stringify(/** @type {any} */ (mdast))).replace(/\\@/g, '@').replace(/\]\(([^)\s]*)\)/g, (m) => m.replace(/\\&/g, '&')).replace(/\n{3,}/g, '\n\n').trim();
          copies.push({ path, title, description, url, body, htmlFile, mdFile: join(out, mdPathFor(path)) });
        }

        const yaml = (/** @type {string} */ s) => JSON.stringify(s);
        for (const c of copies) {
          mkdirSync(dirname(c.mdFile), { recursive: true });
          writeFileSync(c.mdFile, `---\ntitle: ${yaml(c.title)}\ndescription: ${yaml(c.description)}\nurl: ${c.url}\n---\n\n${c.body}\n`);
          const href = new URL(prefix + '/' + mdPathFor(c.path), site).toString();
          const html = readFileSync(c.htmlFile, 'utf8');
          if (!html.includes('type="text/markdown"')) {
            writeFileSync(c.htmlFile, html.replace('</head>', `<link rel="alternate" type="text/markdown" href="${href}"></head>`));
          }
        }

        // /llms.txt: links to pages that have a copy point at the copy; the rest (/book/) stay as they are.
        const llmsFile = join(out, 'llms.txt');
        const withCopy = new Set(copies.map((c) => c.path));
        const llms = readFileSync(llmsFile, 'utf8').replace(/\]\((\/[^)\s]*\/|\/)\)/g, (m, p) => (withCopy.has(p) ? `](${prefix}/${mdPathFor(p)})` : m));
        writeFileSync(llmsFile, llms);

        // /llms-full.txt: the summary from llms.txt, then every copy in reading order.
        const head = llms.slice(0, llms.indexOf('\n## ')).trim();
        const sorted = [...copies].sort((a, b) => rank(a.path) - rank(b.path) || a.path.localeCompare(b.path));
        const full = [head, ...sorted.map((c) => `Source: ${c.url}\n\n${c.body}`)].join('\n\n---\n\n') + '\n';
        writeFileSync(join(out, 'llms-full.txt'), full);

        const problems = checkAgentPages(copies.map((c) => ({ path: c.path, htmlFile: c.htmlFile, mdFile: c.mdFile })));
        if (problems.length) {
          for (const p of problems) logger.error(p);
          throw new Error(`agent-pages: ${problems.length} difference(s) between the Markdown copies and their pages`);
        }
        logger.info(`${copies.length} Markdown copies, llms-full.txt and llms.txt written; facts match their pages`);
      },
    },
  };
}
