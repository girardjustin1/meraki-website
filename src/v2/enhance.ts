/**
 * Progressive enhancement for the Nov 15 version. Every page works without
 * this script; it only adds carousel buttons, the interactive map, copy
 * buttons and the GA4 click events (src/lib/analytics.ts).
 *   - Astro pages: BaseLayout runs it once on load.
 *   - Storybook: ShellV2 runs it in an effect.
 */
import { trackClicks } from '../lib/analytics';
import { BAR_SHOWN, HERO_ACTIONS } from './components/mobileBar';
import { openHandoff } from './handoff';

export interface MapPin {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  address: string;
  phone: string;
  rating: number;
  reviewCount: number;
  hours: string;
  href: string;
  bookHref: string;
  /** True when bookHref goes straight to the salon's Meevo booking (src/v2/data/site.ts, bookLink). */
  bookDirect?: boolean;
  directionsUrl: string;
}

const done = new WeakSet<Element>();

function carousels(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-carousel]').forEach((el) => {
    if (done.has(el)) return;
    done.add(el);
    const track = el.querySelector<HTMLElement>('[data-carousel-track]');
    if (!track) return;
    const step = (dir: number) => {
      const first = track.firstElementChild as HTMLElement | null;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const amount = first ? first.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
      track.scrollBy({ left: dir * amount, behavior: 'smooth' });
    };
    el.querySelectorAll<HTMLButtonElement>('[data-carousel-prev]').forEach((b) => b.addEventListener('click', () => step(-1)));
    el.querySelectorAll<HTMLButtonElement>('[data-carousel-next]').forEach((b) => b.addEventListener('click', () => step(1)));
    el.querySelectorAll<HTMLElement>('[data-carousel-controls]').forEach((c) => c.removeAttribute('hidden'));
  });
}

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

async function mountMap(el: HTMLElement) {
  const pins: MapPin[] = JSON.parse(el.dataset.pins ?? '[]');
  if (!pins.length) return;
  // The stylesheet is loaded by URL: the site inlines its own CSS at build
  // time, which leaves a dynamically imported stylesheet without a file.
  const [mod, css, worker] = await Promise.all([
    import('maplibre-gl'),
    import('maplibre-gl/dist/maplibre-gl.css?url'),
    import('maplibre-gl/dist/maplibre-gl-worker.mjs?url'),
  ]);
  if (!document.querySelector('link[data-maplibre]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = css.default;
    link.dataset.maplibre = '';
    document.head.append(link);
  }
  // The package ships named exports to ESM and a default object to CommonJS interop.
  const maplibregl = (mod as unknown as { default?: typeof mod }).default ?? mod;
  // The library looks for its worker beside its own chunk, where a build never puts it.
  maplibregl.setWorkerUrl(worker.default);
  el.textContent = '';
  const map = new maplibregl.Map({
    container: el,
    // OpenFreeMap: free vector tiles, no key. Attribution is added by the style.
    style: 'https://tiles.openfreemap.org/styles/positron',
    center: [pins[0].lng, pins[0].lat],
    zoom: 13,
    cooperativeGestures: true,
    attributionControl: { compact: true },
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');
  // Narrow maps: start the credit folded to its (i) button, so it does not cover the pins. It opens on tap.
  if (el.clientWidth < 600) map.once('load', () => el.querySelector('.maplibregl-ctrl-attrib.maplibregl-compact-show')?.classList.remove('maplibregl-compact-show'));
  const bounds = new maplibregl.LngLatBounds();
  pins.forEach((p) => {
    bounds.extend([p.lng, p.lat]);
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'v2-pin';
    pin.setAttribute('aria-label', `Meraki Spa ${p.name}`);
    pin.innerHTML = `<img src="${escape(el.dataset.pinIcon ?? '')}" alt="" width="20" height="26">`;
    const popup = new maplibregl.Popup({ offset: 38, maxWidth: '280px', closeButton: false }).setHTML(
      `<div class="v2-popup" data-salon="${escape(p.slug)}">
        <p class="v2-popup-rating">★ ${p.rating.toFixed(1)} <span>(${p.reviewCount} Google reviews)</span></p>
        <a class="v2-popup-name" href="${escape(p.href)}">Meraki Spa ${escape(p.name)}</a>
        <p>${escape(p.address)}</p>
        <p>${escape(p.hours)}</p>
        <p class="v2-popup-links"><a href="${escape(p.bookHref)}"${p.bookDirect ? ' rel="noopener" data-book-button="map-popup"' : ''}>Book now</a><a href="${escape(p.directionsUrl)}" rel="noopener">Directions</a><a href="tel:${escape(p.phone.replace(/\D/g, ''))}">${escape(p.phone)}</a></p>
      </div>`,
    );
    new maplibregl.Marker({ element: pin, anchor: 'bottom' }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(map);
  });
  /*
   * Both salons in view with room around them (Nov 24, 2026: Lynnfield sat on
   * the bottom edge). Padding scales with the map, and pins hang above their
   * coordinate, so the top gets the most. Fitted again once the style has
   * loaded and whenever the box changes size, since the first fit can run
   * before the map has its final height.
   */
  if (pins.length > 1) {
    const fit = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      map.resize();
      map.fitBounds(bounds, {
        padding: { top: Math.max(90, h * 0.24), bottom: Math.max(64, h * 0.18), left: Math.max(48, w * 0.12), right: Math.max(48, w * 0.12) },
        maxZoom: 12,
        animate: false,
      });
    };
    fit();
    map.once('load', fit);
    let last = `${el.clientWidth}x${el.clientHeight}`;
    new ResizeObserver(() => {
      const now = `${el.clientWidth}x${el.clientHeight}`;
      if (now !== last) {
        last = now;
        fit();
      }
    }).observe(el);
  }
}

/**
 * Resolves once the page has finished loading and the browser has a quiet
 * moment. The map library is about 1.6 MB with its worker, so a map that is
 * already near the screen when the page opens waits for the page's own text and
 * pictures first (Dec 8, 2026). Its box keeps its size, so nothing moves.
 */
const pageSettled = () =>
  new Promise<void>((resolve) => {
    const idle = () => {
      // Not every browser has requestIdleCallback.
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(() => resolve(), { timeout: 2000 });
      else setTimeout(resolve, 200);
    };
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle, { once: true });
  });

function maps(root: ParentNode) {
  const targets = [...root.querySelectorAll<HTMLElement>('[data-map]')].filter((el) => !done.has(el));
  if (!targets.length) return;
  // Load the map library only when a map is about to scroll into view.
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        pageSettled()
          .then(() => mountMap(entry.target as HTMLElement))
          .catch(() => {
            /* The address and directions links beside the map still work. */
          });
      });
    },
    { rootMargin: '300px' },
  );
  targets.forEach((el) => {
    done.add(el);
    io.observe(el);
  });
}

