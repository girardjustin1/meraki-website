# Round two: evidence, rebuttal, ballot

Round one produced four proposals (`round1-brand.md`, `round1-art.md`, `round1-marketing.md`, `round1-critic.md`). All four seats independently proposed a line direction taken from the swan's stroke and a flat cut-paper still life of tools. The seats split on the third slot, which is about people:

| Candidate | Seat | Idea |
| --- | --- | --- |
| Painted Regulars | brand | flat gouache portraits with simplified faces |
| Capsule Figures | marketing | flat-vector figures, closed-eye arcs for a face |
| Turned Away | sceptic | figures from behind or in silhouette, no face |
| Gouache Moments | art director | loose painted scenes, no faces |

Other open disagreements: whether the line direction may draw people at all (art director: profiles as gesture; sceptic: objects only), and whether cut paper may carry a paper-fibre grain (art director: yes; sceptic's kill list item 11: no fake texture).

## Evidence

One test image per recipe was generated with each seat's own master prompt, unedited, at medium quality. They are in `tests/` (open the `.jpg` files and look at them):

| File | Recipe | Subject |
| --- | --- | --- |
| `t1-cut-paper.jpg` | art director's Cut Paper (with paper grain) | manicure tile |
| `t2-counter-still-life.jpg` | sceptic's Counter Still Life (no texture) | lash and brow tools |
| `t3-ribbon-line.jpg` | art director's Ribbon Line, with a person | profile hero |
| `t4-swan-stroke.jpg` | sceptic's Swan Stroke, objects only | polish bottle |
| `t5-painted-regulars.jpg` | brand's Painted Regulars | woman in her sixties |
| `t6-capsule-figures.jpg` | marketing's Capsule Figures | woman in her thirties |
| `t7-turned-away.jpg` | sceptic's Turned Away | woman from behind |
| `t8-gouache-moments.jpg` | art director's Gouache Moments | robe from behind |

One image per recipe is thin evidence. Say so where it matters, but use it.

## What to write (under 650 words, your own file only: `round2-<seat>.md`)

1. **Verdicts.** One line per test image: pass or fail against the sceptic's thirty-second test in `round1-critic.md`, and the single thing you would change in the prompt.
2. **Rebuttal.** The strongest point another seat made against your round one position, and whether you concede it. Then the one point you will not concede.
3. **Ballot.** The final three directions you would put on the Storybook page, ranked, each with a name, the recipe it should use (whose master prompt, with which edits), and its job on the site. The three must be clearly different from each other. You may merge candidates.
4. **Six subjects for each of your three** (subject, aspect ratio, backdrop), chosen so the eighteen images together cover what the site and the campaigns need.
5. **One sentence to the owner** explaining why illustration, given she called the photos "too AI-generated".

Same ground rules as round one: argue from your seat, no em dashes, write only your own file, no git, no servers, no image generation.
