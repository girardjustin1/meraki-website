import type { Meta, StoryObj } from '@storybook/react-vite';
import { frontDeskReceptionist } from '../../data/jobs';
import { CareerRoleV2, CareersV2 } from './CareerRoleV2';

/**
 * Careers (Dec 9, 2026): the /careers/ hub and the Front Desk Receptionist post.
 * Not part of the launch: the pages stay off the live site until the owner
 * approves the post (CAREERS_LIVE in src/config/launch.mjs), so they live here
 * under States & options rather than in the Site pages gallery. Text in
 * [square brackets] is a placeholder: copy still to come from the copywriter
 * after SEO's check, or a fact the owner has not confirmed.
 */
const meta = {
  title: 'Site pages/States & options/Careers',
  parameters: { layout: 'fullscreen' },
  tags: ['waiting-on-client'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };
const tablet = { viewport: { value: 'tablet768', isRotated: false } };
const role = () => <CareerRoleV2 job={frontDeskReceptionist} />;

/** The job post with placeholders. The apply button opens an email with the subject filled in. */
export const FrontDeskReceptionistDec9: Story = { name: 'Front Desk Receptionist (Dec 9)', render: role };
/** Since Dec 16 the one apply address is info@merakispainc.com: no cc, and the email box lists only the address and the subject line. */
export const FrontDeskReceptionistApplyDec16: Story = { name: 'Front Desk Receptionist · Apply to info@ (Dec 16)', render: role };
export const FrontDeskReceptionistTabletDec9: Story = { name: 'Front Desk Receptionist · Tablet 768 (Dec 9)', globals: tablet, render: role };
/** On a phone the fixed bar at the bottom carries "Email your application" in place of Book now and Call. */
export const FrontDeskReceptionistMobileDec9: Story = { name: 'Front Desk Receptionist · Mobile (Dec 9)', globals: mobile, render: role };
/** Once the role is filled (open: false): a notice, no apply buttons, and no JobPosting markup. */
export const FrontDeskReceptionistFilledDec9: Story = { name: 'Front Desk Receptionist · Filled (Dec 9)', render: () => <CareerRoleV2 job={{ ...frontDeskReceptionist, open: false }} /> };

/** The hub: one card per open role. */
export const HubDec9: Story = { name: 'Careers hub (Dec 9)', render: () => <CareersV2 /> };
export const HubMobileDec9: Story = { name: 'Careers hub · Mobile (Dec 9)', globals: mobile, render: () => <CareersV2 /> };
/** The hub when no role is open. */
export const HubNoOpenRolesDec9: Story = { name: 'Careers hub · No open roles (Dec 9)', render: () => <CareersV2 jobs={[]} /> };
