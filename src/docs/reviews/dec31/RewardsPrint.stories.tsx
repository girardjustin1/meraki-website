import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { BrandLogo } from '../../../marketing/components/brand';
import { Board, Fit, Frame, Frames, InPicture, Nails, NewPicture, Section, Sized } from './kit';
import { program, smallPrint } from './rewards';
import s from './dec31.module.css';

/** Client Rewards in the salon (Dec 31, 2026). Not for print: printing this page gives a notice instead. */
const meta = {
  title: 'Project record/Dec 31/E · Print and in-salon',
  id: 'dec-31-print',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;

const NOT = 'Not for print';
const Deal = () => (
  <p className={s.big}>
    300 points
    <br />= $30 off
  </p>
);

const CounterCard = () => (
  <Sized width={1000} height={1400}>
    <div className={`${s.board} ${s.mint} ${s.counter}`}>
      <BrandLogo />
      <div>
        <p className={s.slideText}>{program.name}</p>
        <p>{program.line}</p>
      </div>
      <Deal />
      <Nails row />
      <p className={s.slideText}>Spend $30 or more on services, earn 30 points</p>
      <p>
        Bonus points for your first visit, referring a new client and more. <strong>Ask us how.</strong>
      </p>
      <p className={s.finePrint}>{smallPrint} Facials in Lynnfield only.</p>
    </div>
  </Sized>
);

export const InTheSalon: StoryObj = {
  name: 'In the salon',
  render: () => (
    <Board
      noPrint
      title="Client Rewards in the salon"
      lead="Three pieces and what the desk says. Nothing is printed until the rules are confirmed, because a printed mistake stays up."
      legend={false}
    >
      <Section title="Counter card" note="5 by 7 inches, in a stand by the register. To confirm: exactly $30, and the small print.">
        <Frames>
          <Frame name="The card" mark={NOT} tone="wait">
            <CounterCard />
          </Frame>
          <Frame name="On the desk" mark={NOT} tone="wait">
            <Fit width={650}>
              <InPicture
                art="counter"
                width={650}
                height={813}
                box={[400, 560]}
                corners={[
                  [0.2223, 0.2227],
                  [0.5333, 0.2104],
                  [0.5327, 0.5673],
                  [0.2234, 0.5964],
                ]}
              >
                <CounterCard />
              </InPicture>
            </Fit>
          </Frame>
        </Frames>
      </Section>
      <Section title="Mirror or bathroom sign" note="8.5 by 11 inches, large enough to read from a chair. To confirm: exactly $30.">
        <Frames>
          <Frame name="The sign" mark={NOT} tone="wait">
            <Sized width={1700} height={2200}>
              <div className={`${s.board} ${s.deep} ${s.mirror}`}>
                <BrandLogo />
                <div className={s.slideMid}>
                  <Deal />
                  <Nails onDeep row />
                  <p className={s.slideText}>Earn 30 points each time you spend $30 or more on services.</p>
                </div>
                <p className={s.slideText}>Ask about Client Rewards.</p>
              </div>
            </Sized>
          </Frame>
        </Frames>
      </Section>
      <Section title="Checkout card" note="The size of a business card, 3.5 by 2 inches, to hand over with the receipt.">
        <Frames>
          <Frame name="One side" mark={NOT} tone="wait">
            <Sized width={1050} height={600}>
              <div className={`${s.board} ${s.deep} ${s.photo} ${s.pocket}`}>
                <NewPicture art="banner" />
                <BrandLogo />
                <Deal />
                <p>Ask about Client Rewards.</p>
              </div>
            </Sized>
          </Frame>
        </Frames>
      </Section>
      <Section title="What the desk says">
        <dl className={s.says}>
          <dt>At checkout, after $30 or more in services</dt>
          <dd>“You earned points with us today. If you book your next visit before you go, you’ll earn a few more after that visit. Would you like to find a time?”</dd>
          <dt>At checkout, for a visit under $30</dt>
          <dd>“If you book your next visit before you go, you’ll earn points after that visit. Would you like to find a time?”</dd>
          <dt>A new client, before checkout</dt>
          <dd>“Did someone send you our way? Tell me their name, and I’ll add their referral points.”</dd>
        </dl>
      </Section>
    </Board>
  ),
};
