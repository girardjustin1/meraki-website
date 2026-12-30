import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { Board, Frame, Frames, Phone, Section } from './kit';
import * as R from './Website';

/** Where Client Rewards would go on the website (Dec 31, 2026). A draft: nothing here is on the site. */
const meta = {
  title: 'Project record/Dec 31/A · Rewards on the website',
  id: 'dec-31-rewards-website',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };
const id = (name: string) => `dec-31-rewards-website--${name}`;

export const WhereItGoes: Story = {
  name: 'Where it goes',
  render: () => (
    <Board title="Client Rewards on the website" lead="300 points gets a client $30 off. The ten nails show how points add up: each nail is 30 points, and the tenth has the bow.">
      <Section title="What to do first">
        <R.Picks
          items={[
            { chip: 'First', tone: 'go', name: 'The rewards page', why: 'Every email, text, post and sign needs one place that explains the points.' },
            { chip: 'First', tone: 'go', name: 'The home page strip', why: 'One line under the opening. It takes people to the rewards page.' },
            { chip: 'Next', name: 'FAQs and booking', why: 'The questions go live with the page. The booking line stays short, so nobody loses their place.' },
            { chip: 'Later', tone: 'wait', name: 'Services and gift cards', why: 'Gift cards wait for an answer: buying one adds no points today.' },
          ]}
        />
      </Section>
      <Section title="On a phone">
        <Frames>
          <Frame name="1. Rewards page" note="A new page at /rewards/" mark="First" tone="go">
            <Phone id={id('rewards-page')} title="The draft rewards page" top height={1000} />
          </Frame>
          <Frame name="2. Home page" note="Under the opening. Before January 1 it says “Client Rewards starts January 1.”" mark="First" tone="go">
            <Phone id={id('home-page')} title="Home page with the rewards strip" />
          </Frame>
          <Frame name="3. FAQs" note="A new topic after Pricing & payment" mark="Next">
            <Phone id={id('faqs-page')} title="FAQs with the rewards questions" />
          </Frame>
          <Frame name="4. Booking page" note="From January 1. The link opens a new tab" mark="Next">
            <Phone id={id('booking-page')} title="Booking page with the rewards line" />
          </Frame>
          <Frame name="5. Services and prices" note="Under the service families" mark="Later" tone="wait">
            <Phone id={id('services-page')} title="Services page with the rewards strip" />
          </Frame>
          <Frame name="6. Gift cards" note="On hold until gift card points are confirmed" mark="Later" tone="wait">
            <Phone id={id('gift-cards-page')} title="Gift card page with the rewards line" />
          </Frame>
        </Frames>
      </Section>
    </Board>
  ),
};
export const RewardsPage: Story = { name: 'Rewards page', render: () => <R.RewardsPage /> };
export const RewardsPageMobile: Story = { name: 'Rewards page · Mobile', globals: mobile, render: () => <R.RewardsPage /> };
export const HomePage: Story = { name: 'Home page', render: () => <R.HomeNow /> };
export const BookingPage: Story = { name: 'Booking page', render: () => <R.BookNow /> };
export const FaqsPage: Story = { name: 'FAQs', render: () => <R.FaqsNow /> };
export const ServicesPage: Story = { name: 'Services and prices', render: () => <R.ServicesNow /> };
export const GiftCardsPage: Story = { name: 'Gift cards', render: () => <R.GiftCardsNow /> };
