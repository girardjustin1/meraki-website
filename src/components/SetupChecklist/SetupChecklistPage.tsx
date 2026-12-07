import type { ChecklistSection, Owner } from '../../data/setupChecklist';
import { Accent } from '../../lib/Accent';
import { Logo } from '../Logo/Logo';
import { SetupChecklist } from './SetupChecklist';
import styles from './SetupChecklistPage.module.css';

export interface SetupChecklistPageProps {
  clientName: string;
  sections: ChecklistSection[];
  initialOwner?: Owner | 'All';
  storageKey?: string;
}

/** Private kickoff landing page for the client. Not part of the public site. */
export function SetupChecklistPage({ clientName, sections, initialOwner, storageKey }: SetupChecklistPageProps) {
  const total = sections.reduce((n, s) => n + s.items.length, 0);
  const yours = sections.reduce((n, s) => n + s.items.filter((i) => i.owner === 'Meraki').length, 0);
  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <div className="container">
          <Logo size={28} />
        </div>
      </header>
      <main className="container">
        <section className={styles.intro} aria-labelledby="kickoff-title">
          <span className="eyebrow">Getting started · Website & social</span>
          <h1 id="kickoff-title" className={styles.title}>
            <Accent text={`Welcome, *${clientName}.*`} />
          </h1>
          <p className="lead">
            Here is everything we need to set up before I can start managing the Meraki website and social channels, in the order we’ll
            tackle it. Access steps say exactly what to click. Wherever possible you invite me as a user, so Meraki keeps ownership of every
            account and can remove access at any time. Tick steps off as they’re done.
          </p>
          <dl className={styles.stats}>
            <div>
              <dt>Steps in total</dt>
              <dd>{total}</dd>
            </div>
            <div>
              <dt>For Meraki</dt>
              <dd>{yours}</dd>
            </div>
            <div>
              <dt>Phases</dt>
              <dd>{sections.length}</dd>
            </div>
          </dl>
          <ul className={styles.legend} aria-label="Who does what">
            <li>
              <strong>Meraki</strong> — something only you or your team can do or decide.
            </li>
            <li>
              <strong>Justin</strong> — something I’ll handle once I have what I need.
            </li>
            <li>
              <strong>Together</strong> — a decision or review we do as a pair.
            </li>
          </ul>
        </section>
        <SetupChecklist sections={sections} initialOwner={initialOwner} storageKey={storageKey} />
        <footer className={styles.footer}>
          <p>
            Questions? Email <a href="mailto:hello@girardjustin.com">hello@girardjustin.com</a>.
          </p>
        </footer>
      </main>
    </div>
  );
}
