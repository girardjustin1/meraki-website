import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { Board, Fit, Frame, Frames, InPicture, Nails, Phone, Ph, Section } from './kit';
import { example, exampleSteps, openRules, program } from './rewards';
import { Picks } from './Website';
import s from './dec31.module.css';

/** How a client sees their points (Dec 31, 2026). The booking system keeps the balance: the website never shows one. */
const meta = {
  title: 'Project record/Dec 31/B · Tracking points',
  id: 'dec-31-tracking',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;

export const HowClientsSeeTheirPoints: StoryObj = {
  name: 'How clients see their points',
  render: () => (
    <Board
      title="How clients see their points"
      lead="They ask at the front desk, or log in to online booking. There is nothing to sign up for, and one balance works at both salons."
    >
      <Section title="Four ways, and what each needs">
        <Picks
          items={[
            { chip: 'Works today', tone: 'go', name: 'Ask at the front desk', why: 'The desk sees the same balance.' },
            { chip: 'Turned on, not checked', name: 'Log in to online booking', why: 'It shows points only, not what they are worth in dollars.' },
            { chip: 'Can be turned on', name: 'Points on the receipt', why: 'Off for now. The setting is in the booking system.' },
            {
              chip: 'Later idea',
              tone: 'wait',
              name: 'Points in an email or text',
              why: 'Not possible today: messages have no field for points. They can say “log in to see your points”.',
            },
          ]}
        />
      </Section>
      <Section title="What a client sees" note="The balance is an example. merakispainc.com explains the points and never shows a client’s own balance.">
        <Frames>
          <Frame name="1. The rewards page explains it" note="On merakispainc.com">
            <Phone id="dec-31-rewards-website--rewards-page" title="How to use your points, on the draft rewards page" find="ol:has(h3)" />
          </Frame>
          <Frame name="2. Online booking shows the points" note="Example. The real screen will look different" mark="Turned on, not checked" tone="wait">
            <Fit>
              <div className={s.inHand}>
                <InPicture
                  art="phone"
                  width={1320}
                  height={990}
                  box={[290, 688]}
                  corners={[
                    [0.3865, 0.153],
                    [0.609, 0.153],
                    [0.609, 0.853],
                    [0.3865, 0.853],
                  ]}
                >
                  <div className={s.screen}>
                    <strong>Online booking</strong>
                    <p>You are logged in</p>
                    <p className={s.balance}>
                      Your points
                      <span className={s.pts}>{example}</span>
                      <small>Example balance</small>
                    </p>
                  </div>
                </InPicture>
              </div>
            </Fit>
          </Frame>
          <Frame name="3. The receipt could show them" note="Example. Off for now" mark="Can be turned on">
            <Fit>
              <div className={`${s.card} ${s.receipt}`}>
                <strong>Meraki Spa Lynnfield</strong>
                <p>
                  <span>Services</span> <span>…</span>
                </p>
                <p>
                  <span>Total</span> <span>…</span>
                </p>
                <hr />
                <p>
                  <strong>Points</strong> <strong>{example}</strong>
                </p>
              </div>
            </Fit>
          </Frame>
        </Frames>
      </Section>
      <Section
        title={`How ${example} points add up`}
        note="A made-up client. The nails are a picture of how points add up, not a tracker a client can open: each one is 30 points."
      >
        <ol className={s.ledger}>
          {exampleSteps.map((step) => (
            <li key={step.what}>
              <strong>{step.what}</strong>
              <span className={s.pts}>{step.total}</span>
              <span>{step.adds.join(', ')}</span>
              <Nails points={step.total} row />
            </li>
          ))}
          <li>
            <strong>At {program.goal}, tell the front desk</strong>
            <span className={s.pts}>{program.goal}</span>
            <span>The desk takes $30 off their services. It does not happen by itself.</span>
            <Nails row />
          </li>
        </ol>
      </Section>
      <Section title="Still to confirm">
        <ul className={s.plain}>
          {openRules.map(([rule, question]) => (
            <li key={rule}>
              <Ph>{rule}</Ph> {question}
            </li>
          ))}
          <li>
            <Ph>Log in to see your points</Ph> Clients start at merakispainc.com/book and pick a salon. Nobody has checked the screen they see after that.
          </li>
        </ul>
      </Section>
    </Board>
  ),
};
