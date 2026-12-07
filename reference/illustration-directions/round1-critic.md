# Round one: the sceptic

Seat: stop us shipping something generic, dishonest or visibly machine-made. Date: 2026-11-16.

## Position in three lines

1. Illustration fixes the honesty problem (nobody mistakes a drawing for "our room") but not the "too AI" problem. A generated drawing has its own tells, and the default outputs of an image model are exactly the styles the public already reads as template.
2. Drawings cannot show results. For nails, lashes and brows the result is the product. Illustration is a holding pattern and a wayfinding layer, not a replacement for the shoot.
3. The safest art is art derived from something Meraki owns: the swan's brush stroke, the capsule mask, the real tools on the real table.

What I saw in the current set: `vertical-manicure.jpg` has baby's breath and a cut-glass tumbler beside the hand (props the salon does not use), `still-giftcard.jpg` has the eucalyptus sprig and satin ribbon of every spa stock image, and `portrait-nails-aqua.jpg` puts ten splayed fingers, the hardest thing to generate, in the centre of the frame. Each of these mistakes can be repeated in a drawing.

## Evidence (four searches, excerpts only, full papers not read)

- **Knowing it is AI costs trust.** NIM (Nuremberg Institute for Market Decisions, "Transparency without trust"): the same ad was judged more negatively (less natural, less useful) and drew less willingness to click when labelled AI-generated; the bias was stronger for traditional products. nim.org/en/publications/detail/transparency-without-trust
- **Unlabelled, people often cannot tell; disclosed, they punish it.** MDPI journal article 15(10):395 (2025), "The Impact of Generative AI Images on Consumer Attitudes in Advertising": no significant difference when the source was hidden, including a medical-aesthetics ad (n=130); when the source was disclosed, human-made images won on attitude (d=0.52) and trust (d=0.75) (n=79); "we used AI to save cost" significantly lowered trust and purchase intention. mdpi.com/2076-3387/15/10/395
- **People and products are the sensitive subjects.** Getty Images, "Building Trust in the Age of AI" (a photo vendor, so an interested party): almost 90% want to know if an image is AI; 98% say authentic images are pivotal to trust; AI images of non-human subjects were seen as less misleading than AI people or real products. newsroom.gettyimages.com
- **Flat-vector people are a known cliché.** Wikipedia's "Corporate Memphis" entry, citing Wired (2021): designers call it lazy. Webflow's blog history of the style: homogenised, oversaturated, shared by "skincare brands, business communication apps, and the DMV", so the style is noticed before the content. Both are design commentary, not consumer research.
- **Decorative pictures get ignored.** Nielsen Norman Group, "Photos as Web Content": eye tracking shows users ignore feel-good filler and scrutinise product photos and real people. nngroup.com/articles/photos-as-web-content

Not found: any study comparing illustration with photography for trust or bookings in beauty or spa services (that search returned agency blogs without data), and nothing on whether consumers detect AI in illustration as readily as in photos. My claims on those two points are judgement, not evidence.

## 1. Kill list

1. **Flat-vector people with long limbs and tiny heads.** The most recognisable template style on the web; reads as an app, not a salon.
2. **One-line "boho" faces with a botanical sprig.** The stock logo of ten thousand lash and brow studios; zero ownership.
3. **3D clay or inflated blob characters.** Reads as AI or as a fintech app, and breaks the flat, no-shadow system.
4. **Soft watercolour washes with bleeding edges.** The model's default "spa" look, off-palette pinks, impossible to keep consistent across 50 images.
5. **Any bowl, petal, citrus slice, candle, hot stone, bamboo or orchid.** Already rejected by the owner or one step from it; none of it is on Meraki's table.
6. **Splayed hands showing all ten nails.** Finger and nail counts are the first place a viewer checks for AI.
7. **Front-facing faces, blank oval faces included.** Rendered faces drift between images; blank ovals look eerie and evasive.
8. **Drawn "results": a specific nail set, lash style, or any before and after.** A drawing of a result is a promise nobody has kept.
9. **Drawn rooms, storefronts or machines (the HydraFacial above all).** The model will invent equipment; the owner has already objected to exactly this.
10. **Abstract amoeba blobs, sparkles, dots and squiggles as filler.** Template decoration; NN/g says it is ignored anyway.
11. **Fake texture: paper grain overlays, risograph speckle, gradient glow.** Simulated craft is the strongest AI tell in illustration, and gradients break the flat system.
12. **A redrawn swan.** A second, slightly wrong swan next to the logo cheapens both; the logo file is the only swan.

## 2. The thirty-second test

