import type { SelectHTMLAttributes } from 'react';
import styles from './Select.module.scss';

// ============================================================
// SELECT ATOM
// ============================================================

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
}

export function Select({
  label,
  error,
  hint,
  options,
  id,
  className = '',
  ...rest
}: SelectProps) {
  const selectId = id ?? `select-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <div
      className={[styles.wrapper, error ? styles['wrapper--error'] : ''].filter(Boolean).join(' ')}
    >
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
          {rest.required && (
            <span className={styles.required} aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </label>
      )}
      <div className={styles.selectWrapper}>
        <select
          id={selectId}
          className={[styles.select, error ? styles['select--error'] : '', className]
            .filter(Boolean)
            .join(' ')}
          aria-invalid={!!error}
          aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className={styles.chevron} aria-hidden="true">
          ▾
        </span>
      </div>
      {error && (
        <p id={`${selectId}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${selectId}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}
