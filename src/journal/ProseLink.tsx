import type { AnchorHTMLAttributes } from 'react';
import { url } from '../lib/asset';

/** Markdown links in articles: keeps "/services/..." links working under the deploy base. */
export function ProseLink({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...rest} href={href === undefined ? undefined : url(href)} />;
}
