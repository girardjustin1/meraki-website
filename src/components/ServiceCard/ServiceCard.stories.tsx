import type { Meta, StoryObj } from '@storybook/react-vite';
import { getService } from '../../data/services';
import { ServiceCard } from './ServiceCard';

const meta = {
  title: 'Archive/First-design components/Services/ServiceCard',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-services-servicecard',
  component: ServiceCard,
  args: { service: getService('signature-facial')!, availability: 'Lynnfield only' },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
} satisfies Meta<typeof ServiceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Facial: Story = {};
export const WithOptions: Story = { args: { service: getService('classic-lash-extensions')!, availability: undefined } };
export const TimeNotPublished: Story = { args: { service: getService('dip-powder')!, availability: undefined } };

export const Grid: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 1200 }}><Story /></div>],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
      {['signature-manicure', 'classic-lash-extensions', 'brow-lamination', 'signature-hydrafacial', 'facial-waxing', 'gel-x-full-set'].map((s) => (
        <ServiceCard key={s} service={getService(s)!} />
      ))}
    </div>
  ),
};
