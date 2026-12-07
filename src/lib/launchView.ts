import { createContext, useContext } from 'react';

/**
 * Whether a page is being shown as the live site shows it.
 *
 * On the website this is simply the launch switch: true in the production
 * build, false on staging (see src/config/launch.mjs). Staging adds what Meraki
 * still has to confirm or approve: the "To confirm with Meraki" notes, draft
 * copy, photo briefs and painted stand-ins.
 *
 * Storybook is never a production build, so it shows the staging view. A story
 * that wants the page exactly as it will launch wraps it in
 * `<LaunchView.Provider value={true}>` (the Site pages stories do).
 */
export const LaunchView = createContext<boolean>(import.meta.env.PUBLIC_SITE_ENV === 'production');

/** True when the page is rendered as the live site renders it. */
export const useLaunchView = () => useContext(LaunchView);
