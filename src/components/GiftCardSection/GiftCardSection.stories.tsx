import type { Meta, StoryObj } from '@storybook/react-vite';
import type { SiteImage } from '../../data/images';
import { asset } from '../../lib/asset';
import { GiftCardSection } from './GiftCardSection';

/**
 * Nov 13, 2026: five Higgsfield options for a hand holding the real Meraki
 * gift card (generated with the card artwork as a reference image). Pick one
 * before it replaces the product shot on the home page.
 */
const option = (n: number, alt: string): SiteImage => ({
  src: asset(`/images/gift-concepts/option-${n}.jpg`),
  alt,
  width: 1400,
  height: 1054,
  concept: true,
});

const options = [
  { name: '1 · Studio, soft pink almond', image: option(1, 'A hand with soft pink almond nails holds a teal Meraki gift card against a pale aqua background.') },
  { name: '2 · Marble, French tips, envelope', image: option(2, 'A hand with French tip nails holds a Meraki gift card above marble beside an envelope tied with teal ribbon.') },
  { name: '3 · Gift box, milky nude', image: option(3, 'A hand with milky nude nails holds a Meraki gift card over an open teal gift box with a white ribbon.') },
  { name: '4 · Spa lounge, classic red', image: option(4, 'A hand with red nails and a gold ring holds a Meraki gift card in a bright spa lounge.') },
  { name: '5 · Gifting moment, two hands', image: option(5, 'One hand with pearly chrome nails passes a Meraki gift card to another hand with lilac nails.') },
];

const meta = {
  title: 'Archive/First-design components/Gift card section',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-gift-card-section',
  component: GiftCardSection,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof GiftCardSection>;

export default meta;
type Story = StoryObj<typeof meta>;

/** What the home page uses today: Meraki's gift card product shot. */
export const Current: Story = {};

export const Option1: Story = { name: options[0].name, args: { image: options[0].image } };
export const Option2: Story = { name: options[1].name, args: { image: options[1].image } };
export const Option3: Story = { name: options[2].name, args: { image: options[2].image } };
export const Option4: Story = { name: options[3].name, args: { image: options[3].image } };
export const Option5: Story = { name: options[4].name, args: { image: options[4].image } };

/** All five side by side for picking. */
export const CompareAll: Story = {
  name: 'Compare all options',
  render: () => (
    <div style={{ padding: 'var(--space-6)', display: 'grid', gap: 'var(--space-5)', gridTemplateColumns: 'repeat(auto-fill, minmax(min(22rem, 100%), 1fr))' }}>
      {options.map((o) => (
        <figure key={o.name} style={{ margin: 0 }}>
          <img src={o.image.src} alt={o.image.alt} width={o.image.width} height={o.image.height} style={{ width: '100%', height: 'auto', display: 'block' }} />
          <figcaption style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-small)', fontWeight: 600 }}>Option {o.name}</figcaption>
        </figure>
      ))}
    </div>
  ),
};
