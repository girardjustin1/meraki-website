import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { BalanceIdea, LaunchEmail, Reminder, TextMessage } from './Emails';
import { Board, Frame, Frames, Section } from './kit';
import { texts } from './rewards';

/** Client Rewards by email and text (Dec 31, 2026). Concepts: nothing has been sent or set up. */
const meta = {
  title: 'Project record/Dec 31/C · Email and text',
  id: 'dec-31-email-text',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;

export const EmailAndText: StoryObj = {
  name: 'Email and text',
  render: () => (
    <Board
      title="Client Rewards by email and text"
      lead="Neither can show a client’s points today, so each one tells people where to look: log in to online booking, or ask at the front desk."
      legend="are filled in by the booking system."
    >
      <Section
        title="The announcement email"
        note="For people who agreed to marketing email. From January 2, the first line changes to “You now earn points when you visit us.” To confirm: does exactly $30 earn points? The line about logging in is a draft too: nobody has checked the screen a client sees."
      >
        <Frames max="45rem">
          <Frame name="On a phone">
            <LaunchEmail />
          </Frame>
          <Frame name="On a computer">
            <LaunchEmail wide />
          </Frame>
        </Frames>
      </Section>
      <Section title="One line in the reminder email" note="The pink box is the new line. The rest is the reminder from page F3.">
        <Frames>
          <Frame name="On a phone" note="“Log in to see your points” is a draft. One more answer is needed">
            <Reminder rewards />
          </Frame>
        </Frames>
      </Section>
      <Section title="The text" note="For people who agreed to marketing texts. To send from Saturday, January 2.">
        <Frames>
          {Object.entries(texts).map(([salon, text]) => (
            <Frame key={salon} name={salon} note={`${text.length} characters, one text. “Log in to see your points” is a draft. One more answer is needed`}>
              <TextMessage>{text}</TextMessage>
            </Frame>
          ))}
        </Frames>
      </Section>
      <Section title="Later idea" note="An email with the client’s own points. It needs a points field that the booking system does not have today.">
        <Frames>
          <Frame name="Your points, by email" mark="Not possible today" tone="wait">
            <BalanceIdea />
          </Frame>
        </Frames>
      </Section>
    </Board>
  ),
};
