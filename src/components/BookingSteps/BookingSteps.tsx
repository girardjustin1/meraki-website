import styles from './BookingSteps.module.css';

export interface BookingStepsProps {
  steps?: string[];
  /** Zero-based index of the current step. */
  current: number;
}

const DEFAULT_STEPS = ['Service', 'Options', 'Location & provider', 'Time', 'Review'];

export function BookingSteps({ steps = DEFAULT_STEPS, current }: BookingStepsProps) {
  return (
    <nav aria-label="Booking progress">
      <ol className={styles.steps}>
        {steps.map((label, i) => {
          const state = i < current ? 'complete' : i === current ? 'current' : 'upcoming';
          return (
            <li key={label} className={styles[state]} aria-current={state === 'current' ? 'step' : undefined}>
              <span className={styles.marker} aria-hidden="true">
                {state === 'complete' ? '✓' : i + 1}
              </span>
              <span>
                {label}
                {state === 'complete' && <span className="visually-hidden"> (completed)</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
