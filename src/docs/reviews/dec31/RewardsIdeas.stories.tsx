import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { EarnTabs, NotReady, Stage, earnNotReady } from './EarnTabs';
import { ClientAccount as Client } from './Account';
import { CompareThree, Journey } from './Journey';
import * as P from './RewardsPages';
import { SalonSide as Salon } from './SalonSide';
import s from './ideas.module.css';

/** Three ideas for the rewards page, and what a client goes through with each (Dec 30, 2026). Mock-ups: nothing is approved. */
const meta = {
  title: 'Project record/Dec 31/H · Rewards page ideas',
  id: 'dec-31-rewards-ideas',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;
type Story = StoryObj;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

const Earn = () => (
  <Stage mark="Mock-up only" name="Ways to earn, by points." note="The lines are the ones on the flyer. Six are not ready to publish: see below.">
    <main className={`v2 ${s.earnAlone}`}>
      <div className="container">
        <EarnTabs />
      </div>
    </main>
    <NotReady items={earnNotReady} />
  </Stage>
);

export const WaysToEarn: Story = { name: 'Ways to earn, by points', render: () => <Earn /> };
export const WaysToEarnPhone: Story = { name: 'Ways to earn, by points · Phone', globals: mobile, render: () => <Earn /> };
export const Version1: Story = { name: 'Version 1 · One program', render: () => <P.OneProgram /> };
export const Version1Phone: Story = { name: 'Version 1 · One program · Phone', globals: mobile, render: () => <P.OneProgram /> };
export const Version2: Story = { name: 'Version 2 · Free levels', render: () => <P.FreeLevels /> };
export const Version2Phone: Story = { name: 'Version 2 · Free levels · Phone', globals: mobile, render: () => <P.FreeLevels /> };
export const Version3: Story = { name: 'Version 3 · Paid membership', render: () => <P.Membership /> };
export const Version3Phone: Story = { name: 'Version 3 · Paid membership · Phone', globals: mobile, render: () => <P.Membership /> };
export const Compare: Story = { name: 'Compare the three', render: () => <CompareThree /> };
export const JourneyOneProgram: Story = { name: 'Client journey · One program', render: () => <Journey /> };
export const JourneyWithLevels: Story = { name: 'Client journey · With levels', render: () => <Journey withLevels /> };
export const ClientAccount: Story = { name: 'Client account', render: () => <Client /> };
export const SalonSide: Story = { name: 'Salon side', render: () => <Salon /> };
