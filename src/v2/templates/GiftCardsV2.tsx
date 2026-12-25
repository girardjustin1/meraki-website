import { LOOK } from '../../data/look';
import { site } from '../../data/site';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { DarkBand, FaqSection } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { CheckChip, CheckList, MaskedImage, Pill, SectionIntro, TextLink, type Crumb } from '../components/ui';
import { giftArt } from '../data/images';
import { giftCardFaqs, giftCardPendingFaqs } from '../data/faqs';
import { locationsV2, mainFamilies } from '../data/site';
import { HubCards, PageHead, planVisitCrumbs } from './PlanVisitV2';
import c from './company.module.css';
import g from './giftCards.module.css';

export const giftCardsCrumbs: Crumb[] = [...planVisitCrumbs, { label: 'Gift cards', href: '/gift-cards/' }];

const steps = [
  { title: 'Buy it online', body: 'Open our online gift card page and follow the steps. It takes a few minutes.', image: giftArt.byPhone },
  { title: 'Send it', body: 'Send it to someone you love, or keep it for yourself. Either way, it is time well spent.', image: giftArt.given },
  { title: 'They book a visit', body: 'The card works for any service on the menu, in Lynnfield or in Newburyport.', image: giftArt.atDesk },
];

/** The step pictures and the picture band belong to the painted look; the photo look keeps the plain steps. */
const illustrated = LOOK === 'painted';

/** Massage is not offered yet, so it is not promised here. */
const coveredFamilies = mainFamilies.filter((f) => f.slug !== 'massage');

/** `button` says which one was tapped, sent with gift_card_click (src/lib/analytics.ts). */
const BuyButton = ({ button, variant = 'solid' }: { button: string; variant?: 'solid' | 'light' }) => (
  // Cobalt is kept for booking, so this is the teal pill.
  <Pill href={site.giftUrl} variant={variant} rel="noopener" data-gift-button={button}>
    Buy a gift card
  </Pill>
);

export function GiftCardsV2() {
  return (
    <ShellV2 currentPath="/gift-cards/">
      <PageHead
        crumbs={giftCardsCrumbs}
        title="Gift cards for *any service*"
        lead="A Meraki gift card works for any service at either salon, and you can send one online in minutes. A treat for someone you love, including you."
        image={giftArt.envelope}
        ratio="3 / 2"
        actions={
          <>
            <BuyButton button="gift-page-hero" />
            <TextLink href="#how">How it works</TextLink>
          </>
        }
      />

      <section id="how" className={`container ${c.section} ${c.anchor}`} aria-labelledby="how-title">
        <SectionIntro id="how-title" title="How it works, in *three steps*" />
        <ol className={c.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={illustrated ? `${c.step} ${g.pictureStep}` : c.step}>
              {illustrated && <MaskedImage image={step.image} shape="card" ratio="4 / 3" className={g.stepMedia} />}
              <span className={c.stepNum} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className={c.sectionActions}>
          <BuyButton button="gift-page-steps" />
        </div>
      </section>

      {illustrated && (
        <section className={`container ${c.section}`} aria-labelledby="gift-moment">
          <div className={g.moment}>
            <MaskedImage image={giftArt.friends} shape="xl" ratio="3 / 2" className={g.momentMedia} />
            <div className={g.momentCopy}>
              <h2 id="gift-moment">
                <Accent text="Easy to give, *nice to get*" />
              </h2>
              <p>One card, any service, either salon. They choose what they would like best and when.</p>
              <CheckList items={['Good for any service on the menu', 'Use it in Lynnfield or Newburyport', 'Buy online and send it by email']} />
              <BuyButton button="gift-page-moment" />
            </div>
          </div>
        </section>
      )}

      <DarkBand id="covers" title="What a gift card *covers*" lead="Any service on the menu, at either salon. It is theirs to spend on whatever they like best.">
        <div className={c.covers}>
          <div className={c.coversCol}>
            <h3>Any service</h3>
            <ul className={c.coverChips}>
              {coveredFamilies.map((f) => (
                <li key={f.slug}>
                  <CheckChip href={`/services/${f.slug}/`} onDark>
                    {f.name}
                  </CheckChip>
                </li>
              ))}
            </ul>
            <TextLink href="/services/" onDark>
              See the full menu
            </TextLink>
          </div>
          <div className={c.coversCol}>
            <h3>Either salon</h3>
            <CheckList
              onDark
              items={[
                ...locationsV2.map((l) => (
                  <>
                    <a href={url(`/locations/${l.slug}/`)}>Meraki Spa {l.name}</a>: {l.street}, {l.city}
                  </>
                )),
                'Facials and HydraFacials are offered in Lynnfield',
                'Gratuity is paid separately, in cash, Venmo or personal check',
              ]}
            />
            <TextLink href="/locations/" onDark>
              Locations and hours
            </TextLink>
          </div>
        </div>
      </DarkBand>

      <FaqSection id="gift-faq" title="Gift card *questions*" items={[...giftCardFaqs, ...giftCardPendingFaqs]}>
        <div className={c.faqAfter}>
          <TextLink href="/faqs/">All FAQs</TextLink>
          <TextLink href="/policies/">Spa policies</TextLink>
        </div>
      </FaqSection>

      <section className={`container ${c.section}`} aria-labelledby="gift-next">
        <SectionIntro id="gift-next" title="Help them *choose*" lead="Two good places to start once the card is in their hands." />
        <HubCards
          columns={2}
          cards={[
            { title: 'The service menu', body: 'Every service with its base price and time, from a quick manicure to a HydraFacial.', href: '/services/', icon: 'menu' },
            { title: 'Our two salons', body: 'Addresses, hours and directions for Lynnfield and Newburyport.', href: '/locations/', icon: 'pin' },
          ]}
        />
      </section>
    </ShellV2>
  );
}
