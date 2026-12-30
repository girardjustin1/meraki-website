import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { Confirmation, FollowUpA, FollowUpB, Reminder } from './Emails';
import { Board, Frame, Frames, Section } from './kit';
import { Picks } from './Website';

/** Booking emails in Meraki's look (Dec 31, 2026). Concepts: not checked in the booking system. */
const meta = {
  title: 'Project record/Dec 31/F3 · Branded emails',
  id: 'dec-31-booking-emails',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;

const CONCEPT = 'Concept, not checked in Meevo';

export const BookingEmails: StoryObj = {
  name: 'Booking emails',
  render: () => (
    <Board
      title="Booking emails in Meraki’s look"
      lead="Large text, the date and time first, one main button, and a phone number to tap. Every one links to the cancellation policy."
      legend="are filled in by the booking system."
    >
      <Section title="Please confirm, the day before" note="Only for people who have not confirmed yet. Both ask for the same thing, so a test compares the tone.">
        <Frames>
          <Frame name="Version A: plain" note="The date and time stand out most" mark={CONCEPT}>
            <FollowUpA />
          </Frame>
          <Frame name="Version B: like a person at the desk" note="Reads like a note, and offers another time" mark={CONCEPT}>
            <FollowUpB />
          </Frame>
          <Frame name="If an email cannot confirm a booking" note="The phone number becomes the button" mark={CONCEPT}>
            <FollowUpA call />
          </Frame>
        </Frames>
      </Section>
      <Section title="What we suggest">
        <Picks
          items={[
            { chip: 'Start with', tone: 'go', name: 'Version A', why: 'The date and time are the first thing to see, which helps anyone who only glances.' },
            { chip: 'Then test', name: 'Version B', why: 'Send it for the same number of weeks, and compare how many people confirm.' },
            {
              chip: 'To check first',
              tone: 'wait',
              name: 'The confirm button',
              why: 'We do not know yet if an email can confirm a booking. If it cannot, the button is the phone number.',
            },
            { chip: 'Keep', name: 'Texts and calls', why: 'Emails are easy to miss. These are an extra, not a replacement. Send the follow-up early in the day.' },
          ]}
        />
      </Section>
      <Section title="Booking confirmation">
        <Frames max="45rem">
          <Frame name="On a phone" mark={CONCEPT}>
            <Confirmation />
          </Frame>
          <Frame name="On a computer" mark={CONCEPT}>
            <Confirmation wide />
          </Frame>
        </Frames>
      </Section>
      <Section title="Reminder, two days before">
        <Frames max="45rem">
          <Frame name="On a phone" mark={CONCEPT}>
            <Reminder />
          </Frame>
          <Frame name="On a computer" mark={CONCEPT}>
            <Reminder wide />
          </Frame>
        </Frames>
      </Section>
      <Section title="The follow-up on a computer">
        <Frames max="45rem">
          <Frame name="Version A" mark={CONCEPT}>
            <FollowUpA wide />
          </Frame>
          <Frame name="Version B" mark={CONCEPT}>
            <FollowUpB wide />
          </Frame>
        </Frames>
      </Section>
    </Board>
  ),
};
