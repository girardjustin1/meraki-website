# Meraki Spa website: development notes

How the repo is run, built and deployed. For what the project is, start with the [README](../README.md).

## Prototypes

| Prototype | Link | What it is |
| --- | --- | --- |
| **Latest** | https://girardjustin1.github.io/meraki-website/ | Whatever is on `main`; changes with every merge. |
| **Storybook** (latest) | https://girardjustin1.github.io/meraki-website/storybook/ | Design system, components and page templates from `main`. |

The dated frozen prototypes (Oct 29, Nov 13, Nov 15 and Nov 16) were retired in December 2026, when the repo was made public. Each round's pages are in Storybook under *Project record*.

**Stack:** Astro 7 (static HTML, zero JS by default) · React 19 components · Storybook 10. See *Foundations → Tech Stack* in Storybook for the reasoning.

## Run it

Requires Node 22.23+.

```sh
npm install
npm run storybook        # design system at http://localhost:6008
npm run dev              # website at http://localhost:4321
npm run build            # static site into dist/
npm run build-storybook  # static Storybook into storybook-static/
npm run check            # type-check
npm run images           # make the smaller copies of new or changed pictures
npm run check:images     # fail if a picture's smaller copy is missing
npm run brand:svg        # rewrite the small web copies of the two logo files
```

## Storybook categories

Storybook opens on *Start Here → Overview*. Nine folders, in this order:

| Category | Contents |
| --- | --- |
| Start Here | Overview, Status board (where every piece of work stands), How to review, Process & roadmap, Style guide |
| Foundations | Introduction, tech stack, colors with live contrast checks, typography, spacing, shape & motion, accessibility, SEO & agents |
| Brand | Logo, swan, brand assets, the illustration system, imagery rules, the image inventory, and imagery current vs combined |
| Components | *Site components*: the building blocks of the live site (UI primitives, sections, page shell, booking hand-off, analytics events) |
| Site pages | The 26 pages of the site, one entry each, at *Desktop 1440*, *Tablet 768*, *Mobile 390* and *Side by side*. *Service detail* is one page with a picker for every service. *States & options* holds each page's other states: options, dated changes, drafts and booking steps |
| Reviews | One folder per round, newest first. Each has the round's page (*Docs*) and an *Edits* folder that re-shows the stories the page links to. Nov 23 · Launch readiness covers Nov 23–30 and groups its edits by date |
| Marketing | Overview, campaigns, landing pages, ads, social, email, print |
| Research | *Tend audit* (overview and four digests), Sitemap, Content strategy, Internal-link rules, Booking flow, Reviews & maps |
| Archive | The Nov 13 prototype, the first-design components and the kickoff checklist |

The written pages (Start Here, Reviews, Research, Archive and the *About* pages) are MDX in `src/docs/`, built from the shared pieces in `src/docs/components/`.

**Links never break when something moves.** A story file that changes folder keeps its old path as a pinned `id`, so story URLs stay the same. A docs page that moves is added to `.storybook/redirects.ts`, which sends the old URL to the new page.

**Status.** `src/docs/status.ts` feeds the Status board. The same five statuses (`in-progress`, `in-review`, `waiting-on-client`, `on-hold`, `completed`) are tags on the stories, so the sidebar filter can show one at a time.

**Review rounds.** After adding story links to a page in `src/docs/reviews/`, run `npm run review:edits` (with Storybook running) to rebuild that round's Edits folder. The files in `src/docs/reviews/edits/` are written by that script.

### Kickoff checklist

*Archive → Kickoff checklist → Landing page* is the client's step-by-step list for getting started: the agreement, then access to the website, domain, Google, social channels, booking and messaging tools, then content and launch. Ticks are saved in the browser. Step content lives in `src/data/setupChecklist.ts`.

## Deploys

