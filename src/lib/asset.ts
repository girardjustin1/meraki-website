/**
 * Path to a file in public/, respecting the deploy base. The site serves from
 * "/" locally and from "/meraki-website/" on GitHub Pages; Storybook serves
 * from a subpath (relative "./"). Paths that already carry the base are
 * returned unchanged, so calling it twice is safe.
 */
export const asset = (path: string) => {
  const raw = import.meta.env.BASE_URL ?? '/';
  const base = raw.endsWith('/') ? raw : `${raw}/`;
  if (base !== '/' && path.startsWith(base)) return path;
  return `${base}${path.replace(/^\//, '')}`;
};

/**
 * Internal link respecting the deploy base. Root-relative paths ("/services/")
 * get the base prefix; external URLs, tel:, mailto: and "#" anchors pass through.
 */
export const url = (href: string) => (href.startsWith('/') && !href.startsWith('//') ? asset(href) : href);
