import { useEffect, type ReactElement, type ReactNode } from 'react';
import { enhance } from '../../v2/enhance';
import { V2Stage } from './V2Stage';

/**
 * Nov 15 building blocks shown outside a page, in a story (`v2Decorator`) or
 * on a docs page (`V2Live`): turns on the scoped tokens, runs the
 * progressive-enhancement script that ShellV2 normally runs (carousel buttons,
 * the map), and stops sample links from navigating away.
 */
export function V2Live({ children }: { children: ReactNode }) {
  useEffect(() => enhance(), []);
  return <V2Stage>{children}</V2Stage>;
}

export const v2Decorator = (Story: () => ReactElement) => (
  <V2Live>
    <Story />
  </V2Live>
);
