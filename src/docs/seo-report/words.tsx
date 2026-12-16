import { useEffect, useRef, useState } from 'react';
import t from './template.module.css';
import s from './report.module.css';

/**
 * “Words on this page” (Dec 14, 2026): the owner reads these pages, and some evidence lines need a technical word.
 * After the page renders, this reads its text and explains only the words that actually appear on it.
 */
const WORDS: { word: string; match: RegExp; means: string }[] = [
  {
    word: 'Times shown (impressions)',
    match: /\bimpressions?\b|\btimes shown\b/i,
    means: 'How many times the site appeared in someone’s Google results, whether or not they clicked.',
  },
  { word: 'Click rate', match: /\bclick rate\b/i, means: 'Out of every 100 times the site was shown in Google, how many people clicked.' },
  { word: 'Search Console', match: /\bSearch Console\b/, means: 'Google’s free report on how the site does in Google Search: searches, times shown, clicks and position.' },
  { word: 'Google Analytics', match: /\bGoogle Analytics\b/, means: 'Counts visits to the site and what people do there, such as tapping Book or Call.' },
  { word: 'Local Falcon and Localo', match: /\bLocal Falcon\b|\bLocalo\b/, means: 'Tools that check where each salon ranks on Google Maps from many points around it.' },
  { word: 'DataForSEO', match: /\bDataForSEO\b/, means: 'A service that reports how many people search for a phrase each month.' },
  {
    word: 'Schema (structured data)',
    match: /\bschema\b|\bJSON-LD\b|\bstructured data\b/i,
    means: 'Labels in a page’s code that tell search engines and AI assistants facts such as hours, address and prices. Visitors don’t see them.',
  },
  { word: 'llms.txt', match: /\bllms(-full)?\.txt\b/i, means: 'A plain-text summary of the site for AI assistants such as ChatGPT, at merakispainc.com/llms.txt.' },
  { word: 'Sitemap', match: /\bsitemaps?\b/i, means: 'The list of pages we hand to Google so it can find every one.' },
  { word: 'robots.txt', match: /\brobots\.txt\b/i, means: 'A small file that tells search engines which pages they may read.' },
  { word: 'Canonical', match: /\bcanonical\b/i, means: 'The one address a page should be known by, so Google doesn’t count copies of it as separate pages.' },
  { word: 'Meta description', match: /\bmeta descriptions?\b/i, means: 'The short summary Google may show under a page’s title in its results.' },
  { word: 'H1', match: /\bH1\b/, means: 'A page’s main heading.' },
  { word: 'Indexed', match: /\bindex(ed|ing)\b/i, means: 'Google has read the page and can show it in results.' },
  { word: 'PageSpeed and Lighthouse', match: /\bPageSpeed\b|\bLighthouse\b/, means: 'Google’s speed test for a page, scored out of 100.' },
  { word: 'Largest Contentful Paint', match: /\bLargest Contentful Paint\b|\bLCP\b/, means: 'How long the main picture or text takes to appear. Under 2.5 seconds is good.' },
  {
    word: 'Tagged link',
    match: /\btagged links?\b|\bUTM\b/i,
    means: 'A link with a label on the end, so Google Analytics can tell where a visitor came from (a Google profile, an email, a QR code).',
  },
  { word: 'Deep link', match: /\bdeep[- ]links?\b/i, means: 'A link that opens the booking page with the salon, and sometimes the service, already chosen.' },
  { word: 'A/B test', match: /\bA\/B\b/, means: 'Showing two versions of a page to different visitors, to see which one leads to more bookings.' },
  { word: 'Top 3 share', match: /\btop[- ]3\b/i, means: 'Out of all the points checked on the map, the share where a salon shows in Google’s top 3, the ones people see first.' },
  { word: 'Google profile', match: /\bGoogle profiles?\b/, means: 'The salon’s listing on Google Search and Maps: hours, photos, reviews and the Book and Call buttons.' },
  {
    word: 'Left quickly (bounce rate)',
    match: /\bleft quickly\b|\bbounce rates?\b/i,
    means: 'The share of visits that ended without engaging: under 10 seconds, one page and no Book or Call tap.',
  },
  { word: 'Engaged visit', match: /\bengage(?:d|s)?\b/i, means: 'A visit that lasted 10 seconds or more, saw a second page, or tapped Book or Call.' },
  {
    word: 'First page (landing page)',
    match: /\bfirst page\b|\blanding pages?\b/i,
    means: 'The page a visit starts on, whether it came from Google, the Google profile, a link or a bookmark.',
  },
  { word: 'Sitelink', match: /\bsitelinks?\b/i, means: 'The smaller links Google shows under the main result when someone searches the salon’s name.' },
  {
    word: 'Brand search',
    match: /\bbrand search(es)?\b|\bnon-brand\b/i,
    means: 'A search that includes our name, such as “meraki nails”. Non-brand searches don’t, such as “nail salon near me”.',
  },
  { word: 'Link only', match: /\blink only\b/i, means: 'A link whose words are already on the page and name the page it goes to. No word on the page is added or changed.' },
  { word: 'Angle', match: /\bangle\b/i, means: 'The one line we lead with for a service, built only from facts the owner has confirmed.' },
  { word: 'Discovery search', match: /\bdiscovery\b/i, means: 'A search for a service or a place, such as “nail salon newburyport”, by someone who may not know us yet.' },
  { word: 'Average position', match: /\b(?:average|search) position\b/i, means: 'Where the page sits in Google’s results on average. 1 is the top; 1 to 10 is the first page.' },
];

export function WordsOnThisPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [found, setFound] = useState<typeof WORDS>([]);
  useEffect(() => {
    const scope = ref.current?.closest('.sbdocs-content, .sbdocs') ?? document.body;
    // Read after the charts and tables have rendered.
    const id = window.setTimeout(() => {
      const text = (scope as HTMLElement).innerText ?? '';
      setFound(WORDS.filter((w) => w.match.test(text)));
    }, 400);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div ref={ref} className={`${s.root} ${t.root}`}>
      {found.length > 0 && (
        <details className={s.details}>
          <summary>Words on this page ({found.length})</summary>
          <dl className={t.words}>
            {found.map((w) => (
              <div key={w.word}>
                <dt>{w.word}</dt>
                <dd>{w.means}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </div>
  );
}