| What | Where | How |
| --- | --- | --- |
| Website prototype | GitHub Pages, at [`/meraki-website/`](https://girardjustin1.github.io/meraki-website/) | `.github/workflows/pages.yml` builds the site and Storybook together and publishes on every push to `main`. You can also run it by hand from the Actions tab. |
| Storybook | GitHub Pages, at [`/meraki-website/storybook/`](https://girardjustin1.github.io/meraki-website/storybook/) | Same workflow. |
| Website (production) | Not deployed yet | `npm run build` outputs `dist/`. Set `SITE_URL` to the final domain. |

The Pages build sets three environment variables: `SITE_URL=https://girardjustin1.github.io`, `BASE_PATH=/meraki-website` (the site lives under the repo name) and `PUBLIC_NOINDEX=true`. To preview that build locally, run `SITE_URL=https://girardjustin1.github.io BASE_PATH=/meraki-website PUBLIC_NOINDEX=true npm run build`.

Everything on GitHub Pages is **public**, and so is this repo. Every page has a `noindex` tag so search engines leave it out, but anyone with the link can open it. Keep contracts, fees, private contact details and unapproved photos out of `src/` and `public/`.

## Structure

```
src/
  styles/tokens.css        design tokens (single source of values)
  components/              React components + CSS modules + stories
  v2/                      the live site: shell, sections, templates, data (Site pages in Storybook)
  v2/templates/sizes/      each page at desktop, tablet and mobile for Storybook
  marketing/               marketing kit: campaign briefs, landing pages, ads, social, email, print (Storybook only)
  templates/               Nov 13 page templates, kept for comparison (Archive → Nov 13 prototype in Storybook)
  journal/                 blog components + templates
  foundations/             Storybook docs for Foundations and Brand (MDX)
  docs/                    Storybook's written pages: Start Here, Reviews, Research, Archive (MDX); status.ts feeds the Status board
  data/                    services (generated), locations, providers, images, setup checklist
  content/journal/         articles (MDX, content collection)
  pages/                   Astro routes that render the templates
  lib/                     formatting, JSON-LD builders, accent headline helper, asset paths
public/
  brand/                   logo SVGs
  images/concepts/         concept images from the pitch (replace before launch)
  images/nov15/            placeholder portraits, staff and campaign images (replace before launch)
  robots.txt, llms.txt
.storybook/                Storybook config (noindex head tags, sidebar order, redirects for moved docs pages)
.github/workflows/         GitHub Pages deploy (website + Storybook)
reference/                 the menu CSV, logo files and illustration explorations (see reference/README.md; private working files are git-ignored)
scripts/generate-services.py   regenerate src/data/services.generated.ts (what pages read) and serviceNotes.generated.ts (working notes, library only) from the inventory CSV
scripts/review-edits.mjs       rebuild each review round's Edits folder from its page's story links
scripts/image-variants.mjs     make each picture's 400, 800 and 1200 px copies (npm run images)
scripts/brand-svg.mjs          make the small web copies of the logo files (npm run brand:svg)
```

Files in `public/` are referenced through `asset()` from `src/lib/asset.ts`, and internal links through `url()` from the same file. Use them rather than a hard-coded `/path`, so images and links still work when the site is served from `/meraki-website/` on GitHub Pages (and in Storybook). Markdown links in journal articles are handled automatically.

## Page speed

Added Dec 8, 2026. The rules that keep pages light:

- **Pictures come in several sizes.** `npm run images` writes `name-400w.webp`, `name-800w.webp` and `name-1200w.webp` beside each original under `public/images/system/`, `public/images/locations/` and `public/images/real/`. The rule for which copies exist is in `src/data/imageVariants.mjs`, and the data files use it to give each picture a `srcSet`. After adding or replacing a picture, run `npm run images` and commit the copies with it. `npm run check:images` fails if one is missing.
- **Every `<img>` gets `srcset` and `sizes` from `responsive()`** (`src/lib/responsive.ts`). `MaskedImage` and `ConceptImage` call it for you. A lazy picture uses `sizes="auto"`, so the browser measures the box itself. A picture that loads at once needs a `sizes` value that says how wide it is drawn.
- **One picture per page loads first.** Give `priority` to the page's opening picture only, and pass the same `srcSet` and `sizes` to `preloadImage` on `BaseLayout`. If the two differ, the browser fetches two files.
- **The map loads late.** `maplibre-gl` is about 1.6 MB with its worker. `src/v2/enhance.ts` fetches it only when a map is near the screen, and never before the page has finished loading.
- **The logo uses small copies.** `Logo.tsx` reads `meraki-swan-teal.min.svg` and `meraki-wordmark-teal.min.svg`, and `public/favicon.svg` is the same small copy of the swan. If a brand file changes, run `npm run brand:svg`.
- **Fonts.** Figtree and the Fraunces heading font are preloaded in `BaseLayout.astro`. `src/v2/v2.css` has fallback faces sized to match Fraunces, so headings do not move when the font arrives. `src/styles/global.css` has the same for Figtree. In a CSS file every `@import` goes above every other rule: one placed lower is dropped without an error, and `npm run check:launch` fails if a page has lost the design tokens that way.
- **Trailing slashes are added by the last two redirects in `vercel.json`, not by `"trailingSlash"`.** Vercel's `"trailingSlash": true` adds the slash before it reads the redirects, so an old address like `/nails` took two hops. Leave `trailingSlash` unset, add new redirects above the two slash rules, and keep those two last. Redirects and rewrites still need a twin ending in `/` for requests that arrive with the slash: add `/nails/` next to `/nails`, or `/blog/:path*/` next to `/blog/:path*` (it also covers `/blog/`). `npm run check:launch` fails if a twin is missing or the slash rules move.
- **`public/sitemap-legacy.xml` is temporary.** It lists the old Wix addresses Google still showed after launch, so Google recrawls them and sees the redirects. Remove it and its line in `src/pages/robots.txt.ts` around Jan 30, 2027.
- **Cache headers** are in `vercel.json`. Files under `/_astro/` have a hash in their name and are cached for a year. Files under `/images/` and `/brand/` have no hash, so they are cached for 30 days: a replaced picture with the same file name reaches returning visitors within a month. To change one sooner, give it a new file name.

## Edit rounds

Each round is recorded in Storybook under *Reviews*: what was asked, what changed, what is still open, and the stories it touched.

| Round | Branch | Record |
| --- | --- | --- |
| Dec 11, 2026: Privacy Policy and Terms of Use | `legal-pages` | *Project record → Dec 11 · Privacy and terms* |
| Dec 9 to 10, 2026: careers page | `careers-front-desk` | *Project record → Dec 9 · Careers page* |
| Dec 10, 2026: photo descriptions at the top of a page | `hero-alt-text` | *Project record → Dec 10 · Photo descriptions* |
| Dec 9, 2026: campaign tracking | `utm-attribution` | *Project record → Dec 9 · Campaign tracking* |
| Dec 9, 2026: the owner's answers (holiday hours, the Newburyport door, her title, the founding story) | `dec8-record` | *Project record → Dec 9 · Answers from the owner* |
| Dec 8, 2026: answers without unsupported claims | `dec8-record` | *Project record → Dec 8 · Answers without claims* |
| Dec 8, 2026: Newburyport's own photos | `dec8-record` | *Project record → Dec 8 · Newburyport photos* |
| Dec 8, 2026: the owner's quote on the About page | `dec8-record` | *Project record → Dec 8 · Owner quote* |
| Dec 8, 2026: page speed | `dec8-speed` | *Project record → Dec 8 · Page speed* |
| Dec 8, 2026: copy fact fixes, the looks pictures | `dec8-copy-fact-fixes` | *Project record → Dec 8 · Copy fact fixes* |
| Nov 23–30, 2026: launch readiness, Meraki's Nov 24 answers, the owner's Nov 30 answers | `nov24-launch-readiness`, `nov24-krysteen-call`, `nov29-lynnfield-copy` | *Reviews → Nov 23 · Launch readiness* |
| Nov 16, 2026: the painted illustration set | `nov16-round-two` | *Reviews → Nov 16 · Illustrated site* |
| Nov 15, 2026: the new site, built from the Tend audit | `nov15-edits` | *Reviews → Nov 15 · New site* |
| Nov 13, 2026: Meraki's first review | `nov13-edits` | *Reviews → Nov 13 · Client feedback* |
| Oct 29, 2026: the first prototype | | *Reviews → Oct 29 · First prototype* |

## Before launch

- Confirm service prices, times and location availability with Meraki (data is from the Oct 28, 2026 menu snapshot).
- Replace placeholder images and sample provider profiles with approved photography and real bios.
- Add hours and the final domain (`SITE_URL`). Confirm the policy wording on `/policies/`.
- Confirm the AI crawler policy in `public/robots.txt`.

Prior pitch work: [girardjustin1/meraki-pitch](https://github.com/girardjustin1/meraki-pitch) · https://meraki-pitch.vercel.app/
