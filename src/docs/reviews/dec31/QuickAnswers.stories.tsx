import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { Board, Fit, Frame, Frames, Phone, Section } from './kit';
import { BookWithAnswers, QuickAnswers, topics } from './QuickAnswers';
import { Picks } from './Website';

/** An idea, not a page on the site (Dec 31, 2026). */
const meta = {
  title: 'Project record/Dec 31/F2 · Quick answers',
  id: 'dec-31-quick-answers',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const TheIdea: Story = {
  name: 'The idea',
  render: () => (
    <Board
      title="Quick answers"
      lead="People phone about four things: what a service is, finding a color, paying, and trouble booking online. This puts the answers where they get stuck."
    >
      <Section title="Where it lives">
        <Picks
          items={[
            { chip: 'First', tone: 'go', name: 'The booking page', why: 'Under the salon choice. Someone stuck there finds help before they reach for the phone.' },
            { chip: 'Already there', name: 'The FAQs page', why: 'It answers five of these questions today, so quick answers links to it and does not repeat them.' },
            { chip: 'Waiting', tone: 'wait', name: 'A color chart', why: 'It could cut the most calls. It needs a list of colors from the salon first.' },
          ]}
        />
      </Section>
      <Section title="On the booking page">
        <Frames>
          <Frame name="Under the salon choice" note="Open the “Booking page” story to try it">
            <Phone id="dec-31-quick-answers--booking-page" title="Booking page with quick answers" />
          </Frame>
        </Frames>
      </Section>
      <Section title="The four topics" note="Phone numbers appear in one place only, where online booking is not working. The arrows go to the FAQs page.">
        <Frames>
          {topics.map((topic, i) => (
            <Frame key={topic.name} name={topic.name}>
              <Fit>
                <QuickAnswers open={i} />
              </Fit>
            </Frame>
          ))}
        </Frames>
      </Section>
    </Board>
  ),
};
export const BookingPage: Story = { name: 'Booking page', render: () => <BookWithAnswers /> };
