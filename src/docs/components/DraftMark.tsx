import type { ReactElement } from 'react';
import s from './draftMark.module.css';

/** The line across the top of anything the owner has not approved yet. */
export const DraftMark = () => (
  <p className={s.mark} data-nosnippet>
    <strong>Draft, not approved by the owner</strong>
  </p>
);

/** Puts the line above every story in a file. */
export const draftDecorator = (Story: () => ReactElement) => (
  <>
    <DraftMark />
    <Story />
  </>
);
