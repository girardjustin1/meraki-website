import { Fragment } from 'react';

/**
 * Renders headline copy where words wrapped in *asterisks* become the italic
 * serif accent — the signature Meraki headline treatment.
 *   <Accent text="Make it *yours.*" />
 */
export function Accent({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Plain-text version for <title>, meta descriptions and alt text. */
export const stripAccent = (text: string) => text.replace(/\*/g, '');
