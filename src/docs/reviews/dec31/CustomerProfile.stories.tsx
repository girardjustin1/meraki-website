import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { EveryStep as Every, MakeProfile } from './MakeProfile';
import { CompareAccounts } from './CompareAccounts';
import { EveryScreen, PhoneAccount, RewardsWithLogin } from './PhoneAccount';
import { PolicyPlaces, PrivacyPolicy as Policy } from './PrivacyPolicy';
import * as P from './ProfileSalon';
import * as W from './ProfilePlaces';

/** An idea: a customer profile on the website (Dec 31, 2026). Made-up people, placeholder wording, and nothing is saved. */
const meta = {
  title: 'Project record/Dec 31/I · Customer profile',
  id: 'dec-31-customer-profile',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;
type Story = StoryObj;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/* Version 1: a phone number and nothing else. */
export const PhoneOnly: Story = { name: 'V1 · Just a phone number', render: () => <EveryScreen /> };
export const PhoneOnlyTry: Story = { name: 'V1 · Try it', render: () => <PhoneAccount /> };
export const PhoneOnlyTryPhone: Story = { name: 'V1 · Try it · Phone', globals: mobile, render: () => <PhoneAccount /> };
export const PhoneOnlyRewards: Story = { name: 'V1 · Rewards page', render: () => <RewardsWithLogin /> };
export const CompareVersions: Story = { name: 'Compare the two', render: () => <CompareAccounts /> };

/* Version 2: the same sign-in, then eight steps. */
export const WhereItStarts: Story = { name: 'V2 · 1. Where it starts', render: () => <W.WhereItStarts /> };
export const MakeAProfile: Story = { name: 'V2 · 2. Make a profile', render: () => <MakeProfile /> };
export const MakeAProfilePhone: Story = { name: 'V2 · 2. Make a profile · Phone', globals: mobile, render: () => <MakeProfile /> };
export const EveryStep: Story = { name: 'V2 · 2. Every step', render: () => <Every /> };
export const FinishedProfile: Story = { name: 'V2 · 3. Finished profile', render: () => <MakeProfile from="profile" filled /> };
export const FinishedProfilePhone: Story = { name: 'V2 · 3. Finished profile · Phone', globals: mobile, render: () => <MakeProfile from="profile" filled /> };
export const FinishedProfileLater: Story = { name: 'V2 · 3. Finished profile · Connected later', render: () => <MakeProfile from="profile" filled later /> };
export const SalonSees: Story = { name: 'V2 · 4. What the salon sees', render: () => <P.SalonSees /> };
export const OwnerSees: Story = { name: 'V2 · 5. What the owner sees', render: () => <P.OwnerSees /> };
export const WhatWeAsk: Story = { name: 'V2 · 6. What we ask, and why', render: () => <P.WhatWeAsk /> };
export const PointsOrCoupon: Story = { name: 'V2 · 7. Points or a coupon', render: () => <P.PointsOrCoupon /> };
export const MakeAProfileCoupon: Story = { name: 'V2 · 7. Try it with the coupon', render: () => <MakeProfile reward="coupon" /> };
export const MakeAProfileBonus: Story = { name: 'V2 · 7. Try it with 50 points', render: () => <MakeProfile reward="bonus" /> };
export const BookingPage: Story = { name: 'V2 · On the site · Booking page', render: () => <W.BookingInvite /> };
export const RewardsPage: Story = { name: 'V2 · On the site · Rewards page', render: () => <W.RewardsInvite /> };
export const Header: Story = { name: 'V2 · On the site · Header', render: () => <W.HeaderInvite /> };
export const Menu: Story = { name: 'V2 · On the site · Menu', globals: mobile, render: () => <W.HeaderInvite menu /> };
export const MenuSignedIn: Story = { name: 'V2 · On the site · Menu, signed in', globals: mobile, render: () => <W.HeaderInvite menu signedIn /> };

/* The privacy policy, for either version. */
export const PrivacyPolicy: Story = { name: 'Privacy policy, revised', render: () => <Policy /> };
export const PrivacyPolicyNew: Story = { name: 'Privacy policy, revised · What’s new', render: () => <Policy marked /> };
export const PrivacyPolicyPhoneOnly: Story = { name: 'Privacy policy, revised · Phone number only', render: () => <Policy version="phone" marked /> };
export const PrivacyPolicyPlaces: Story = { name: 'Privacy policy · Where it appears', render: () => <PolicyPlaces /> };
