import { addons } from 'storybook/manager-api';
import { merakiTheme } from './merakiTheme';
import { redirectedPath } from './redirects';

// A link to a docs page that has since moved (see redirects.ts) opens the page's new home.
const url = new URL(window.location.href);
const moved = redirectedPath(url.searchParams.get('path'));
if (moved) {
  url.searchParams.set('path', moved);
  window.location.replace(url.toString().replace(/%2F/g, '/'));
}

addons.setConfig({
  theme: merakiTheme,
  // The client's working record and the archive are kept, not featured: both folders start closed in the sidebar.
  sidebar: { collapsedRoots: ['project-record', 'archive'] },
});
