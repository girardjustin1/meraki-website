/**
 * Old Storybook links that still have to open the right page.
 *
 * Story links never need an entry: every story file pins its `id`, so a story
 * keeps its URL when its sidebar title moves. Docs pages cannot pin an id, so a
 * docs page that moved is listed here, old id → new id (both without the
 * `--docs` ending). manager.ts rewrites the URL before Storybook reads it.
 */
export const movedDocs: Record<string, string> = {
  'seo-progress-keywords-and-maps': 'seo-progress-google-search-website-google-search',
  'seo-progress-where-we-show-up': 'seo-progress-google-maps-local-where-we-show-up',
  // Dec 16: SEO progress grouped by channel.
  'seo-progress-overview': 'seo-progress-start-here-overview',
  'seo-progress-channels-priority-plan': 'seo-progress-start-here-priority-plan',
  'seo-progress-by-tool': 'seo-progress-start-here-by-tool',
  'seo-progress-channels-google-search': 'seo-progress-google-search-website-google-search',
  'seo-progress-channels-brand-search': 'seo-progress-google-search-website-brand-search',
  'seo-progress-channels-what-people-ask': 'seo-progress-google-search-website-what-people-ask',
  'seo-progress-channels-website-health': 'seo-progress-google-search-website-website-health',
  'seo-progress-channels-ai-search': 'seo-progress-google-search-website-ai-search',
  'seo-progress-channels-google-maps-and-profiles': 'seo-progress-google-maps-local-google-maps-and-profiles',
  'seo-progress-channels-where-we-show-up': 'seo-progress-google-maps-local-where-we-show-up',
  'seo-progress-channels-listings': 'seo-progress-google-maps-local-listings',
  'seo-progress-channels-reviews': 'seo-progress-google-maps-local-reviews',
  'seo-progress-channels-google-ads': 'seo-progress-paid-google-ads',
  'seo-progress-channels-service-demand': 'seo-progress-market-service-demand',
  'seo-progress-channels-competitors': 'seo-progress-market-competitors',
  'seo-progress-channels-competitor-websites': 'seo-progress-market-competitor-websites',
  'seo-progress-channels-competitor-prices': 'seo-progress-market-competitor-prices',
  'seo-progress-channels-bookings-and-calls': 'seo-progress-results-bookings-and-calls',
  'design-system-foundations-accessibility': 'foundations-accessibility',
  'design-system-foundations-brand-assets': 'brand-brand-assets',
  'design-system-foundations-colors': 'foundations-colors',
  'design-system-foundations-imagery': 'brand-imagery-rules',
  'design-system-foundations-introduction': 'foundations-introduction',
  'design-system-foundations-seo-agents': 'foundations-seo-agents',
  'design-system-foundations-shape-motion': 'foundations-shape-motion',
  'design-system-foundations-spacing-layout': 'foundations-spacing-layout',
  'design-system-foundations-tech-stack': 'foundations-tech-stack',
  'design-system-foundations-typography': 'foundations-typography',
  'design-system-illustration-system': 'brand-illustration-system',
  'design-system-imagery': 'brand-image-inventory',
  'design-system-imagery-·-current-vs-combined': 'brand-imagery-·-current-vs-combined',
  'design-system-site-components-·-nov-15-overview': 'components-site-components-overview',
  'prototypes-nov-13-2026-·-client-edits-about-this-prototype': 'archive-nov-13-prototype-about-this-prototype',
  'prototypes-nov-15-2026-·-new-site-about-this-prototype': 'site-pages-about-this-site',
  'reviews-nov-13-·-client-feedback': 'project-record-nov-13-·-client-feedback',
  'reviews-nov-15-·-new-site': 'project-record-nov-15-·-new-site',
  'reviews-nov-16-·-illustrated-site': 'project-record-nov-16-·-illustrated-site',
  'reviews-nov-23-·-launch-readiness': 'project-record-nov-23-·-launch-readiness',
  'reviews-nov-23-·-launch-readiness-service-hub-proposal': 'project-record-nov-23-·-launch-readiness-service-hub-proposal',
  'reviews-nov-23-·-service-hub-proposal': 'project-record-nov-23-·-launch-readiness-service-hub-proposal',
  'reviews-oct-29-·-first-prototype': 'project-record-oct-29-·-first-prototype',
  'start-here-how-to-review': 'project-record-how-to-review',
  'start-here-process-roadmap': 'project-record-process-roadmap',
  'start-here-status-board': 'project-record-status-board',
  'start-here-style-guide': 'brand-style-guide',
};

/** The new `path` for an old one, or undefined when nothing moved. */
export function redirectedPath(path: string | null): string | undefined {
  const match = path?.match(/^\/(docs|story)\/(.+)--docs$/);
  if (!match) return undefined;
  const next = movedDocs[decodeURIComponent(match[2])];
  return next ? `/docs/${next}--docs` : undefined;
}
