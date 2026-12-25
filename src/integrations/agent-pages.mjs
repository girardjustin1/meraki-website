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

/** The element's CSS module class names, e.g. "_tag_1e4to_1". @param {any} node @returns {string[]} */
const classes = (node) => [node.properties?.className ?? []].flat().map(String);
/** @param {any} node @param {string} name a module class name such as "tag" */
const hasClass = (node, name) => classes(node).some((c) => c.startsWith(`_${name}_`));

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
    // A toggle's label for its open state ("Hide details") is not shown until it is opened: keep the closed one.
    if (classes(child).some((c) => /^_\w*Open_/.test(c)) && node.children.some((/** @type {any} */ s) => classes(s).some((c) => /^_\w*Closed_/.test(c)))) return [];
    // In-page jumps ("See the menu", "Search the menu") are controls, not content. One that is a whole list
    // item is content (an article's contents list, a salon's address): keep its words, without the link.
    if (child.tagName === 'a' && String(child.properties?.href ?? '').startsWith('#')) {
      if (node.tagName !== 'li' || textOf(node).trim() !== textOf(child).trim()) return [];
      clean(child, origin, heading);
      return child.children;
    }
    // A badge after the first in a row ("Facials", "Lynnfield only"), and a tile's note that is not a price,
    // read in parentheses, so they don't run into the name before them.
    const priorTag = node.children.slice(0, node.children.indexOf(child)).some((/** @type {any} */ s) => hasClass(s, 'tag'));
    if ((hasClass(child, 'tag') && priorTag) || (hasClass(child, 'tilePrice') && !/^from\b/i.test(textOf(child).trim()))) {
      clean(child, origin, heading);
      return [{ type: 'text', value: ' (' }, ...child.children, { type: 'text', value: ')' }];
    }
    // A picture made of characters, such as a star rating, reads as its label, the way a screen reader says it.
    if (child.properties?.role === 'img') return child.properties.ariaLabel ? [{ type: 'text', value: String(child.properties.ariaLabel) }] : [];
    clean(child, origin, heading);
    // A list item with only a picture in it would leave a bare bullet.
    if (child.tagName === 'li' && !textOf(child).trim()) return [];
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

/** A block repeated on at least this many pages is kept once in /llms-full.txt. */
const SHARED_MIN_PAGES = 5;
/** Lines that say where a service is offered are facts about that page: they always stay in place. */
const AVAILABILITY = /not offered|not in newburyport|\bonly\b|resumes|returns|\bwhere\b/i;
export const SHARED_HEADING = '# Shared across pages';
export const SHARED_INTRO = 'These sections appear word for word on several pages. Each page below marks where they go.';
/** The label above shared section n, and the line that stands in for it on each page that has it. */
export const sharedLabel = (/** @type {number} */ n) => `**Shared section ${n}**`;
export const sharedRef = (/** @type {number} */ n, /** @type {string} */ heading) =>
  `(Shared section ${n}, “${heading}”, goes here. Its text is under “Shared across pages” at the top of this file.)`;
export const SHARED_REF = /^\(Shared section (\d+), “.*”, goes here\. Its text is under “Shared across pages” at the top of this file\.\)$/;

/**
 * Sections of a Markdown body: each heading with everything under it, up to the next heading of the same or a
 * higher level. Line ranges, outer sections first. @param {string[]} lines
 */
const sectionsOf = (lines) => {
  const heads = lines.flatMap((l, i) => (/^#{1,6} /.test(l) ? [{ i, level: l.indexOf(' ') }] : []));
  return heads.map(({ i, level }) => {
    const next = heads.find((h) => h.i > i && h.level <= level);
    return { start: i, end: next ? next.i : lines.length };
  });
};

/**
 * /llms-full.txt keeps each section (a heading and everything under it) that repeats word for word on many pages
 * once, in a shared section near the top, and removes only those exact copies from the pages. A section that
 * differs at all stays in its page, and so does any section with a line about where a service is offered.
 * Whole sections only, so a review keeps its attribution and a link keeps the card it belongs to.
 * @param {{ url: string, body: string }[]} pages in reading order
 */
export const sharedFull = (pages) => {
  const split = pages.map((p) => p.body.split('\n'));
  const text = (/** @type {string[]} */ lines, /** @type {{ start: number, end: number }} */ r) => lines.slice(r.start, r.end).join('\n').trim();
  /** @param {(lines: string[]) => { start: number, end: number }[]} parts */
  const countPages = (parts) => {
    /** @type {Map<string, number>} */
    const n = new Map();
    for (const lines of split) for (const key of new Set(parts(lines).map((r) => text(lines, r)))) n.set(key, (n.get(key) ?? 0) + 1);
    return n;
  };
  const sectionPages = countPages(sectionsOf);
  const eligible = (/** @type {string} */ key, /** @type {number} */ count) => count >= SHARED_MIN_PAGES && key.length >= 80 && !AVAILABILITY.test(key);

  /** @type {string[]} */
  const shared = [];
  const bodies = split.map((lines) => {
    /** @type {(string | null)[]} */
    const out = [...lines];
    for (const r of sectionsOf(lines)) {
      if (out[r.start] === null || out[r.start] !== lines[r.start]) continue;
      const key = text(lines, r);
      if (!eligible(key, sectionPages.get(key) ?? 0)) continue;
      if (!shared.includes(key)) shared.push(key);
      const n = shared.indexOf(key) + 1;
      const heading = lines[r.start].replace(/^#+ /, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
      out[r.start] = sharedRef(n, heading);
      // Keep the blank lines after the section, so the next heading stays a paragraph away.
      let end = r.end;
      while (end > r.start + 1 && !lines[end - 1].trim()) end--;
      for (let i = r.start + 1; i < end; i++) out[i] = null;
    }
    return out.filter((l) => l !== null).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  });
  return { shared: shared.map((s, i) => `${sharedLabel(i + 1)}\n\n${s}`), bodies };
};

/**
 * Puts the shared sections back into a page section of /llms-full.txt, for the check.
 * @param {string} body @param {string[]} shared without their labels
 */
export const expandShared = (body, shared) =>
  body
    .split('\n')
    .map((l) => {
      const m = SHARED_REF.exec(l);
      return m ? shared[Number(m[1]) - 1] ?? l : l;
    })
    .join('\n');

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

        // /llms-full.txt: the summary from llms.txt, the blocks shared across pages once, then every page in
        // reading order without those blocks.
        const head = llms.slice(0, llms.indexOf('\n## ')).trim();
        const sorted = [...copies].sort((a, b) => rank(a.path) - rank(b.path) || a.path.localeCompare(b.path));
        const { shared, bodies } = sharedFull(sorted);
        const full =
          [head, [SHARED_HEADING, SHARED_INTRO, ...shared].join('\n\n'), ...sorted.map((c, i) => `Source: ${c.url}\n\n${bodies[i]}`)].join('\n\n---\n\n') + '\n';
        writeFileSync(join(out, 'llms-full.txt'), full);

        const problems = checkAgentPages(
          out,
          copies.map((c) => ({ path: c.path, htmlFile: c.htmlFile, mdFile: c.mdFile })),
          { origin: new URL(site).origin, base: prefix, production },
        );
        if (problems.length) {
          for (const p of problems) logger.error(p);
          throw new Error(`agent-pages: ${problems.length} difference(s) between the Markdown copies and their pages`);
        }
        logger.info(`${copies.length} Markdown copies, llms-full.txt and llms.txt written; facts match their pages`);
      },
    },
  };
}
