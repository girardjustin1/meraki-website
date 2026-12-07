import type { SiteImage } from '../../data/images';
import { images } from '../../data/images';
import { site } from '../../data/site';
import t from '../../templates/templates.module.css';
import { Button } from '../Button/Button';
import { ConceptImage } from '../ConceptImage/ConceptImage';
import { SectionHeading } from '../SectionHeading/SectionHeading';

export interface GiftCardSectionProps {
  /** Defaults to Meraki's gift card product shot. */
  image?: SiteImage;
  /** Let a white product-shot background drop out into the section tint. */
  blend?: boolean;
}

/** Home page gift card promo: image beside the pitch and a "Buy a gift card" button. */
export function GiftCardSection({ image = images.giftCards, blend = image === images.giftCards }: GiftCardSectionProps) {
  return (
    <section className={`${t.section} ${t.tint}`} aria-labelledby="home-gift">
      <div className={`container ${t.split}`}>
        <ConceptImage image={image} className={blend ? t.blend : undefined} />
        <div className={t.stack}>
          <SectionHeading
            id="home-gift"
            eyebrow="Gift cards"
            title="Give the gift of *time off.*"
            intro="Meraki gift cards work for any service at either location, and you can send one online in minutes. A perfect treat for someone you love, including yourself."
          />
          <div className={t.actions}>
            <Button href={site.giftUrl} rel="noopener">
              Buy a gift card
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