1. **Thumbnail:** at 120px wide, can you name the subject in two words?
2. **Swap:** with the logo covered, could it sit on a bank, an app or another spa unchanged? If yes, fail.
3. **Owner:** is every object something a guest would actually see at Meraki? Anything invented, fail.
4. **Proof:** could a guest take it as a result, a room, a machine or a team member? If yes, fail.
5. **Count:** any separated fingers, toes or nails visible? Count them; better, reject and regenerate without them.
6. **Palette:** eyedrop the three largest colours. All from the brief; no yellow, maroon or cobalt; no gradient.
7. **Tells:** no stray marks pretending to be lettering, melted joins, extra sprigs, glow, grain.
8. **Sibling:** next to two approved images in the same direction, same line weight, corner softness and detail level?
9. **Contrast and mask:** subject separates from its ground at 3:1 or better (no aqua line on white), and survives a capsule and a circle crop.

## 3. Division of labour

**Illustration may carry:** mood and wayfinding (service family tiles, the booking chooser, steps, "what to expect"), explanation (how a service is layered, aftercare), journal headers, empty states, 404, gift card and seasonal promotions, email headers, awareness ads and print flyers. One image per service **family**, not per service: no drawing can honestly distinguish Gel X from structured gel, so the per-service set should go imageless or reuse the family art.

**Must wait for the shoot (or use the few real photos now):** results close up, before and after, rooms and storefronts, the team, the HydraFacial machine, anything supporting a hygiene claim, imagery beside a review, and any ad whose promise is a specific look. Location pages lead with the real Lynnfield and Newburyport photos today, however few.

**Process rules:** generate fewer, better images (a library of about 20, reused); prefer SVG output for directions A and B so colours can be snapped to hex and errors fixed by hand; a person approves every image against the test; tag them as illustration in the data, never as evidence.

## 4. Three directions I could live with

Ranked. A is the one I would ship; C is the one I would watch.

### A. Swan Stroke

**Idea:** every drawing is made with the logo's own stroke: one loaded-brush line that swells and tapers, used for objects only.

- **Recipe:** single-colour calligraphic stroke, two or three movements, gaps allowed. Deep teal `#245B59` on mint `#E7F7F7`, mist `#F1F7F8` or white; light aqua `#91D7D2` on the dark band `#173F3D`. At most one flat aqua `#65C5C3` circle or capsule behind, echoing the masks. No fills, no people, no hands, no plants. Very low detail.
- **Use:** family tiles, steps, booking chooser, empty states, 404, email headers, flyer spots, social carousels. **Not** heroes on their own, not service result slots, not location pages.
- **Beside photography:** permanent. It is the icon and spot layer under the photos and never competes with them.
- **Risks:** slides toward kill-list item 2 if a face or sprig creeps in; thin strokes fail contrast in aqua on white; stroke character will vary run to run, so vectorise and keep a reference sheet. Lowest drawing-error and misrepresentation risk of the three.

**Master prompt:** A single-colour brush drawing on a flat unshaded background. The subject is drawn with one confident calligraphic stroke that swells on curves and tapers to hair-thin ends, as if made with a loaded round brush in two or three movements; the stroke may break and leave gaps. Stroke colour deep teal #245B59 on a flat mint #E7F7F7 ground, with at most one solid flat aqua #65C5C3 circle or capsule shape sitting offset behind the drawing. Subject centred with wide empty margins. Objects only: no faces, no hands, no figures, no plants or flowers, no bowls. No fills inside the drawing, no gradients, no shadows, no texture or paper grain, no dots or sparkles, no text or lettering.

1. A nail polish bottle with its brush lifted just above the open neck. 1:1
2. A lash spoolie wand crossed over a pair of fine tweezers. 1:1
3. A single rolled towel resting on a second folded towel. 4:3
4. A plain gift card tied with one ribbon bow. 3:2
5. A wall calendar page with an empty grid and a small round clock beside it. 1:1
6. One long calm water line with a single ripple ring, stroke in light aqua #91D7D2 on a flat dark teal #173F3D ground, no background shape. 16:9

### B. Counter Still Life

**Idea:** the real tools of each service, laid flat like cut paper: an inventory, not a promise.

