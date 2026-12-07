import type { Meta } from '@storybook/react-vite';
import { pages, sized } from './pages';

/**
 * /plan-your-visit/, at the three widths the site is reviewed at, and side by side.
 */
export default { title: 'Site pages/About & visit/Plan your visit', parameters: { layout: 'fullscreen' } } satisfies Meta;

const views = sized(pages.planYourVisit);
export const Desktop = { ...views.desktop, name: 'Desktop 1440' };
export const Tablet = { ...views.tablet, name: 'Tablet 768' };
export const Mobile = { ...views.mobile, name: 'Mobile 390' };
export const SideBySide = { ...views.sideBySide, name: 'Side by side' };
