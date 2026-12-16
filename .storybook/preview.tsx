import type { Preview } from '@storybook/react-vite';
import '../src/styles/global.css';
import './docs.css';
import { merakiTheme } from './merakiTheme';

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    a11y: {
      // Fail the a11y panel on violations so issues are visible while building.
      test: 'error',
    },
    docs: { theme: merakiTheme },
    options: {
      storySort: {
        // Ten folders, top to bottom. The finished work comes first, then how it
        // is built, then the record of how the project was run:
        //   Start Here      what this is and what is inside, for someone new to it
        //   SEO progress    how people find the salons on Google, week by week, in plain words
        //   Site pages      every page at desktop, tablet and mobile, then its states and options
        //   Components      the building blocks of the live site
        //   Brand           style guide, logo, swan, brand assets, illustration and imagery
        //   Foundations     colors, type, spacing, motion, accessibility, SEO
        //   Marketing       campaigns, ads, social, email and print built from the same system
        //   Related work    the inventory app: a separate project, shown here in pictures with links out
        //   Research        the Tend audit and the plans that came out of it
        //   Project record  the client's working pages: status, how to review, each review round
        //   Archive         the Nov 13 prototype, the first-design components, the kickoff checklist
        order: [
          'Start Here',
          ['Overview', 'What’s inside'],
          'SEO progress',
          [
            'Start here',
            ['Overview', 'Priority plan', 'By tool'],
            'Google Search (website)',
            ['Google Search', 'Brand search', 'What people ask', 'Website health', 'AI search'],
            'Google Maps (local)',
            ['Google Maps and profiles', 'Where we show up', 'Listings', 'Reviews'],
            'Paid',
            ['Google Ads'],
            'Market',
            ['Service demand', 'Competitors', 'Competitor websites', 'Competitor prices'],
            'Results',
            ['Bookings and calls'],
            'Report parts (for Design)',
            ['Blocks', 'Channel blocks'],
          ],
          'Site pages',
          [
            'About this site',
            'Home',
            'Services',
            ['Index', 'Nails hub', 'Lashes', 'Brows', 'Facials', 'HydraFacials', 'Waxing', 'Add-ons', 'Massage', 'Service detail'],
            'Locations',
            ['Index', 'Lynnfield', 'Newburyport'],
            'About & visit',
            ['About', 'Plan your visit', 'Before you book', 'Policies', 'Privacy', 'Terms', 'FAQs', 'Gift cards', 'Sitemap', '404'],
            'Journal',
            ['Index', 'Topic', 'Article'],
            'Booking',
            ['Book'],
            'States & options',
            ['Home', 'Services', 'Locations', 'About & visit', 'Journal', 'Booking'],
          ],
          'Components',
          ['Site components', ['Overview', 'UI primitives', 'Sections', 'Page shell', 'Booking hand-off screen', 'Analytics events', 'Files for search and AI']],
          'Brand',
          ['Style guide', 'Logo', 'Swan', 'Brand assets', 'Illustration system', 'Imagery rules', 'Image inventory', 'Imagery · Current vs combined'],
          'Foundations',
          ['Introduction', 'Tech Stack', 'Colors', 'Typography', 'Spacing & Layout', 'Shape & Motion', 'Accessibility', 'SEO & Agents'],
          'Marketing',
          ['Overview', 'Campaigns', 'Landing pages', 'Ads', 'Social', 'Email', 'Print', 'Illustrated collateral'],
          'Related work',
          ['Inventory app'],
          'Research',
          ['Tend audit', ['Overview', 'Home & brand', 'Services', 'Locations & maps', 'Content & SEO'], 'Sitemap', 'Content strategy', 'Internal-link rules', 'Booking flow', 'Reviews & maps'],
          'Project record',
          [
            'About this record',
            'Status board',
            'How to review',
            'Process & roadmap',
            'Dec 16 · Two aftercare lines off the HydraFacials page',
            ['Docs', 'Edits'],
            'Dec 16 · One apply address on the careers page',
            ['Docs', 'Edits'],
            'Dec 16 · No personal email in the library',
            ['Docs', 'Edits'],
            'Dec 16 · All SEO numbers and prices in the library',
            ['Docs', 'Edits'],
            'Dec 16 · Competitor prices page',
            ['Docs', 'Edits'],
            'Dec 16 · New wording from the owner’s answers',
            ['Docs', 'Edits'],
            'Dec 16 · Three fixes from the site audit',
            ['Docs', 'Edits'],
            'Dec 15 · Links on words already on the site',
            ['Docs', 'Edits'],
            'Dec 14 · Answers to questions people search',
            ['Docs', 'Edits'],
            'Dec 14 · Gel article: structured gel',
            ['Docs', 'Edits'],
            'Dec 14 · Holiday hours for search engines',
            ['Docs', 'Edits'],
            'Dec 14 · Price answers on the FAQs',
            ['Docs', 'Edits'],
            'Dec 14 · Book buttons straight to the salon',
            ['Docs', 'Edits'],
            'Dec 14 · SEO progress report',
            ['Docs', 'Edits'],
            'Dec 11 · Search, AI and tracking settings',
            ['Docs', 'Edits'],
            'Dec 11 · Hero pictures load first',
            ['Docs', 'Edits'],
            'Dec 11 · Agent-readable pages',
            'Dec 11 · Newburyport tinting',
            ['Docs', 'Edits'],
            'Dec 11 · Privacy and terms',
            ['Docs', 'Edits'],
            'Dec 9 · Careers page',
            ['Docs', 'Edits'],
            'Dec 10 · Photo descriptions',
            ['Docs', 'Edits'],
            'Dec 9 · Campaign tracking',
            ['Docs', 'Edits'],
            'Dec 9 · Answers from the owner',
            ['Docs', 'Edits'],
            'Dec 8 · Answers without claims',
            ['Docs', 'Edits'],
            'Dec 8 · Newburyport photos',
            ['Docs', 'Edits'],
            'Dec 8 · Owner quote',
            ['Docs', 'Edits'],
            'Dec 8 · Page speed',
            ['Docs', 'Edits'],
            'Dec 8 · Copy fact fixes',
            ['Docs', 'Edits'],
            'Nov 23 · Launch readiness',
            ['Docs', 'Service hub proposal', 'Edits', ['Nov 30', 'Nov 29', 'Nov 24', 'Nov 23']],
            'Nov 16 · Illustrated site',
            ['Docs', 'Edits'],
            'Nov 15 · New site',
            ['Docs', 'Edits'],
            'Nov 13 · Client feedback',
            ['Docs', 'Edits'],
            'Oct 29 · First prototype',
          ],
          'Archive',
          [
            'About the archive',
            'Nov 13 prototype',
            ['About this prototype', 'Pages', 'Journal pages'],
            'First-design components',
            ['Actions', 'Navigation', 'Layout', 'Content', 'Services', 'Booking', 'Gift card section', 'Journal'],
            'Kickoff checklist',
          ],
          '*',
        ],
      },
    },
    viewport: {
      options: {
        mobile: { name: 'Mobile 390', styles: { width: '390px', height: '844px' } },
        tablet768: { name: 'Tablet 768', styles: { width: '768px', height: '1024px' } },
        tablet: { name: 'Tablet 834', styles: { width: '834px', height: '1112px' } },
        desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' } },
      },
    },
  },
};

export default preview;