- **Recipe:** solid flat shapes, slightly irregular cut edges, rounded corners, no outline, seen from directly overhead. Ground `#D8F1F1` or `#E7F7F7`; objects in `#65C5C3`, `#91D7D2`, `#245B59` and white; one sand or blush accent under a tenth of the area. Three to five objects, off-centre, two or three inner shapes each. No people or hands.
- **Use:** family tiles and 25px cards, "what to expect", aftercare and journal headers, gift card band, display ads, flyers. **Not** capsule hero pairs (those are for people), not the HydraFacial, not anything captioned as Meraki's actual station.
- **Beside photography:** stays for explanation and gift cards; yields service cards to real result photos one family at a time.
- **Risks:** can read as an icon pack or as childish if objects get cute; **misrepresentation moves into the prop list**, so Meraki must approve the tools per family before generation (unverified today: waxing kit, facial products). Good consistency; no anatomy risk.

**Master prompt:** A flat cut-paper still life seen from directly overhead. Three to five simple objects built from solid flat colour shapes with slightly irregular hand-cut edges and rounded corners, no outlines, laid on one flat ground with generous empty space and arranged off-centre. Ground pale aqua #D8F1F1 or mint #E7F7F7; objects in aqua #65C5C3, light aqua #91D7D2, deep teal #245B59 and white; one small accent shape in warm sand or soft blush covering less than a tenth of the image. Two or three inner shapes of detail per object at most. No people, no hands, no faces, no plants or flowers, no bowls. No shadows, no gradients, no highlights, no 3D, no texture or paper grain, no text, lettering, labels or logos.

1. A nail polish bottle, a nail file, a cuticle stick and a small folded towel. 4:3
2. A spoolie brush, fine tweezers, an angled brow brush and a small round pot. 1:1
3. A folded towel, a pump bottle, a round jar and a flat fan brush. 4:3
4. A plain rounded card half out of an envelope with a loose length of ribbon. 3:2
5. A row of seven nail polish bottles of different heights, evenly spaced. 16:9
6. A tall pump bottle above a rolled white towel and a small round jar, stacked along the centre line. 2:3

### C. Turned Away

**Idea:** guests seen from behind or in featureless side silhouette, so the picture carries an hour to yourself without inventing a face, a hand or a result.

- **Recipe:** flat opaque shapes with slightly soft edges, no line, two or three tones per form, natural proportions. Head and shoulders to mid-back; hair as one distinct mass (grey bun, coils, bob, close crop); hands out of frame or under a towel. One flat backdrop per person (`#E7F7F7`, `#D8F1F1`, sand, blush), clothing in `#65C5C3`, `#91D7D2`, `#245B59`, white; skin as flat warm neutrals. Mirrors the Mode A portrait framing.
- **Use:** capsule hero pairs until the shoot, paid social, gift card and "bring a friend" campaigns, email. **Not** beside reviews (implies the reviewer), not on service pages where a result is expected, never a technician performing a service.
- **Beside photography:** retires first. Real portraits take the capsules; this survives only in campaigns.
- **Risks:** nearest to kill-list item 1, so proportions must stay natural; facelessness can feel evasive ("why will they not show anyone?"); flat skin tones can read as tokens; the model will sneak in faces and fingers, so expect a high reject rate; hardest of the three to keep consistent across 50 images.

**Master prompt:** A flat-colour figure illustration like a hand-painted gouache poster: solid opaque shapes with slightly soft brushed edges, no outlines, two or three tones per form. One adult seen from behind or in strict side silhouette, head and shoulders to mid-back, natural human proportions, no facial features drawn at all, hair as one distinct shaped mass. Hands and fingers are out of frame or hidden. Single flat backdrop in mint #E7F7F7, pale aqua #D8F1F1, warm sand or soft blush; clothing and towel shapes in aqua #65C5C3, light aqua #91D7D2, deep teal #245B59 and white; skin as flat natural warm tones. Calm, still pose, centred for a tall capsule crop. No elongated limbs, no tiny heads, no face turned to the viewer, no plants or flowers, no bowls, no props beyond a towel or collar, no gradients, no shadows, no glow, no texture overlay, no text or lettering.

1. A woman with a low grey bun seen from behind, white towel around her shoulders, sand backdrop. 2:3
2. A woman with dark coiled curls in side silhouette, chin slightly lifted, deep teal top, blush backdrop. 2:3
3. A man with close-cropped hair seen from behind, aqua collar, mint backdrop. 1:1
4. Two friends seen from behind, seated side by side, heads tilted toward each other, pale aqua backdrop. 3:2
5. A person reclining in side silhouette on a simple lounger shape, a white towel covering the hands, mint backdrop. 16:9
6. A woman with a short dark bob seen from behind, facing a large empty flat aqua circle on the wall, sand backdrop. 4:3

## What I will press in round two

Any direction that needs a face, a full hand, a drawn result or a drawn room. Any direction with no link to the swan, the masks or the real tools. Any plan for more than about 20 images.
