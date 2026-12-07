import type { Meta } from '@storybook/react-vite';
import { pages, servicePicker, sized } from './pages';

/**
 * /services/{service}/, at the three widths the site is reviewed at, and side by side.
 * Every single-service page uses this one template: choose the service in the Controls panel.
 */
export default { title: 'Site pages/Services/Service detail', parameters: { layout: 'fullscreen' }, ...servicePicker } satisfies Meta;

const views = sized(pages.serviceDetail);
export const Desktop = { ...views.desktop, name: 'Desktop 1440' };
export const Tablet = { ...views.tablet, name: 'Tablet 768' };
export const Mobile = { ...views.mobile, name: 'Mobile 390' };
export const SideBySide = { ...views.sideBySide, name: 'Side by side' };
