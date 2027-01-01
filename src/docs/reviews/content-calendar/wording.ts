/**
 * The draft wording for the content calendar, word for word as it was cleared for search on December 31, 2026. The owner has
 * not approved any of it. Each key is the channel and the day.
 */
export interface Words {
  text: string;
  /** Google: the wording to use if Google turns the first one down. */
  backup?: string;
  /** A carousel's slides, in order. */
  slides?: string[];
  /** Where the Google button goes. The end of the address shows which post a visit came from. */
  link?: string;
  /** Apple Maps: the line above the text. */
  heading?: string;
  /** Apple Maps: the photo's description. */
  alt?: string;
  /** What the photo or video shows. */
  photo?: string;
}

export const wording: Record<string, Words> = {
  'google 2027-01-04': {
    text: 'Pedicure in Newburyport, in a client’s words: “I have been going to Meraki in Newburyport for the last couple of years for pedicures. … The technicians are professional, thorough, kind and skilled.” (Charlie R., Google review) Every pedicure gets a disposable, single-use liner.',
    link: 'https://www.merakispainc.com/book/?location=newburyport&service=signature-pedicure&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-newburyport&utm_content=pedicure-review',
  },
  'google 2027-01-05': {
    text: 'Start the new year with a pedicure in Lynnfield: the Signature Pedicure is a warm soak, nail and cuticle care, an orange scrub, a callus buff, a massage and polish, with a disposable liner every time.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield&service=signature-pedicure&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-lynnfield&utm_content=new-year-pedicure',
  },
  'social 2027-01-05': {
    text: 'Your first pedicure of 2027.\n\nHere’s what goes into a Signature Pedicure: a warm soak, nail and cuticle care, an orange scrub, a callus buff and a massage, then polish in the color you choose.\n\nAt both our Newburyport and Lynnfield salons. Reserve your experience through the link in our bio.',
    photo: 'One Signature Pedicure from soak to polish, 10 to 15 seconds, feet and hands only.',
  },
  'nextdoor 2027-01-06': {
    text: 'Hello, neighbors. If you’re coming to see us for the first time, here’s a tip: the doors in our plaza don’t show suite numbers, so look for Meraki on the door. You can park anywhere in the lot.\n\nWe’re a nail salon at 25 Storey Ave in Newburyport, open seven days, and until 7 PM on weekdays. If you have a day and time in mind, it’s best to book ahead.',
    photo: 'The Newburyport door with the Meraki name showing.',
  },
  'social 2027-01-07': {
    text: 'Regular polish or gel on your toes?\n\nFor regular polish, book a Signature Pedicure. For gel, book a Gel Pedicure. Gel is cured before you leave, so there’s no drying time.\n\nWhich one do you usually go for? Tell us in the comments.',
    photo: 'One finished pedicure, close up, in a color a client chose.',
  },
  'social 2027-01-09': {
    text: 'A fresh liner for every pedicure.\n\nEvery basin gets a new, single-use liner, and we spray disinfectant between guests. Metal tools are sterilized in a medical-grade autoclave, and files and buffers are thrown away after your service.\n\nSave this for your next pedicure day.',
    photo: 'The pedicure chairs at either salon, clean and empty, with a new liner in the basin.',
  },
  'google 2027-01-11': {
    text: 'Nail salon in Newburyport, and what to expect: book online, park anywhere in the plaza lot and look for Meraki on the door. Your appointment time is reserved just for you, tools are sterilized in a medical-grade autoclave, and files are single-use.',
    link: 'https://www.merakispainc.com/book/?location=newburyport&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-newburyport&utm_content=what-to-expect',
  },
  'google 2027-01-12': {
    text: 'Facials and HydraFacials in Lynnfield for a winter refresh: choose a facial, from a quick Express Facial to hydrating treatments, or a Signature or Platinum HydraFacial. Esthetician appointments are limited, so book ahead.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield&service=facials&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-lynnfield&utm_content=facials-hydrafacials',
  },
  'social 2027-01-12': {
    text: 'First time here? This is how to find us.\n\nNewburyport: 25 Storey Ave. Park anywhere in the plaza lot, then look for Meraki on the door.\n\nLynnfield: 28 Broadway, on Route 1 South, next to Nova Adventure Park. Complimentary parking for guests.\n\nSave this for your first visit.',
    photo: 'Walking from the car to the door at each salon, a few seconds each. In Lynnfield, film Meraki’s own parking and door.',
  },
  'social 2027-01-14': {
    slides: [
      'Your first visit, step by step',
      'Book online. Choose your salon, your service and a time.',
      'Arrive 15 minutes early to check in and choose your color.',
      'Tell us about any allergies or health conditions before we start.',
      'Sit back. Your time is reserved just for you.',
    ],
    text: 'New to Meraki Spa? Here’s how a first visit goes.\n\nTools are individually packaged, sealed and sterilized in a medical-grade autoclave. Files and buffers are used once, then thrown away.\n\nReserve your experience through the link in our bio.',
    photo: 'The front desk, the polish wall, a sealed tool pouch and a manicure in progress, one for each slide after the first.',
  },
  'social 2027-01-16': {
    text: 'Facials and HydraFacials, in Lynnfield only.\n\nChoose from six facials, starting with a 25-minute Express Facial, or book a Signature or Platinum HydraFacial.\n\nOur esthetician’s appointments are limited each week, so plan ahead. Reserve your experience through the link in our bio.',
    photo: 'The Lynnfield treatment room, made up and ready, with no client in it.',
  },
  'google 2027-01-18': {
    text: 'Gel X nails in Newburyport: soft-gel tips, shaped to the length you want and bonded to your natural nails with gel. You get length without acrylic, and gel color is included. A full set is $90. Add a removal when you book if you have gel or acrylic on now.',
    link: 'https://www.merakispainc.com/book/?location=newburyport&service=gel-x-full-set&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-newburyport&utm_content=gel-x-jan',
    photo: 'One finished Gel X set done in Newburyport, close up.',
  },
  'google 2027-01-19': {
    text: 'Gel X nails in Lynnfield, as long or as short as you like. Choose your length and shape at your visit, and your technician can help you decide. A full set is $90 with gel color. When your nails grow out, book a refill instead of a new set. Complimentary parking for guests.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield&service=gel-x-full-set&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-lynnfield&utm_content=gel-x-jan',
    photo: 'A different Gel X set, done in Lynnfield, in another shape.',
  },
  'social 2027-01-19': {
    text: 'How much do Gel X nails cost?\n\nA full set is $90 with gel color included, and a refill is $80. Prices are the same at both our Newburyport and Lynnfield salons.\n\nYou choose the length and shape at your visit. Soft-gel tips are bonded to your natural nails with gel and cured under an LED lamp.\n\nShort and round, or long and almond? Tell us in the comments.',
    photo: 'Tips being sized, shaped and cured, ending on the finished set. Name the shapes that are really in the video.',
  },
  'social 2027-01-21': {
    slides: [
      'Gel X or acrylic?',
      'Gel X: soft-gel tips, bonded with gel and cured under an LED lamp. Full set $90, gel color included.',
      'Acrylic: a liquid and a powder, shaped over your nail or a tip. Full set $65 with regular polish, $80 with gel polish.',
      'Both: you choose the length and shape, and book a refill as your nails grow.',
      'Not sure? Ask at your visit. Your technician can help you decide.',
    ],
    text: 'Gel X or acrylic? They both add length, but they’re made differently.\n\nSwipe for how each one works and what it costs. We do both at our Newburyport and Lynnfield salons.\n\nSave this for when you’re ready to book.',
    photo: 'One real Gel X set and one real acrylic set, in the same light.',
  },
  'social 2027-01-23': {
    text: 'Length you didn’t have to wait for.\n\nA Gel X set, finished in the color our client chose.\n\nLike this one? Save it and show your technician at your visit.',
    photo: 'One finished Gel X set, hands relaxed, plain background. Name the salon in the location tag.',
  },
  'google 2027-01-25': {
    text: 'Brazilian wax in Newburyport? Let the hair grow to about a quarter of an inch first, roughly the length of a grain of rice. A Brazilian is $70, in a private room and with no double-dipping. First time? Tell us when you arrive, and we’ll explain each step before we start.',
    backup:
      'Waxing in Newburyport? Let the hair grow to about a quarter of an inch first. We wax brows, face, body and bikini, with no double-dipping. Bikini and Brazilian waxing is done in a private room. First time? Tell us when you arrive, and we’ll explain each step before we start.',
    link: 'https://www.merakispainc.com/book/?location=newburyport&service=bikini-brazilian-waxing&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-newburyport&utm_content=brazilian-wax',
    photo: 'Warm wax, clean wooden sticks and folded towels, with no person in it. Not the photo used on January 28.',
  },
  'google 2027-01-26': {
    text: 'Choosing a manicure in Lynnfield? The Signature Manicure is $30, with shaping, cuticle care, a hand massage and polish. The Gel Manicure is $45, with a soak, a hot towel and a massage, and the gel is cured before you leave. Not sure? Call us and we’ll help you choose.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield&service=nails-and-pedicures&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-lynnfield&utm_content=signature-manicure',
    photo: 'A manicure in progress at a Lynnfield station, hands only.',
  },
  'social 2027-01-26': {
    text: 'Express, Signature or gel?\n\nExpress Manicure, $25: shaping, cuticles pushed back and polish.\nSignature Manicure, $30: shaping, full cuticle care, a hand massage and polish.\nGel Manicure, $45: a soak, cuticle care, shaping, gel polish, a hot towel and a massage.\n\nSave this for the next time you book.',
    photo: 'A few seconds of each manicure, with its name on the screen.',
  },
  'nextdoor 2027-01-27': {
    text: 'Hello from your neighbors at 28 Broadway. We’re the nail salon on Route 1 South, next to Nova Adventure Park, and parking is complimentary for guests.\n\nIf you’ve been meaning to stop in, we do manicures, pedicures, lashes and waxing, plus facials, which we offer only in Lynnfield. We’re open seven days. If you have a day and time in mind, booking ahead is best.',
    photo: 'The front of the Lynnfield salon.',
  },
  'social 2027-01-28': {
    slides: [
      'How long does hair have to be to wax?',
      'About a quarter of an inch, roughly the length of a grain of rice.',
      'Do you shave? Stop now, and book your wax for two to three weeks from today.',
      'On the day, come with clean, dry skin and skip lotion and oil. First wax? Tell us, and we’ll explain each step.',
    ],
    text: 'How long does hair have to be to wax? About a quarter of an inch.\n\nAfter shaving, that usually takes two to three weeks. If you stop shaving today, that’s about mid-February. Go by the length, not the date.\n\nIf you use retinol or acne medication, please tell us before your appointment.\n\nWaxing is on the menu at both our Newburyport and Lynnfield salons. For the full guide, visit the journal at merakispainc.com.',
    photo: 'Warm wax, clean wooden sticks and folded towels. No body photos.',
  },
  'social 2027-01-30': {
    text: 'From our Google reviews:\n\n“All of the technicians take their time, are highly skilled and very helpful. I have been to both locations and they are so clean and have a huge assortment of polish colors as well as options.”\n\nLaura D., October 2024\n\nThank you, Laura. Reserve your experience through the link in our bio.',
    photo: 'The polish wall at either salon.',
  },
  'google 2027-02-01': {
    text: 'Valentine’s nails in Newburyport: a gel manicure in a classic red, a soft pink or the color you choose. It’s $45, and the gel is cured before you leave. Have a shade in mind? Bring a photo. Valentine’s Day is a Sunday this year, and spots fill quickly, so book ahead.',
    link: 'https://www.merakispainc.com/book/?location=newburyport&service=nails-and-pedicures&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-newburyport&utm_content=valentines-nails',
    photo: 'A real red or pink gel manicure done in Newburyport, one color, no design.',
  },
  'google 2027-02-02': {
    text: 'Valentine’s nails in Lynnfield: choose a gel manicure, dip powder or a Gel X set, then add a French finish or nail art. We’re open Saturday, February 13, from 9 AM to 6 PM, and Sunday, February 14, from 10 AM to 5 PM. Book early to get the time you’d like.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield&service=nails-and-pedicures&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-lynnfield&utm_content=valentines-nails',
    photo: 'A different set from the Newburyport post, done in Lynnfield.',
  },
  'social 2027-02-02': {
    text: 'Three looks for Valentine’s Day.\n\n1. Red gel, short and simple\n2. A soft pink\n3. A longer Gel X set\n\nWhich one is yours? Tell us 1, 2 or 3.',
    photo: 'Three finished sets, a few seconds each, numbered on the screen.',
  },
  'nextdoor 2027-02-03': {
    text: 'A note for anyone making plans for Valentine’s weekend: February 14 is a Sunday this year, and we’ll be open from 10 to 5. Saturday hours are 9 to 6.\n\nIf you’d like your nails or lashes done before then, booking a little ahead is a good idea. You’ll find us at 25 Storey Ave in Newburyport. Park anywhere in the lot and look for Meraki on the door.',
    photo: 'A finished Valentine’s set done in Newburyport.',
  },
  'social 2027-02-04': {
    text: 'Valentine’s Day is a Sunday this year.\n\nIf you’d like your nails done for the weekend, book early. Spots fill quickly.\n\nWe’re open Saturday, February 13, from 9 to 6, and Sunday, February 14, from 10 to 5, at both salons. Reserve your experience through the link in our bio.',
    photo: 'A red or pink polish bottle beside a finished hand.',
  },
  'social 2027-02-06': {
    text: 'Have a photo of nails you love? Bring it.\n\nIt’s the fastest way to agree on the shape and the color. If you’d like any extras, we’ll confirm the price with you before we start.\n\nSave a few ideas now, and show us at your visit.',
    photo: 'A client’s phone with a nail photo, beside the matching finished set, one color, no design. Both are Meraki’s own work.',
  },
  'google 2027-02-08': {
    text: 'Lash extensions in Newburyport, in three sets: classic for a natural look, light volume for soft fullness, and Russian volume for the fullest look. Full sets start at $175, and any of the three is a good place to start. Come with clean lashes and no mascara.',
    link: 'https://www.merakispainc.com/book/?location=newburyport&service=lashes&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-newburyport&utm_content=lash-extensions',
    photo: 'A real lash set done at Meraki, close up, no filter.',
  },
  'google 2027-02-09': {
    text: 'First visit to a nail salon in Lynnfield? Come 15 minutes early to check in and choose your color. Tell us about any allergies before we start, and we’ll confirm the price of any extras with you first. We’re on Route 1 South, next to Nova Adventure Park. Complimentary parking for guests.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-lynnfield&utm_content=what-to-expect',
    photo: 'The Lynnfield front desk or nail stations, clean and bright, with no faces.',
  },
  'social 2027-02-09': {
    text: 'Classic, light volume or Russian volume?\n\nClassic: one extension on each natural lash.\nLight volume: a fan of two to three, softer and fuller.\nRussian volume: a fan of four or more, our fullest set.\n\nAll three are offered at both salons. Save this, and bring your questions.',
    photo: 'The three finished sets, one after another, each with its name on the screen.',
  },
  'social 2027-02-11': {
    text: 'Not sure what they’d like? Let them choose.\n\nA Meraki gift card is good for any service on our menu, at either salon. Buy it online and send it in minutes.\n\nThe link is in our bio.',
    photo: 'A real gift card with a finished manicure beside it.',
  },
  'nextdoor 2027-02-12': {
    text: 'Home for school vacation week? We’re open our regular hours at 28 Broadway in Lynnfield, including Presidents’ Day: 9:30 AM to 7 PM, Monday to Friday.\n\nKids are welcome too. Our junior and mini menu has manicures, pedicures and polish: Junior for ages 10 to 14, and Sweet Mini for ages 9 and under. We recommend that a parent or guardian stays with them. Complimentary parking for guests.',
    photo: 'A child’s finished polish, hands only, with a parent’s OK.',
  },
  'social 2027-02-13': {
    text: 'A few Valentine’s nails from this week.\n\nReds and pinks, all done at our Newburyport and Lynnfield salons.\n\nSend this to the friend who’d pick the red.',
    photo: 'Three or four real sets finished that week, with no nail art.',
  },
  'google 2027-02-15': {
    text: 'Gel pedicure in Newburyport, ready for your trip: pick a color, and the gel is cured before you leave, so there’s no drying time. It’s $65. Prefer regular polish? A Signature Pedicure comes with a warm soak, an orange scrub, a callus buff and a massage.',
    link: 'https://www.merakispainc.com/book/?location=newburyport&service=gel-manicure-pedicure&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-newburyport&utm_content=gel-pedicure-feb',
    photo: 'A finished gel pedicure in a bright color, done in Newburyport.',
  },
  'google 2027-02-16': {
    text: 'Heading somewhere warm? Book a gel pedicure in Lynnfield before you go. It’s $65, and the gel is cured under an LED lamp while you’re here. If you’re wearing gel already, add a removal so we can allow the time. Every pedicure gets a fresh, single-use liner.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield&service=gel-manicure-pedicure&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-lynnfield&utm_content=gel-pedicure-feb',
    photo: 'A finished gel pedicure done in Lynnfield, in a different color.',
  },
  'social 2027-02-16': {
    text: 'Sandals in your suitcase? Start with your toes.\n\nWith a Gel Pedicure, the gel is cured before you leave, so there’s no drying time.\n\nGel Pedicures are $65 at both our Newburyport and Lynnfield salons. Reserve your experience through the link in our bio.',
    photo: 'Gel polish going on and curing under the lamp, ending on the finished toes.',
  },
  'social 2027-02-18': {
    slides: [
      'Look after your gel while you’re away',
      'Use a drop of cuticle oil once a day.',
      'Put on hand cream after washing your hands.',
      'Open cans with the pads of your fingers, not your nails.',
      'Don’t pick or peel. Book a removal when you’re home.',
    ],
    text: 'Heading away soon? Four small habits help keep a gel manicure looking its best.\n\nHow long it lasts depends on your nails and what your hands do all day.\n\nSave this and pack the cuticle oil.',
    photo: 'A finished gel manicure holding a passport cover, sunglasses or a coffee.',
  },
  'social 2027-02-20': {
    text: 'The hardest part is picking a color.\n\nCome 15 minutes early and take your time with our polish and dip powder colors. If you have a shade in mind, show us a photo.\n\nWhat color are you wearing right now?',
    photo: 'The polish wall, straight on, in daylight. A new one, not the photo from January 30.',
  },
  'google 2027-02-22': {
    text: 'Gel manicure in Newburyport, $45: a soak, cuticle care, shaping, gel polish, a hot towel and a massage. The gel is cured before you leave, so there’s no drying time. Already wearing gel? Add a removal when you book, so we can allow the time.',
    link: 'https://www.merakispainc.com/book/?location=newburyport&service=gel-manicure-pedicure&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-newburyport&utm_content=gel-manicure',
    photo: 'A finished gel manicure in a spring color, done in Newburyport.',
  },
  'google 2027-02-23': {
    text: 'Brow lamination in Lynnfield, $80: we set your brow hairs in a brushed-up shape, so your brows look fuller and more even. The shape lasts about six to eight weeks. Add brow tinting for color, or a brow wax to tidy the outline. Come in without brow makeup if you can.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield&service=brow-lamination&utm_source=google&utm_medium=organic&utm_campaign=gbp-post-lynnfield&utm_content=brow-lamination',
    photo: 'One real brow lamination done in Lynnfield, brows only, no filter.',
  },
  'social 2027-02-23': {
    text: 'Brow lamination, in Lynnfield only.\n\nWe set your brow hairs in a brushed-up shape, so your brows look fuller and more even. It works with your own hairs, and the shape lasts about six to eight weeks.\n\nIt’s $80. Reserve your experience through the link in our bio.',
    photo: 'Brows before, during and after, same light and angle, client’s OK on file.',
  },
  'social 2027-02-25': {
    text: 'Gel manicures from the past few weeks.\n\nA Gel Manicure is $45 at both salons, with a soak, cuticle care, a hot towel and a massage.\n\nWhich color would you wear first? Tell us in the comments.',
    photo: 'Four real gel manicures in different colors, from both salons.',
  },
  'social 2027-02-27': {
    text: 'What would you like to see here in March?\n\nMore nail looks, tips for between visits, or answers to your questions about lashes, brows or waxing?\n\nTell us in the comments. We’re planning next month now.',
    photo: 'A relaxed photo of either salon in daylight, or the team if everyone in it agrees.',
  },
  // Apple Maps: one showcase for each salon, so the key names the salon too.
  'apple 2027-01-11 newburyport': {
    heading: 'Pedicures in Newburyport',
    text: 'A Signature Pedicure: a warm soak, nail and cuticle care, an orange scrub, a callus buff, a massage and polish.',
    link: 'https://www.merakispainc.com/book/?location=newburyport',
    photo: 'A finished pedicure with regular polish, done in Newburyport. Feet only, on a clean towel or footrest, in daylight.',
    alt: 'Finished pedicure with glossy polish at Meraki Spa in Newburyport',
  },
  'apple 2027-01-11 lynnfield': {
    heading: 'Facials and HydraFacials in Lynnfield',
    text: 'From an Express Facial to a Platinum HydraFacial. Our esthetician’s appointments are limited each week, so book ahead.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield',
    photo: 'The Lynnfield facial room, with the bed made up and the lights on. No guest and no product labels in view.',
    alt: 'Facial treatment room at Meraki Spa in Lynnfield, with the treatment bed made up',
  },
  'apple 2027-02-01 newburyport': {
    heading: 'Valentine’s nails in Newburyport',
    text: 'A gel manicure in red, pink or the color you choose, cured before you leave. Have a shade in mind? Bring a photo.',
    link: 'https://www.merakispainc.com/book/?location=newburyport',
    photo: 'A real red gel manicure done in Newburyport. One or two hands, plain background.',
    alt: 'Red gel manicure done at Meraki Spa in Newburyport',
  },
  'apple 2027-02-01 lynnfield': {
    heading: 'Valentine’s nails in Lynnfield',
    text: 'Choose gel, dip powder or Gel X, then add a French finish or nail art. Open Saturday, Feb 13, and Sunday, Feb 14.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield',
    photo: 'A real pink set with nail art, done in Lynnfield.',
    alt: 'Pink nails with nail art done at Meraki Spa in Lynnfield',
  },
  'apple 2027-02-15 newburyport': {
    heading: 'A gel pedicure before your trip',
    text: 'Gel pedicures in Newburyport: pick a color, and the gel is cured before you leave, so there’s no drying time.',
    link: 'https://www.merakispainc.com/book/?location=newburyport',
    photo: 'A finished gel pedicure in a bright color, done in Newburyport.',
    alt: 'Bright gel pedicure done at Meraki Spa in Newburyport',
  },
  'apple 2027-02-15 lynnfield': {
    heading: 'Going away? Start with a gel pedicure',
    text: 'Book a gel pedicure in Lynnfield before you go. Wearing gel already? Add a removal, so we can allow the time.',
    link: 'https://www.merakispainc.com/book/?location=lynnfield',
    photo: 'A finished gel pedicure in a soft color, done in Lynnfield.',
    alt: 'Gel pedicure in a soft color done at Meraki Spa in Lynnfield',
  },
};
