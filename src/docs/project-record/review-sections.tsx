/**
 * Start Here › How to review: a short walk for someone who has never used
 * Storybook. Three steps to set up, then the pages in order.
 */
import { familyImage } from '../../data/generatedImages';
import { portraits, teamPhotos } from '../../v2/data/images';
import { locationsV2 } from '../../v2/data/site';
import { Card, CardGrid, Cta, CtaRow, NOV15, PageHeader, Steps, docs, published, story } from '../components';

const nov15 = (page: string) => `${NOV15}/${page}`;

export const ReviewHero = () => (
  <PageHeader
    eyebrow="How to review"
    title={
      <>
        Twenty minutes, six pages, <em>three kinds of note</em>
      </>
    }
    lead="You do not need to know anything about Storybook or code. Open a page, look at it the way a guest would, and tell us what to keep, what to change and what is wrong. The most valuable thing you can catch is a fact we got wrong."
    chips={['About 20 minutes', 'A laptop, then your phone', 'Keep · Change · Wrong fact']}
    actions={
      <CtaRow>
        <Cta kind="primary" href={story(nov15('Home'), 'Desktop')}>
          Start with the home page
        </Cta>
        <Cta kind="secondary" href={docs('Project record/Nov 23 · Launch readiness')}>
          This round’s questions
        </Cta>
      </CtaRow>
    }
  />
);

export const SetUp = () => (
  <Steps
    items={[
      {
        title: 'Open a page from the sidebar',
        body: (
          <>
            On the left, open <b>Site pages</b>, then a page such as <b>Home</b>. Each page lists its views underneath: Desktop 1440, Tablet 768, Mobile 390 and Side by side.
          </>
        ),
      },
      {
        title: 'Make it full screen',
        body: (
          <>
            Use the full screen button at the top right of the page area, or press <b>Alt + F</b> (<b>Option + F</b> on a Mac). The same again brings the sidebar back.
          </>
        ),
      },
      {
        title: 'Look at the phone view too',
        body: (
          <>
            Most guests will arrive on a phone. Open the view named <b>Mobile</b>, which shows the page 390 pixels wide, about the width of an iPhone.
          </>
        ),
      },
      {
        title: 'Write down what you notice',
        body: 'One line per note is plenty. Say which page, and whether it was the desktop or the phone view.',
      },
    ]}
  />
);

export const ReviewPages = () => (
  <CardGrid min={290}>
    <Card
      image={portraits.nails}
      imageFocus="50% 20%"
      eyebrow="1 · Start here"
      title="Home"
      look="the first screen. Does it sound like Meraki? Is it obvious how to book and where the salons are?"
      href={story(nov15('Home'), 'Desktop')}
      cta="Desktop"
      links={[['Mobile', story(nov15('Home'), 'Mobile')]]}
    />
    <Card
      image={familyImage('nails-and-pedicures') ?? portraits.nails}
      eyebrow="2 · The menu"
      title="Services"
      look="names, prices and times against what you charge today. This is where a wrong fact is most likely."
      href={story(nov15('Services'), 'Family Hub Nails')}
      cta="Nails & pedicures"
      links={[
        ['Lashes', story(nov15('Services'), 'Family Hub Lashes')],
        ['All services', story(nov15('Services'), 'Index')],
        ['Mobile', story(nov15('Services'), 'Family Hub Lashes Mobile')],
      ]}
    />
    <Card
      image={locationsV2[0].photos[0]}
      eyebrow="3 · Each salon"
      title="Locations"
      look="hours, address and phone, what each salon offers, and the directions and parking notes that still need your detail."
      href={story(nov15('Locations'), 'Lynnfield')}
      cta="Lynnfield"
      links={[
        ['Newburyport', story(nov15('Locations'), 'Newburyport')],
        ['Mobile', story(nov15('Locations'), 'Lynnfield Mobile')],
      ]}
    />
    <Card
      image={portraits.relaxed}
      imageFocus="50% 20%"
      eyebrow="4 · The path to an appointment"
      title="Booking"
      look="the four choices and the summary before Meevo. Would a first-time guest know what to do next?"
      href={story(nov15('Booking'), 'Start')}
      cta="From the start"
      links={[
        ['With a service chosen', story(nov15('Booking'), 'Service pre-selected')],
        ['Mobile', story(nov15('Booking'), 'Mobile')],
      ]}
    />
    <Card
      image={teamPhotos.esthetician}
      imageFocus="50% 25%"
      eyebrow="5 · Who you are"
      title="About & visit"
      look="the About page reads as a draft on purpose. Tell us the real story, and check the gift card and policy wording."
      href={story(nov15('About & visit'), 'About')}
      cta="About"
      links={[
        ['Gift cards', story(nov15('About & visit'), 'Gift Cards')],
        ['FAQs', story(nov15('About & visit'), 'FAQs')],
        ['Spa policies', story(nov15('About & visit'), 'Policies')],
      ]}
    />
    <Card
      image={familyImage('lashes') ?? portraits.lashes}
      eyebrow="6 · Guides"
      title="Journal"
      look="the list of planned articles. Which questions do guests really ask at the desk?"
      href={story(nov15('Journal'), 'Index')}
      cta="Journal"
      links={[
        ['An article', story(nov15('Journal'), 'Article')],
        ['Content plan', docs('Research/Content strategy')],
      ]}
    />
  </CardGrid>
);

