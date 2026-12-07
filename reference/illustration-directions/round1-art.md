# Round one: illustration art director

## Position: what makes illustration look authored

Constraint. One tool, one stroke scale, a short palette, a small cast of objects, and the nerve to leave things out. Generated work gives itself away by the opposite: filler detail, line weight and texture that change inside one picture, a set where no two images share a hand. Clip art fails differently: perfect geometry, no point of view.

So I propose three **techniques**, each built from one thing (shape, line, paint), with rules tight enough to reject against. Three rules cover all of them:

- The model never draws a swan. A second, drifting swan beside the logo cheapens the mark.
- Deep teal `#245B59` carries every silhouette. Computed: teal on mint 7.0:1, aqua on mint 1.8:1, white on mint 1.1:1.
- Every prompt ends with one **shared tail**: *No yellow, orange, red, maroon, purple, cobalt blue or pure black. No text, letters, numbers, logos, borders or frames. No flowers, petals, fruit, bowls of water, candles, stacked stones, birds or swans.*

Research: three searches, excerpts only. Trend writing agrees that hand-made texture is the reaction to both flat corporate vector and AI polish. I found nothing specific on how wellness booking brands split illustration and photography.

---

## 1. Cut Paper (shape)

**Idea:** the tools of a visit, cut from matte paper and laid flat, so tiles read as a tidy collage and claim nothing about the room.

**Recipe:** no line. Five to nine scissor-cut pieces, slightly uneven curves, faint paper fibre, no gradients, no cast shadows. Backdrop mint `#E7F7F7`, `#D8F1F1` or dark band `#173F3D`. Deep teal carries the form; aqua `#65C5C3`, light aqua `#91D7D2` and white must overlap a teal piece. Blush `#F4D6D0` or sand `#EFE6DA` under 10% (provisional hexes, to approve). Flat lay, off-centre, a third of the frame empty. No people or hands: nails appear as five loose nail-shaped chips.

**Use:** family tiles, booking chooser, steps, empty states, 404, email headers, display ads (survives 120px), flyers beside a QR code. **Not:** the home hero alone (too still), location pages, results, team.

**With photography:** permanent. It is the system layer; photos take results, rooms and proof.

**Risks:** generic "boho blob" collage; the model adding paper shadows and curl, which fights the no-shadow layout; props implying kit Meraki does not use (HydraFacial is water drops, never a device).

**Consistency:** prefix verbatim; three backdrops only; a closed list of about 15 props; generate props as one six-object sheet and crop; snap the backdrop to the exact token in post.

**Master style prompt**

> Cut-paper collage illustration, photographed flat from directly above in even, shadowless light. Every element is one piece of matte coloured paper cut by hand with scissors: edges clean but slightly irregular, curves a little uneven, no perfect circles or ruler-straight lines. Solid opaque colour per piece with a faint, uniform paper-fibre grain. No outlines, no drawn lines, no gradients, no shading, no cast shadows, no curled or lifted edges, no 3D depth. Five to nine large simple pieces, overlapping slightly, grouped off-centre, with at least a third of the frame left as empty backdrop. Backdrop: one flat sheet of [BACKDROP]. Strictly limited palette: deep teal #245B59 (about 35% of the pieces), aqua #65C5C3 (25%), white #FFFFFF (20%), light aqua #91D7D2 (10%), blush #F4D6D0 or sand #EFE6DA (10% at most), ink #17262E for one or two tiny details. Pale pieces always overlap a deep teal piece so their edges read. No people, faces, hands or body parts. [SHARED TAIL] Subject:

**Subjects**
1. Manicure tile, 4:3, mint: three unlabelled polish bottles of different heights, a nail file, a row of five nail-shaped chips in aqua, light aqua, blush, white and deep teal.
2. Pedicure tile, 4:3, `#D8F1F1`: slippers seen from above, a folded white towel on a deep teal mat, a foot file.
3. Lash and brow tile, 1:1, mint: a spoolie wand, fine tweezers and a small angled brush in a loose fan.
4. Facial tile, 2:3, mint: a dropper bottle, a round jar with its lid beside it, two cotton pads, three falling water drops.
5. Gift card, 3:2, `#173F3D`: a plain aqua card half out of a blush envelope, a light aqua ribbon curling across.
6. 404, 16:9, mint: one polish bottle tipped on its side, a small rounded pool of aqua beside it, wide empty backdrop.

---

## 2. Ribbon Line (line)

**Idea:** every drawing is made with the swan's own stroke, a brush ribbon that swells and tapers, so logo and illustration are visibly one hand.

**Recipe:** one brush pen in deep teal, hairline to a ribbon about 1/40 of image width, 6 to 12 separate open strokes. Not a continuous wire: the one-line face is the most worn cliché in beauty. Behind the line, one or two flat patches (aqua, light aqua, a little blush) shifted off register. Backdrop white, mist `#F1F7F8` or mint; on the dark band the line flips to `#91D7D2`. People as gesture only: profiles, eyes closed. Hands side-on, fingers together as one shape plus a thumb; nail colour is a patch at the fingertips, never five counted nails.

**Use:** heroes (capsule pairs), the dark band, journal headers, steps, organic social, email, gift card art, one-colour print. **Not:** below about 96px (hairlines vanish; use Cut Paper); never an aqua line on white.

**With photography:** the best partner. A line capsule next to a photo capsule reads as brand voice next to evidence.

**Risks:** hardest to hold steady. Stroke weight and count drift; the model adds scribble and hatching; faces slide into fashion-sketch glamour; every finger is exposed. Expect to reject more than you keep (my judgement, untested).

**Consistency:** prefix verbatim; stroke count in every prompt; an approved keystone image as style reference if the tool accepts one; a fixed gesture list (profile, closed eye, side hand, back view).