/**
 * Copy buttons beside text a visitor may want to paste elsewhere, such as the
 * apply address on a job post (Dec 9, 2026). They are hidden in the HTML and
 * shown only where the clipboard works, so a button never does nothing. A status
 * line in the same [data-copy-group] tells screen readers it worked.
 */
function copyButtons(root: ParentNode) {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) return;
  root.querySelectorAll<HTMLButtonElement>('button[data-copy]').forEach((button) => {
    if (done.has(button)) return;
    done.add(button);
    const label = button.textContent;
    const status = button.closest('[data-copy-group]')?.querySelector<HTMLElement>('[data-copy-status]');
    let timer: number | undefined;
    button.hidden = false;
    button.addEventListener('click', async () => {
      const value = button.dataset.copy ?? '';
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = 'Copied';
        if (status) status.textContent = `Copied ${value}`;
      } catch {
        button.textContent = 'Select and copy';
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.textContent = label;
        if (status) status.textContent = '';
      }, 2500);
    });
  });
}

/** Brings up the phone bar once the page's opening buttons have scrolled off the top, and puts it away again on the way back up. */
function mobileBar(root: ParentNode) {
  const bar = root.querySelector<HTMLElement>('[data-mobile-bar]');
  const actions = root.querySelector<HTMLElement>(HERO_ACTIONS);
  if (!bar || !actions || done.has(bar)) return;
  done.add(bar);
  /*
   * The margin stretches the watched area far below the screen, so buttons that
   * are still further down the page count as in view. Leaving it then means one
   * thing, scrolled off the top, even when a link jumps straight past them.
   */
  new IntersectionObserver((entries) => bar.toggleAttribute(BAR_SHOWN, !entries[entries.length - 1].isIntersecting), { rootMargin: '0px 0px 100000px 0px' }).observe(actions);
}

export function enhance(root: ParentNode = document) {
  // Staging and Storybook have no GA4 tag: log events to the console instead (see BaseLayout).
  if (typeof window !== 'undefined' && !window.gtag) window.gtag = (...args: unknown[]) => console.info('[analytics]', ...args);
  // A plain click on a Meevo link opens the screen that explains Meevo first (BOOK_INTERSTITIAL).
  trackClicks(document, openHandoff);
  carousels(root);
  maps(root);
  copyButtons(root);
  mobileBar(root);
}
