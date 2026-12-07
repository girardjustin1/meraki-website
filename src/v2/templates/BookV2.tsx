import type { ReactNode } from 'react';
import { ShellV2 } from '../components/ShellV2';
import { Accent } from '../../lib/Accent';
import t from './book.module.css';

/**
 * `flow` is the BookFlowV2 island. Astro passes it in with client:load so the
 * chooser is the only part of the page that ships JavaScript. There is no
 * closing booking band here: the page is the booking step.
 */
export function BookV2({ flow }: { flow?: ReactNode }) {
  return (
    <ShellV2 currentPath="/book/" closing={null}>
      <header className={`container ${t.top}`}>
        <h1>
          <Accent text="Book your *visit*" />
        </h1>
        <p className={t.lead}>Choose your salon, then pick your service, day and time on our secure booking page. Every price is on our menu before you book.</p>
      </header>
      {flow}
    </ShellV2>
  );
}
