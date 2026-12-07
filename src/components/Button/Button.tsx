import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { url } from '../../lib/asset';
import styles from './Button.module.css';

type Common = {
  variant?: 'primary' | 'secondary' | 'inverse' | 'text';
  size?: 'md' | 'sm';
  fullWidth?: boolean;
  children: ReactNode;
};

export type ButtonProps = Common &
  (
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

/** Renders a link when given `href` (navigation) and a button otherwise (actions). */
export function Button({ variant = 'primary', size = 'md', fullWidth, className, ...rest }: ButtonProps) {
  const cls = [styles.button, styles[variant], styles[size], fullWidth && styles.full, className]
    .filter(Boolean)
    .join(' ');
  if (rest.href !== undefined) {
    return <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} href={url(rest.href)} />;
  }
  const { type = 'button', ...btn } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button type={type} className={cls} {...btn} />;
}
