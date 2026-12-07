# Decision record: illustration directions (2026-11-16)

Private. The public write-up is the "Illustration directions" section of Storybook › Design System › Imagery (`src/docs/design-system/Imagery.mdx`, `illustration-directions.ts`, `illustration-sections.tsx`). Images: `public/images/illustration/`.

## Process

1. `BRIEF.md`: shared brief. Four seats (brand strategist, illustration art director, campaign marketing lead, sceptic) each wrote `round1-<seat>.md` without seeing the others.
2. Eight test images, one per recipe on the table, generated unedited (`tests/`).
3. `ROUND2.md`: each seat judged the tests, rebutted and voted in `round2-<seat>.md`.
4. Result: unanimous for Cut Paper, Swan Stroke (objects only) and Painted Regulars. Withdrawn by their own authors after the tests: a face in brush line (t3), flat-vector figures (t6), figures turned away (t7), faceless painted scenes (t8).
5. 18 final images generated, reviewed by the coordinator against the sceptic's thirty-second test. Two regenerated: `cut-paper/winter-hands` (knit pattern read as leaves, a swoosh read as a logo) and the Swan Stroke lash wand (read as a feather; replaced by a hand mirror).

Open disagreement, settled by the coordinator: paper grain on Cut Paper. Two seats for, two against. Kept faint grain on the pieces only, because the grained test (t1) looked more authored than the flat one (t2). The regenerated winter image came out without grain, which is noted on the page.

## Generation settings

Higgsfield, model `gpt_image_2_6`, quality `medium`, resolution `2k`, text prompt only. About 1 credit per image. Converted to JPEG, 1600px long edge, quality 88. One SVG test (`output_format: svg`) for Swan Stroke produced a clean vector in the exact brand hexes: `public/images/illustration/swan-stroke/polish-vector.svg`.

Shared tail on every prompt: "No yellow, orange, red, maroon, purple, cobalt blue or pure black. No text, letters, numbers, logos, borders or frames. No flowers, petals, fruit, bowls, candles, stones, birds or swans."

## Final master prompts

**Cut Paper.** Flat cut-paper illustration seen from directly above. Every object is built from two to four pieces of solid, flat, matte coloured paper, cut by hand with scissors: edges clean but slightly irregular, curves a little uneven, corners softly rounded, no perfect circles or ruler-straight lines. Every object is a solid shape, never an outlined one. Each paper piece has a very faint, uniform paper-fibre grain; the background has none. No outlines, no drawn lines, no gradients, no shading, no highlights, no shadows of any kind, no raised, curled or embossed edges. Three to five objects, overlapping slightly, grouped in the central 60% of the frame with an even empty margin on all four sides. Background: one perfectly flat field of [BACKDROP]. Colour roles: at least half of the objects have a deep teal #245B59 body; aqua #65C5C3, light aqua #91D7D2 and white #FFFFFF appear only on pieces that touch or overlap a deep teal piece; one small accent in blush #F4D6D0; ink #17262E for one or two tiny details. No people, faces, hands or body parts. [TAIL] Subject: ...

On the dark band (#173F3D) the roles flip: largest pieces light aqua and white, deep teal for small details only.

**Swan Stroke.** Brush drawing in a single flat line colour on a perfectly flat [GROUND] background. The subject is drawn with four to eight separate strokes of one loaded soft brush in [deep teal #245B59 | light aqua #91D7D2 on dark]. Each stroke swells on the curve to about one thirtieth of the image width and tapers to a hair-thin end, like calligraphy. Strokes are open: they suggest the object and leave gaps, and they never join into a closed outline. No stroke repeats or doubles another. A fine part such as a brush tip is one tapered stroke, never separate bristles. Behind the drawing sits exactly one solid, flat [aqua] circle, offset to one side so the drawing overlaps its edge. Nothing else in the frame: no other shapes, no fills inside the drawing, no third colour. Subject centred, with at least a quarter of the frame empty on every side. Objects, water, steam or ribbon only: no faces, no eyes, no hands, no figures, no plants. No gradients, shadows, texture, grain, dots or sparkles. [TAIL] Subject: ...

(The art director wanted the circle added in CSS at the exact token rather than drawn. It was baked in for the concepts. The dark wake has no circle.)

**Painted Regulars.** Flat gouache portrait on a perfectly flat [BACKDROP] background that fills the frame. One adult, head and shoulders, centred for a tall capsule crop, [facing the viewer | in three-quarter view]. Matte opaque paint in large simple shapes with slightly dry brushed edges, brush marks about one twentieth of the image width. Every form is two flat tones, a light and a shade, set side by side: no blending, no airbrush, no gradients, no outlines, no cast shadows, no paper grain. The face is simplified but adult: eyes always closed or lowered, each one dark curved stroke; each brow one stroke; the nose one shade shape; the mouth one closed shape in a calm smile; no teeth, no eyelashes, no drawn wrinkle lines. Age shows through hair, jaw and posture only. Skin [SKIN] with one darker shade. Hair [HAIR] as one distinct shaped mass with one lighter tone. Plain clothing in deep teal #245B59 or aqua #65C5C3; white #FFFFFF only where it touches deep teal or aqua. No jewellery, pattern or logo. Hands and fingers out of frame. Natural proportions: no enlarged eyes, no long neck, no tiny head. [TAIL] Subject: ...

Skin set (proposed, not brand tokens): #F0D2C0, #D6A583, #A56E4C, #6A452F. Hair set: #2A211F, #5B3F31, #9EA3A3, #D7DADA. Backdrops outside the palette: blush #F4D6D0, sand #EFE6DA.

## Not verified

- Consistency beyond six images per direction.
- Meraki's real tools per service. Waxing has no image for that reason. The facial image avoids any machine.
- The external studies cited in `round1-critic.md` were read as search excerpts only. None is quoted on the public page.
- Generated grounds are a shade off the tokens (mint #E7F7F7 came out near #E1F3F5, dark #173F3D near #164241).
