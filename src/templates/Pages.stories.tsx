import type { Meta, StoryObj } from '@storybook/react-vite';
import { ServiceFinder } from '../components/ServiceFinder/ServiceFinder';
import { locations } from '../data/locations';
import { families, getService, services } from '../data/services';
import { sampleArticles } from '../journal/sample-articles';
import { BeforeYouBookPage } from './BeforeYouBookPage';
import { BookPage } from './BookPage';
import { HomePage } from './HomePage';
import { LocationPage } from './LocationPage';
import { ServiceDetailPage, serviceFaq } from './ServiceDetailPage';
import { ServicesPage } from './ServicesPage';
import { PoliciesPage } from './PoliciesPage';
import { TeamPage } from './TeamPage';

const meta = {
  title: 'Archive/Nov 13 prototype/Pages',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'prototypes-nov-13-2026-·-client-edits-pages',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const facial = getService('signature-facial')!;
const lashes = getService('classic-lash-extensions')!;

export const Home: Story = { render: () => <HomePage articles={sampleArticles} /> };

export const Services: Story = {
  render: () => <ServicesPage finder={<ServiceFinder services={services} families={families} />} />,
};

export const ServiceDetailFacial: Story = {
  name: 'Service detail — Facial',
  render: () => <ServiceDetailPage service={facial} faq={serviceFaq(facial)} />,
};

export const ServiceDetailLashes: Story = {
  name: 'Service detail — Lashes',
  render: () => <ServiceDetailPage service={lashes} faq={serviceFaq(lashes)} />,
};

export const LocationLynnfield: Story = { name: 'Location — Lynnfield', render: () => <LocationPage location={locations[0]} /> };
export const LocationNewburyport: Story = { name: 'Location — Newburyport', render: () => <LocationPage location={locations[1]} /> };
export const Team: Story = { render: () => <TeamPage /> };
export const Book: Story = { render: () => <BookPage service={facial} /> };
export const BeforeYouBook: Story = { render: () => <BeforeYouBookPage /> };
export const Policies: Story = { render: () => <PoliciesPage /> };

export const HomeMobile: Story = {
  name: 'Home — Mobile',
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: () => <HomePage articles={sampleArticles} />,
};
