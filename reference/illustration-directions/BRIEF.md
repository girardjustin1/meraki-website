# Debate brief: three illustration directions for Meraki Spa

Date: 2026-11-16. Private working folder (never deployed).

## The ask

The site and the marketing kit currently use three **photographic** modes, mostly as AI-generated placeholders (see `src/docs/design-system/Imagery.mdx`). The user (Meraki's marketing lead) now wants **three new, illustration-led imagery directions**, six concept images each, shown on the Storybook page "Design System / Imagery". We are debating which three directions to concept. Images are generated with an image model (GPT Image 2.6 through Higgsfield): text prompts only, raster output (it can also output SVG).

## The client

Meraki Spa: a nail salon and day spa with two salons in Massachusetts (Lynnfield and Newburyport). Services: manicures and pedicures (natural nail care, and enhancements such as structured gel, Gel X and dip powder), lash extensions and lifts, brow tinting and lamination, facials and HydraFacials (Lynnfield only), waxing. Massage returns to Lynnfield in January 2027. Gift cards are sold online. Guests are mostly women, a real mix of ages and backgrounds, plus some men. Positioning line on the site: "Self-care you'll look forward to". Logo: an aqua swan.

Business objective: more online bookings at both salons (booking runs on Meevo), stronger local search, and one visual system that also works in campaigns: paid social and display ads, landing pages, email, organic social, print flyers with QR codes, gift card promotions.

## Brand system the illustrations must sit inside

- Palette (use these, nothing else dominant): aqua `#65C5C3` (primary), light aqua `#91D7D2`, `#D8F1F1`, mint `#E7F7F7`, mist `#F1F7F8`, deep teal `#245B59`, dark band teal `#173F3D`, ink `#17262E`, slate `#536970`, white. Cobalt `#345CFF` exists but is **reserved for booking buttons**, so illustrations should not use it as a main colour. **No yellow and no maroon, ever.** Warm neutrals (sand, blush, skin tones) are acceptable in small amounts; the current portrait set uses sand and blush backdrops.
- Type: Fraunces (soft, bold serif, with italic accents) for headings, Figtree for body.
- Layout language (modelled on hellotend.com): flat colour fills, no shadows, no borders, everything rounded (25px cards, 50px large blocks, full pills). Images sit in **capsule** (2:3 portrait), **circle** (1:1), **25px card** (4:3 or 3:2) and **50px XL** masks. One dark teal band mid-page. Calm, bright, generous white space.
- Voice: warm, plain, reassuring, no exclamation marks, no hype.

## Hard facts from the owner (feedback of 13 and 15 Nov 2026)

- The generated photos read as "too AI-generated".
- Some photos misrepresent the real service: Meraki's manicure and pedicure setups do **not** use bowls with flowers, petals or citrus slices. Lash images were also called misleading. The HydraFacial image must show their exact machine, which a generated photo cannot.
- The team is shy about being photographed. Team photos were removed from cards.
- Real salon photos are few (Lynnfield has several, Newburyport has one interior).
- A real photo shoot is promised but not scheduled. Real photography will eventually carry results, rooms and proof.
- Site rule already in force: a generated image is never evidence (no before/after, no "our room", no "our team").

So the open question behind this brief: illustration is honest about being a drawing. Where can it carry the brand without pretending to be proof, and which style does that best for a nail salon and day spa that wants bookings?

## What a "direction" must define

1. Name (two or three words) and a one-sentence idea.
2. Recipe: line, shape, texture, how the palette is used (name the hex roles), composition, how people and hands are drawn (or avoided), level of detail.
3. Where it works on the site (heroes, family tiles, journal headers, empty states, steps, the booking chooser, 404) and in marketing (ads, social, email, print), and where it must **not** be used.
4. How it lives beside real photography once the shoot happens.
5. Risks: looking generic, looking childish, looking "AI", drawing errors (hands, fingers, nail counts), misrepresenting a service, accessibility and contrast, consistency across 50+ future images.
6. A **master style prompt** (one reusable paragraph that fixes the style) and **six subject prompts** that show the direction's range. Pick subjects a spa site actually needs and give each an aspect ratio from: 2:3, 1:1, 4:3, 3:2, 16:9. No text or lettering inside images. Do not name living artists, studios or other brands in prompts. Do not depict flower, petal or citrus bowls.

## Ground rules for the debate

- Read `reference/tend-audit/BUILD_BRIEF.md` (design language section) and `src/docs/design-system/Imagery.mdx` first. You may look at existing images in `public/images/nov15/` and the logo in `public/brand/` to see the current look.
- Argue from your assigned seat. Disagree where you disagree. Be specific and brief: no filler.
- Write only your own file in this folder. Do not edit anything else in the repo, do not touch git, do not start or stop servers, do not generate images.
- No em dashes in anything you write.
