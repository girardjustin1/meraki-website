# Combined direction: "Paper & Paint" (concepts 1 + 3), 2026-11-16

Private. Public write-up: Storybook › Design System › "Imagery · Current vs combined" (`src/docs/design-system/ImageryCompare.mdx`, `combined-direction.ts`, `compare-sections.tsx`, `combined-manifest.json`). Images: `public/images/combined/`, one per current generated image, same key as the image it would replace.

## What was asked

Combine concept 1 (Cut Paper) and concept 3 (Painted Regulars), extend the result to every image both site versions use, and show current against combined in one place.

## The rule

People are painted. Things are cut from paper. The two can share a frame. Three frame types:

- **paint**: a painted guest (13 images)
- **paper**: cut-paper tools (53)
- **both**: a painted guest with the cut-paper tools of their service (22)

Mapping: hero portraits are paint; home hero and service families are both; the 43 services are paper except seven where the current photo is about a person; waxing, add-ons and packages are paper; team is paint; gifting, seasonal and Story frames are paper. Real photographs (four salon photos and Meraki's gift card) have no replacement.

## Inventory replaced (88)

1 home hero, 9 service families, 43 services, 14 pitch images, 11 hero portraits, 3 team, 3 vertical, 2 still lifes, 2 journal. 83 generated new, 5 carried over from the first concept sets (4 portraits, the gift card still life). `combined-spec.py` lists every slot with its frame type and alt text.

## How they were generated

Higgsfield, `gpt_image_2_6`, quality medium, resolution 2k, about 1 credit each. Each request passed two earlier images as `image_references` plus a short prompt, which held the style far better than a long text recipe alone:

- paper: references = the Cut Paper manicure and facial images, prompt "New flat cut-paper illustration in exactly the style, paper texture and palette of the reference images ... Show only these objects, not the ones in the references: ..."
- paint: references = two Painted Regulars portraits, prompt "New flat gouache portrait in exactly the painting style of the reference images ... A different person from the references: ..."
- both: references = two keystone hybrids generated first, prompt "New illustration in exactly the mixed style of the reference images: a person painted in flat gouache ... with flat cut-paper objects overlapping the bottom of the figure like paper shapes laid on a painting ..."

Two were regenerated after review: brow lamination (a nail polish bottle appeared) and the gift card portrait (the card came out as a wrapped box).

## Known weaknesses

- References pull faces toward one type. Several portraits share features.
- Similar services get near-identical pictures.
- Tools drawn are typical kit, unverified against Meraki's. Waxing most of all.
- The 4:5 family images do not fit the 4:3 family card without losing the tools; that card needs 4:3 versions.
- Grounds are a shade off the brand tokens.