export const WhatToLookAt = () => (
  <CardGrid min={180}>
    <Card eyebrow="Facts" title="Is it true?" tone="mint">
      Prices, times, hours, addresses, what is offered where. If it is wrong, that is the note we most need.
    </Card>
    <Card eyebrow="Words" title="Does it sound like you?" tone="mint">
      Would you say this to a guest at the desk? Flag anything too formal, too salesy or simply not you.
    </Card>
    <Card eyebrow="Order" title="First things first?" tone="mint">
      What is it, what does it cost, how long does it take, where can I get it. Are those answered early?
    </Card>
    <Card eyebrow="Photos" title="Is the style right?" tone="mint">
      The people are placeholders. Judge the style: one person, a flat color behind, a real smile.
    </Card>
    <Card eyebrow="Booking" title="Is the next step obvious?" tone="mint">
      From any screen, can you tell how to book without hunting for it?
    </Card>
  </CardGrid>
);

export const OnPurpose = () => (
  <CardGrid min={300}>
    <Card eyebrow="Placeholder" title="The people in the photos are not real" tone="outline">
      Portraits and team photos are generated to show the style. The salon interiors and the gift cards are real.
    </Card>
    <Card eyebrow="Draft" title="Some copy is waiting on you" tone="outline">
      The About story, parking and directions, gift card terms and care advice are neutral drafts until Meraki supplies or approves them.
    </Card>
    <Card eyebrow="By design" title="Links inside a page do not go anywhere" tone="outline">
      Storybook shows one page at a time. To click from page to page, use the working prototype link below.
    </Card>
    <Card eyebrow="By design" title="Booking stops before Meevo" tone="outline">
      The chooser ends with a summary and a link to your existing Meevo booking page. Nothing is booked from the prototype.
    </Card>
    <Card eyebrow="By design" title="Massage cannot be booked" tone="outline">
      It is shown as returning to Lynnfield in January 2027, with no menu or button until you confirm the details.
    </Card>
  </CardGrid>
);

export const Feedback = () => (
  <CardGrid min={300}>
    <Card eyebrow="Say" title="Keep">
      “Home, mobile: keep the reviews section.” Knowing what works stops us changing it by accident.
    </Card>
    <Card eyebrow="Say" title="Change">
      “Locations, Lynnfield: the photo should be the front desk.” Say what you expected to see instead.
    </Card>
    <Card eyebrow="Say" title="Wrong fact" tone="deep">
      “Services, lashes: the two-week refill is a different price.” Give the right value and we fix it at the source.
    </Card>
  </CardGrid>
);

export const WorkingSite = () => (
  <CtaRow>
    <Cta kind="secondary" href={published.latest}>
      Open the latest working prototype
    </Cta>
    <Cta href={published.currentSite}>Today’s merakispainc.com</Cta>
  </CtaRow>
);
