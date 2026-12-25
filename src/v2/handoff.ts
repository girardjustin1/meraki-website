/**
 * Opens the screen between a Book link and Meevo (HandoffDialog.tsx) and runs
 * its countdown. Called by the click listener in src/lib/analytics.ts for a
 * plain click on any Meevo booking link outside the dialog.
 *
 * Events: `book_interstitial` with action shown | continue | auto | stay, plus
 * salon and service. `book_click` is sent when the guest actually leaves for
 * Meevo (Continue, or the countdown running out), so it still counts real
 * hand-offs and is not doubled.
 */
import { HANDOFF_ID } from './components/handoffId';
import { track, withoutLinker } from '../lib/analytics';

type Params = Record<string, string | undefined>;
interface Salon {
  name: string;
  phone: string;
  tel: string;
}

let timer: number | undefined;
let wired = false;
/** Set when the guest leaves for Meevo, so closing the dialog on the way out is not counted as staying. */
let leaving = false;

const stop = (dialog: HTMLDialogElement) => {
  window.clearInterval(timer);
  timer = undefined;
  delete dialog.dataset.running;
};

/** Open the screen for this link. Returns false when there is no screen on the page, so the link just navigates. */
export function openHandoff(link: HTMLAnchorElement, params: Params): boolean {
  const dialog = document.getElementById(HANDOFF_ID) as HTMLDialogElement | null;
  if (!dialog || typeof dialog.showModal !== 'function') return false;
  const salons = JSON.parse(dialog.dataset.salons ?? '{}') as Record<string, Salon>;
  const salon = params.salon ? salons[params.salon] : undefined;
  const q = <T extends Element>(sel: string) => dialog.querySelector<T>(sel);
  const all = (sel: string) => dialog.querySelectorAll<HTMLElement>(sel);

  // Fill in the salon and the link.
  const welcome = q('[data-handoff-welcome]');
  if (welcome) welcome.textContent = `“Welcome to Meraki Spa${salon ? ` ${salon.name}` : ''}”`;
  all('[data-handoff-any]').forEach((el) => (el.hidden = Boolean(salon)));
  all('[data-handoff-salon-only]').forEach((el) => (el.hidden = !salon));
  const call = q<HTMLElement>('[data-handoff-call]');
  const tel = q<HTMLAnchorElement>('[data-handoff-tel]');
  if (call) call.hidden = !salon;
  if (tel && salon) {
    tel.href = salon.tel;
    tel.textContent = `${salon.name} ${salon.phone}`;
  }
  const go = q<HTMLAnchorElement>('[data-handoff-continue]')!;
  go.href = link.href;
  go.target = link.target;
  // book_click reads salon and service from these when Continue is clicked.
  if (params.salon) go.dataset.salon = params.salon;
  else delete go.dataset.salon;
  if (params.service && params.service !== 'any') go.dataset.service = params.service;
  else delete go.dataset.service;
  // Which button opened the screen, so book_click can tell the deep links apart (Dec 14, 2026).
  if (params.source_button) go.dataset.bookButton = params.source_button;
  else delete go.dataset.bookButton;

  if (!wired) {
    wired = true;
    q('[data-handoff-stay]')?.addEventListener('click', () => dialog.close());
    go.addEventListener('click', () => {
      leaving = true;
      stop(dialog);
      track('book_interstitial', { action: 'continue', salon: go.dataset.salon, service: go.dataset.service, source_button: go.dataset.bookButton });
    });
    // Stay, Escape or a click outside: count it as staying, unless the guest is on the way to Meevo.
    dialog.addEventListener('close', () => {
      stop(dialog);
      if (!leaving) track('book_interstitial', { action: 'stay', salon: go.dataset.salon, service: go.dataset.service, source_button: go.dataset.bookButton });
    });
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  leaving = false;
  stop(dialog);
  dialog.showModal();
  go.focus();
  track('book_interstitial', { action: 'shown', salon: params.salon, service: params.service, source_button: params.source_button });

  // The countdown: words every second and a bar that fills, then on to Meevo in this tab.
  const seconds = Number(dialog.dataset.seconds ?? 0);
  const count = q('[data-handoff-count]');
  if (seconds > 0) {
    let left = seconds;
    if (count) count.textContent = String(left);
    void dialog.offsetWidth; // restart the bar's animation
    dialog.dataset.running = '';
    timer = window.setInterval(() => {
      left -= 1;
      if (count) count.textContent = String(Math.max(left, 0));
      if (left > 0) return;
      leaving = true;
      stop(dialog);
      track('book_interstitial', { action: 'auto', salon: go.dataset.salon, service: go.dataset.service, source_button: go.dataset.bookButton });
      track('book_click', {
        salon: go.dataset.salon ?? 'any',
        service: go.dataset.service ?? 'any',
        source_button: go.dataset.bookButton ?? 'other',
        link_url: withoutLinker(go.href),
      });
      window.location.assign(go.href);
    }, 1000);
  }
  return true;
}
