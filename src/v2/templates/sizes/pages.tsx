import type { ReactElement } from 'react';
import { LaunchView } from '../../../lib/launchView';
import { getFamily, getService, publishedServices } from '../../../data/services';
import { sampleArticles } from '../../../journal/sample-articles';
import { getFamilyContent } from '../../data/familyContent';
import { getLocationV2 } from '../../data/site';
import { AboutV2 } from '../AboutV2';
import { BeforeYouBookV2 } from '../BeforeYouBookV2';
import * as BookingStories from '../Booking.stories';
import { FamilyPageV2 } from '../FamilyPageV2';
import { FaqsV2 } from '../FaqsV2';
import { GiftCardsV2 } from '../GiftCardsV2';
import { PrivacyV2, TermsV2 } from '../LegalPageV2';
import * as HomeStories from '../Home.stories';
import * as JournalStories from '../Journal.stories';
import { LocationPageV2 } from '../LocationPageV2';
import { LocationsIndexV2 } from '../LocationsIndexV2';
import { NotFoundV2 } from '../NotFoundV2';
import { PlanVisitV2 } from '../PlanVisitV2';
import { PoliciesV2 } from '../PoliciesV2';
import { ServiceDetailV2 } from '../ServiceDetailV2';
import * as ServicesStories from '../Services.stories';
import { SitemapV2 } from '../SitemapV2';
import { SideBySide } from './SideBySide';

/**
 * Every page of the site, as the route builds it and as it will launch, for
 * the "Site pages" folder in Storybook: one entry per page, each shown at
 * Desktop 1440, Tablet 768 and Mobile 390, plus the three side by side.
 *
 * Where "States & options" already has the page as a story, that story's own
 * render is used, so the page is described once.
 */
type Render = (args: Record<string, string>) => ReactElement;

const from = (story: { render?: unknown }) => story.render as Render;
const about = (familySlug: string) => sampleArticles.filter((a) => a.category === getFamilyContent(familySlug).journalCategory);
const family = (slug: string): Render => () => <FamilyPageV2 family={getFamily(slug)!} articles={about(slug)} />;
const location = (slug: string): Render => () => <LocationPageV2 location={getLocationV2(slug)!} />;

export const pages = {
  home: from(HomeStories.Desktop),

  servicesIndex: from(ServicesStories.Index),
  nailsHub: from(ServicesStories.ServiceHubNails),
  lashes: family('lashes'),
  brows: family('brows'),
  facials: family('facials'),
  hydrafacials: family('hydrafacials'),
  waxing: family('waxing'),
  addOns: family('add-ons'),
  massage: family('massage'),
  /** One page for all the single-service pages: choose the service in the Controls panel. */
  serviceDetail: (({ service: slug }) => {
    const service = getService(slug)!;
    return <ServiceDetailV2 service={service} articles={about(service.family)} />;
  }) as Render,

  locationsIndex: (() => <LocationsIndexV2 />) as Render,
  lynnfield: location('lynnfield'),
  newburyport: location('newburyport'),

  about: (() => <AboutV2 />) as Render,
  planYourVisit: (() => <PlanVisitV2 />) as Render,
  beforeYouBook: (() => <BeforeYouBookV2 />) as Render,
  policies: (() => <PoliciesV2 />) as Render,
  privacy: (() => <PrivacyV2 />) as Render,
  terms: (() => <TermsV2 />) as Render,
  faqs: (() => <FaqsV2 />) as Render,
  giftCards: (() => <GiftCardsV2 />) as Render,
  sitemap: (() => <SitemapV2 articles={sampleArticles} />) as Render,
  notFound: (() => <NotFoundV2 />) as Render,

  journalIndex: from(JournalStories.Index),
  journalTopic: from(JournalStories.Topic),
  journalArticle: from(JournalStories.Article),

  book: from(BookingStories.Start),
} satisfies Record<string, Render>;

/** The Controls for the Service detail page: every published single-service page, by name. */
export const servicePicker = {
  args: { service: 'signature-pedicure' },
  argTypes: {
    service: {
      name: 'Service',
      options: publishedServices.map((s) => s.slug),
      control: { type: 'select' as const, labels: Object.fromEntries(publishedServices.map((s) => [s.slug, s.name])) },
    },
  },
};

const at = (value: string) => ({ viewport: { value, isRotated: false } });

/**
 * Site pages show each page as it will launch: no "To confirm with Meraki"
 * notes, no draft copy, no photo briefs. The staging view, with all of those,
 * is under States & options.
 */
const asLaunched = (render: Render): Render => (args) => <LaunchView.Provider value={true}>{render(args)}</LaunchView.Provider>;

/** A page's four views. The story names are set in each file, where Storybook can read them. */
export function sized(page: Render) {
  const render = asLaunched(page);
  return {
    desktop: { globals: at('desktop'), render },
    tablet: { globals: at('tablet768'), render },
    mobile: { globals: at('mobile'), render },
    sideBySide: {
      // The frames inside are the Desktop story of the same page, each at its own width.
      render: (args: Record<string, string>, context: { componentId: string }) => <SideBySide storyId={`${context.componentId}--desktop`} args={args} />,
    },
  };
}
