import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { v2Decorator } from '../../docs/components/v2Decorator';
import { portraits, teamPhotos } from '../data/images';
import { locationsV2 } from '../data/site';
import { BookButton, CheckChip, CheckIcon, CheckList, Chevron, ClientTodo, Crumbs, Label, MaskedImage, PhoneIcon, Pill, PinIcon, SectionIntro, Stars, TextLink } from './ui';

/**
 * The small shared pieces of the Nov 15 version: pill buttons, text links,
 * stars, masked images, section intros and check chips. Everything is flat and
 * separated by fill color. One story per export of `ui.tsx`.
 */
const meta = {
  title: 'Components/Site components/UI primitives',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-site-components-·-nov-15-ui-primitives',
  decorators: [v2Decorator],
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' };
const band: CSSProperties = { ...row, padding: '1.5rem', borderRadius: 25, background: 'var(--v2-band)' };
const caption: CSSProperties = { margin: '0.5rem 0 0', fontSize: '0.875rem', textAlign: 'center' };

const Captioned = ({ label, width, children }: { label: string; width: number; children: ReactNode }) => (
  <div style={{ width }}>
    {children}
    <p style={caption}>{label}</p>
  </div>
);

/** `book` (cobalt) is reserved for booking. The other four cover every other action. */
export const PillVariants: Story = {
  name: 'Pill',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={row}>
        <Pill href="#" variant="book">
          Book now
        </Pill>
        <Pill href="#" variant="solid">
          Buy a gift card
        </Pill>
        <Pill href="#" variant="outline">
          See the menu
        </Pill>
        <Pill href="#" variant="outline" size="sm">
          Directions
        </Pill>
        <Pill href="#" variant="solid" chevron>
          View all guides
        </Pill>
      </div>
      <div style={band}>
        <Pill href="#" variant="light">
          Buy a gift card
        </Pill>
        <Pill href="#" variant="outlineLight">
          How gift cards work
        </Pill>
      </div>
    </div>
  ),
};

/**
 * The one booking button. Pass what the page knows and the chooser opens with it selected.
 * Label standard (Justin, Nov 29, 2026): "Book now" everywhere; "Book Lynnfield" /
 * "Book Newburyport" only where the page offers both salons side by side.
 */
export const BookButtons: Story = {
  name: 'BookButton',
  render: () => (
    <div style={row}>
      <BookButton />
      <BookButton location="lynnfield" label="Book Lynnfield" />
      <BookButton location="newburyport" service="lashes" label="Book Newburyport" />
      <BookButton service="signature-manicure" size="sm" />
    </div>
  ),
};

/** Nov 29: where each label is used. Retired: "Book in {Salon}", "Book {service} in {Salon}" and a bare "Book". */
export const BookLabelStandard: Story = {
  name: 'BookButton · Label standard (Nov 29)',
  render: () => (
    <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '40rem' }}>
      <div>
        <p style={{ margin: '0 0 .5rem' }}>One salon, or no salon chosen yet (every page, every size):</p>
        <div style={row}>
          <BookButton />
          <BookButton location="lynnfield" />
          <BookButton service="signature-manicure" size="sm" />
        </div>
      </div>
      <div>
        <p style={{ margin: '0 0 .5rem' }}>Both salons offered side by side (salon cards, hub heroes, the chooser, 404):</p>
        <div style={row}>
          <BookButton location="lynnfield" label="Book Lynnfield" />
          <BookButton location="newburyport" label="Book Newburyport" />
        </div>
      </div>
    </div>
  ),
};

export const TextLinks: Story = {
  name: 'TextLink',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={row}>
        <TextLink href="#">Meet the team</TextLink>
        <TextLink href="#">View menu</TextLink>
      </div>
      <div style={band}>
        <TextLink href="#" onDark>
          How gift cards work
        </TextLink>
      </div>
    </div>
  ),
};

/** Filled to the nearest half. Give a `label` when the stars carry the rating on their own. */
export const StarRatings: Story = {
  name: 'Stars',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={row}>
        {locationsV2.map((l) => (
          <span key={l.slug} style={row}>
            <Stars rating={l.rating} tone="deep" label={`${l.rating} out of 5 on Google`} />
            <span>
              {l.name}: {l.rating}
            </span>
          </span>
        ))}
      </div>
      <div style={band}>
        <Stars rating={5} label="5 out of 5" />
      </div>
    </div>
  ),
};

/** Shows its children, and below them the same words as plain text, the way a search engine or an AI tool collects them. */
const AsPlainText = ({ children }: { children: ReactNode }) => {
  const box = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');
  useEffect(() => setText((box.current?.textContent ?? '').replace(/\s+/g, ' ').trim()), []);
  return (
    <div>
      <div ref={box} style={row}>
        {children}
      </div>
      <p style={{ margin: '0.75rem 0 0', fontSize: '0.9375rem' }}>
        <strong>As plain text:</strong> {text}
      </p>
    </div>
  );
};

