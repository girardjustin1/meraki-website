import type { MouseEvent, ReactNode } from 'react';
import '../../v2/v2.css';

/**
 * Puts real Nov 15 components on a docs page. The `.v2` class switches on the
 * scoped tokens (`--v2-*`) they are styled with. Their links point at site
 * routes that do not exist inside Storybook, so clicks are stopped here: the
 * samples are for looking at, not for navigating.
 */
export function V2Stage({ children, className }: { children: ReactNode; className?: string }) {
  const stop = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as HTMLElement).closest('a');
    if (link && !link.getAttribute('href')?.startsWith('#')) event.preventDefault();
  };
  return (
    <div className={['v2', 'sb-unstyled', className].filter(Boolean).join(' ')} onClickCapture={stop}>
      {children}
    </div>
  );
}
