/**
 * The three example emails. Each is a plain function of the site data, so the
 * prices, times, hours, addresses and review in a send are the ones on the site.
 *
 * Merge fields are written as {{snake_case}}; replace them with your email
 * platform's syntax. Every link is absolute and UTM-tagged (see data/utm.ts).
 */
import { policies } from '../../data/policies';
import { stills } from '../../v2/data/images';
import { campaigns } from '../data/campaigns';
import { creativeReviews, optionRow, service, serviceRow } from '../data/picks';
import { utmBookUrl, utmUrl, type Utm } from '../data/utm';
import { EmailActions, EmailButton, EmailDetails, EmailDivider, EmailFooter, EmailHeader, EmailHero, EmailP, EmailPriceRows, EmailReview, EmailShell, EmailText, type EmailAssetProps } from './Email';

export interface EmailMeta {
  subject: string;
  preheader: string;
  /** Merge fields the email expects the platform to fill. */
  mergeFields: string[];
}

const policy = (question: string) => policies.find((p) => p.question === question)?.answer ?? '';
const tag = (campaign: string, content: string): Utm => ({ source: 'newsletter', medium: 'email', campaign, content });

const footerLinks = (campaign: string) => ({
  bookHref: utmBookUrl({}, tag(campaign, 'footer-book')),
  giftHref: utmUrl('/gift-cards/', tag(campaign, 'footer-gift-cards')),
});

/* ── Newsletter ────────────────────────────────────────── */

const newsCampaign = '2026-11-newsletter';

export const newsletterMeta: EmailMeta = {
  subject: 'On the menu at Meraki this season',
  preheader: 'Seasonal manicures and pedicures, HydraFacials in Lynnfield, and news about massage.',
  mergeFields: ['unsubscribe_url', 'preferences_url'],
};

export function NewsletterEmail({ imageBase }: EmailAssetProps) {
  return (
    <EmailShell preheader={newsletterMeta.preheader}>
      <EmailHeader imageBase={imageBase} href={utmUrl('/', tag(newsCampaign, 'logo'))} />
      <EmailHero
        imageBase={imageBase}
        image={service('seasonal-spa-manicure').image}
        kicker="Meraki news"
        headline="A little time for you, *this season*"
        action={<EmailButton href={utmBookUrl({}, tag(newsCampaign, 'hero-button'))}>Book now</EmailButton>}
      >
        <EmailP>Here is what is on the menu at both salons. As always, every service lists its price and time before you book.</EmailP>
      </EmailHero>

      <EmailPriceRows
        title="On the menu *now*"
        rows={[serviceRow('seasonal-spa-manicure'), serviceRow('seasonal-spa-pedicure'), serviceRow('signature-hydrafacial', 'Cleanses, exfoliates, extracts and hydrates. Lynnfield only.')]}
        note="Prices are base prices. Gratuity is not included."
        action={<EmailButton href={utmUrl('/services/', tag(newsCampaign, 'menu-button'))} kind="solid">See the full menu</EmailButton>}
      />

      <EmailText title="Massage returns *in January*">
        <EmailP>Massage resumes at our Lynnfield salon in January 2027. Booking is not open yet. We will write again when it is.</EmailP>
      </EmailText>

      <EmailReview review={creativeReviews[2]} />

      <EmailText title="A gift that is *easy to send*" action={<EmailButton href={utmUrl('/gift-cards/', tag(newsCampaign, 'gift-button'))} kind="solid">Buy a gift card</EmailButton>}>
        <EmailP>A Meraki gift card works for any service at either salon, and you can send one online in minutes.</EmailP>
      </EmailText>

      <EmailFooter {...footerLinks(newsCampaign)} />
    </EmailShell>
  );
}

/* ── Gift card promotion ───────────────────────────────── */

const gift = campaigns.giftCards;

export const giftCardMeta: EmailMeta = {
  subject: 'Give the gift of time off',
  preheader: 'A Meraki gift card works for any service at either salon. Send one online in minutes.',
  mergeFields: ['unsubscribe_url', 'preferences_url'],
};