/** Dec 25: buttons, text links and stars each end with a space in the code, so neighbors read as separate words. The row looks the same. */
export const SeparateWordsDec25: Story = {
  tags: ['in-review'],
  name: 'Buttons, links and stars · Read as separate words (Dec 25)',
  render: () => (
    <div style={{ display: 'grid', gap: '2rem' }}>
      <AsPlainText>
        <BookButton />
        <Pill href="#" variant="outline">
          See the menu
        </Pill>
      </AsPlainText>
      <AsPlainText>
        <TextLink href="#">Before you book</TextLink>
        <TextLink href="#">Spa policies</TextLink>
        <TextLink href="#">All FAQs</TextLink>
      </AsPlainText>
      <AsPlainText>
        <Stars rating={locationsV2[0].rating} tone="deep" label={`${locationsV2[0].rating} out of 5 on Google`} />
        <span>{locationsV2[0].rating} on Google</span>
      </AsPlainText>
    </div>
  ),
};

/** The four masks. People go in capsules and circles; rooms and products in rounded rectangles. */
export const MaskedImages: Story = {
  name: 'MaskedImage',
  render: () => (
    <div style={{ ...row, alignItems: 'flex-end', gap: '1.5rem' }}>
      <Captioned label="capsule" width={180}>
        <MaskedImage image={portraits.nails} shape="capsule" />
      </Captioned>
      <Captioned label="circle" width={180}>
        <MaskedImage image={teamPhotos.nailTech} shape="circle" />
      </Captioned>
      <Captioned label="card (25px)" width={260}>
        <MaskedImage image={locationsV2[0].photos[1]} shape="card" ratio="4 / 3" />
      </Captioned>
      <Captioned label="xl (50px)" width={300}>
        <MaskedImage image={locationsV2[0].photos[0]} shape="xl" ratio="4 / 3" />
      </Captioned>
    </div>
  ),
};

/** Opens every section: a short heading and at most one paragraph. Asterisks mark the italic accent. */
export const SectionIntroCentred: Story = {
  name: 'SectionIntro',
  render: () => <SectionIntro title="Two salons on the *North Shore*" lead="Find us in Lynnfield and Newburyport. Both salons are open seven days a week, with evening hours on weekdays." />,
};

export const SectionIntroLeftWithAction: Story = {
  name: 'SectionIntro, left with an action',
  render: () => (
    <SectionIntro
      title="Journal"
      align="left"
      action={
        <Pill href="#" variant="solid">
          View all guides
        </Pill>
      }
    />
  ),
};

export const SectionIntroOnDark: Story = {
  name: 'SectionIntro, on the dark band',
  render: () => (
    <div style={{ padding: '3rem 1.5rem', borderRadius: 25, background: 'var(--v2-band)' }}>
      <SectionIntro onDark title="Give the gift of *time off*" lead="A Meraki gift card works for any service at either salon, and you can send one online in minutes." />
    </div>
  ),
};

/** Soft pill with a filled check circle. A link when given `href`. */
export const CheckChips: Story = {
  name: 'CheckChip',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={row}>
        <CheckChip>Open seven days a week</CheckChip>
        <CheckChip href="#">Prices and times up front</CheckChip>
        <CheckChip href="#">Gift cards online</CheckChip>
      </div>
      <div style={band}>
        <CheckChip onDark>Two North Shore locations</CheckChip>
        <CheckChip onDark href="#">
          Online booking
        </CheckChip>
      </div>
    </div>
  ),
};

const giftPoints = ['Good for any service on the menu', 'Use it in Lynnfield or Newburyport', 'Buy online and send it by email'];

export const CheckLists: Story = {
  name: 'CheckList',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', maxWidth: 520 }}>
      <CheckList items={giftPoints} />
      <div style={{ ...band, display: 'block' }}>
        <CheckList onDark items={giftPoints} />
      </div>
    </div>
  ),
};

/** Breadcrumb trail. The last item is the current page and is not a link. */
export const Breadcrumbs: Story = {
  name: 'Crumbs',
  render: () => (
    <Crumbs
      items={[
        { label: 'Home', href: '#' },
        { label: 'Locations', href: '#locations' },
        { label: 'Lynnfield', href: '#lynnfield' },
      ]}
    />
  ),
};

export const Labels: Story = {
  name: 'Label',
  render: () => (
    <div style={row}>
      <Label>Lynnfield only</Label>
      <Label>Google review</Label>
    </div>
  ),
};

/** `Chevron`, `CheckIcon`, `PinIcon` and `PhoneIcon`. They take the color of the text around them. */
export const Icons: Story = {
  render: () => (
    <div style={{ ...row, gap: '2rem', color: 'var(--v2-heading)' }}>
      {(
        [
          ['Chevron', <Chevron key="c" />],
          ['CheckIcon', <CheckIcon key="k" />],
          ['PinIcon', <PinIcon key="p" />],
          ['PhoneIcon', <PhoneIcon key="h" />],
        ] as const
      ).map(([name, icon]) => (
        <span key={name} style={{ ...row, gap: '0.5rem' }}>
          {icon}
          <span style={{ color: 'var(--v2-body)' }}>{name}</span>
        </span>
      ))}
    </div>
  ),
};

/**
 * Added Nov 23, 2026. A note for something Meraki still has to supply or confirm
 * (a parking note, a suite number, a salon's own booking link). It shows here and
 * on staging; the production build renders nothing, so a placeholder can never go live.
 */
export const ClientTodos: Story = {
  name: 'ClientTodo',
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <p style={{ margin: 0 }}>
        <strong>Parking</strong>
      </p>
      <ClientTodo>where guests park in Newburyport, whether it is free, and any accessible spaces or step-free entrance.</ClientTodo>
    </div>
  ),
};
