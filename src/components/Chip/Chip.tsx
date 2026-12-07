import type { ButtonHTMLAttributes } from 'react';
import styles from './Chip.module.css';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  selected?: boolean;
}

/** Toggle button for filters. Announces its state with aria-pressed. */
export function Chip({ selected = false, className, ...rest }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={[styles.chip, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}