**Master style prompt**

> Brush-pen line illustration on a flat [BACKDROP] background. Drawn with one soft flat-tipped brush pen in a single ink colour, [LINE: deep teal #245B59]. Each stroke swells from a hairline to a broad ribbon about one fortieth of the image width and tapers out again, like calligraphy, with a slight dry-brush break at the tail. Between six and twelve separate, confident strokes in total. Strokes stay open and do not close into outlines. No hatching, no sketchy repeated lines, no small detail, no single continuous wire line. Behind the line sit one or two flat, soft-edged patches of colour, aqua #65C5C3 and light aqua #91D7D2, with an optional small patch of blush #F4D6D0, each shifted slightly off the line work like a misregistered print. Line about 25% of the drawing, colour patches 20%, the rest empty background. Completely flat: no shading, gradients, shadows, paper texture or photo effects. People are suggested only: profiles or turned heads with closed eyes, no pupils, no teeth; hands seen side-on with fingers together. [SHARED TAIL] Subject:

**Subjects**
1. Hero, 2:3, mint: a woman's head and shoulders in profile, chin lifted, eyes closed, a small smile, hair as three sweeping strokes; aqua patch behind the hair, blush at the cheek.
2. Lashes, 1:1, white: one closed eye in profile: a stroke for the brow, one for the lid, six short tapered lash flicks; aqua patch behind.
3. Manicure, 4:3, mist: one hand seen from the side resting on a folded towel, fingers together as one shape with a thumb; aqua patch at the fingertips.
4. Dark band, 16:9, `#173F3D`, line `#91D7D2`: a cup on a saucer, one long curl of steam crossing the frame; patches in `#245B59`.
5. Gift, 3:2, mint: a small box whose bow is two broad looping strokes; aqua patch on the lid.
6. Massage returns, 2:3, mist: a person seen from behind, hair in a bun, shoulders relaxed, a towel across the back; light aqua patch on the towel.

---

## 3. Gouache Moments (paint)

**Idea:** small painted scenes of how a visit feels (a robe, a resting hand, a quiet corner) in opaque brushwork with no faces.

**Recipe:** no line. Loose painted masses, each built from two tones with no blending. Visible flat-brush drag on bare tinted paper (mint or sand). Aqua and light aqua for main masses, deep teal for shade, white for towels, warm accents up to 15%. One skin tone per image from a fixed four (`#F0D2C0`, `#D6A583`, `#A56E4C`, `#6A452F`), rotated so the mix is designed, not left to chance. People cropped or turned away; hands as simple shapes, nails as single dabs; feet stay in slippers.

**Use:** home and service heroes (capsule, 50px XL), landing pages, paid social and email heroes, seasonal campaigns, journal headers. **Not:** icons, steps, the chooser, anything under 200px, location pages, any interior that could read as "our room".

**With photography:** the one the shoot displaces. Photos take the heroes; paintings retreat to journal and seasonal work.

**Risks:** closest to the model's default soft-painting look, so the likeliest to be called "too AI" again; brush scale and saturation drift; pink creep; spa clichés sneaking back; two of my six subjects include a hand and must be finger-counted.

**Consistency:** prefix fixes brush scale and light direction; two papers only; skin tone named by hex; review the six side by side and regenerate outliers.

**Master style prompt**

> Gouache painting on smooth tinted paper, with the flat [PAPER] paper left bare as the background. Opaque matte paint laid in broad flat-brush strokes about one twentieth of the image width, with visible brush drag and dry-brush edges; shapes slightly loose rather than exact. Each form is built from two tones only, a light and a shade, set side by side with no blending, no airbrush, no gradients, no glow, no outlines and no ink line. Soft daylight from the upper left; any shadow is one flat shape of deep teal. Palette: aqua #65C5C3 and light aqua #91D7D2 for the main masses (about 45%), deep teal #245B59 for shade and dark objects (25%), white #FFFFFF for towels and highlights (15%), warm accents of blush #F4D6D0, sand #EFE6DA and one skin tone [SKIN] (15% at most), ink #17262E only in the smallest marks. One focal subject, large quiet areas, no room detail beyond a plain wall band and floor band. People are cropped or turned away so no face shows; hands are simple painted shapes with fingers resting together. [SHARED TAIL] Subject:

**Subjects**
1. Home hero, 2:3, mint, skin `#A56E4C`: a person seen from behind in a white robe, hair in a loose bun, shoulders relaxed, plain aqua wall.
2. Manicure, 4:3, sand, skin `#6A452F`: one hand flat on a folded white towel, seen from above, fingers together, each nail a single dab of blush; a deep teal polish bottle beside it.
3. Pedicure, 3:2, mint, skin `#F0D2C0`: lower legs crossed at the ankle, feet in closed white slippers on a plain footrest, a folded towel beside.
4. Facial, 1:1, mint: folded white towels, a dropper bottle and a glass of water on a small round table, light aqua wall.
5. Winter hand care journal header, 16:9, sand: a hand cream tube, deep teal knitted mittens and a white mug.
6. Gift card campaign, 4:3, mint, skin `#D6A583`: a hand in a deep teal knitted sleeve holding out a plain aqua card, seen from the side, fingers together along the card edge.

---

## Verdict

**Safest to generate well:** Cut Paper. No hands, no faces, flat named colours, and its failures (a stray shadow, a wrong hue) can be fixed in post.

**Most distinctive:** Ribbon Line. It is the only one a competitor could not buy off a shelf, because it comes from the swan's own stroke. It is also the hardest to hold across fifty images.

**How I would use them:** Cut Paper and Ribbon Line as one system (shape for interface and small sizes, line for brand moments). Gouache Moments is a campaign layer with an expiry date. Nothing here is proven until six images per direction are generated and laid side by side.