export function GiftCardEmail({ imageBase }: EmailAssetProps) {
  const giftHref = utmUrl('/gift-cards/', tag(gift.utmCampaign, 'hero-button'));
  return (
    <EmailShell preheader={giftCardMeta.preheader}>
      <EmailHeader imageBase={imageBase} href={utmUrl('/', tag(gift.utmCampaign, 'logo'))} />
      <EmailHero imageBase={imageBase} image={stills.giftCard} kicker="Gift cards" headline={gift.landing.title} action={<EmailButton href={giftHref} kind="solid">Buy a gift card</EmailButton>}>
        <EmailP>{gift.keyMessage}</EmailP>
        <EmailP style={{ marginBottom: 0 }}>
          &#10003;&nbsp; Good for any service on the menu
          <br />
          &#10003;&nbsp; Use it in Lynnfield or Newburyport
          <br />
          &#10003;&nbsp; Buy online and send it by email
        </EmailP>
      </EmailHero>

      <EmailPriceRows
        title="What it *can cover*"
        rows={[serviceRow('signature-manicure'), serviceRow('signature-pedicure'), optionRow('manicure-pedicure-combinations', 'Express Mani & Pedi', 'A manicure and pedicure in one visit.'), serviceRow('signature-facial', 'Our classic facial, tailored to your skin. Lynnfield only.')]}
        note="Gift card purchases are final. Gratuity is not included in service prices, and gift cards cannot be used for it."
        action={<EmailButton href={utmUrl('/gift-cards/', tag(gift.utmCampaign, 'menu-button'))} kind="solid">Buy a gift card</EmailButton>}
      />

      <EmailReview review={creativeReviews[0]} />

      <EmailFooter bookHref={utmBookUrl({}, tag(gift.utmCampaign, 'footer-book'))} giftHref={utmUrl('/gift-cards/', tag(gift.utmCampaign, 'footer-gift-cards'))} />
    </EmailShell>
  );
}

/* ── Appointment reminder (template) ───────────────────── */

const reminderCampaign = 'appointment-reminder';

export const reminderMeta: EmailMeta = {
  subject: 'See you {{appointment_day}} at Meraki Spa {{location_name}}',
  preheader: '{{service_name}} at {{appointment_time}}. Please arrive 15 minutes early.',
  mergeFields: ['first_name', 'service_name', 'provider_name', 'appointment_day', 'appointment_date', 'appointment_time', 'location_name', 'location_address', 'location_phone', 'directions_url', 'unsubscribe_url', 'preferences_url'],
};

/**
 * A reminder in the brand's style. It is a template: every {{field}} is filled
 * by the booking or email platform, and nothing here is a real appointment.
 * The policy lines are quoted from src/data/policies.ts.
 */
export function ReminderEmail({ imageBase }: EmailAssetProps) {
  return (
    <EmailShell preheader={reminderMeta.preheader}>
      <EmailHeader imageBase={imageBase} href={utmUrl('/', tag(reminderCampaign, 'logo'))} />
      <EmailHero kicker="Appointment reminder" headline="See you soon, *{{first_name}}*">
        <EmailP style={{ marginBottom: 0 }}>Your time is reserved just for you. Here are the details.</EmailP>
      </EmailHero>

      <EmailDetails
        rows={[
          { label: 'Service', value: '{{service_name}}' },
          { label: 'With', value: '{{provider_name}}' },
          { label: 'When', value: '{{appointment_date}} at {{appointment_time}}' },
          { label: 'Where', value: 'Meraki Spa {{location_name}}, {{location_address}}' },
        ]}
      />

      <EmailText
        title="Before you *come in*"
        action={
          <EmailActions>
            {[
              <EmailButton key="directions" href="{{directions_url}}" kind="solid">Get directions</EmailButton>,
              <EmailButton key="policies" href={utmUrl('/policies/', tag(reminderCampaign, 'policies-button'))} kind="solid">Spa policies</EmailButton>,
            ]}
          </EmailActions>
        }
      >
        <EmailP>{policy('Arrivals')}</EmailP>
        <EmailP>{policy('Cancellations and no-shows')}</EmailP>
        <EmailP style={{ marginBottom: 0 }}>Running late or need to change your time? Call us at {'{{location_phone}}'}.</EmailP>
      </EmailText>

      <EmailDivider />

      <EmailText title="A gift for *someone else*" action={<EmailButton href={utmUrl('/gift-cards/', tag(reminderCampaign, 'gift-button'))} kind="solid">Buy a gift card</EmailButton>}>
        <EmailP>A Meraki gift card works for any service at either salon, and you can send one online in minutes.</EmailP>
      </EmailText>

      <EmailFooter {...footerLinks(reminderCampaign)} reason="You are receiving this email because you have an appointment at Meraki Spa." />
    </EmailShell>
  );
}
