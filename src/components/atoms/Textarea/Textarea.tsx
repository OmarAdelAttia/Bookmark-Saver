import type { TextareaHTMLAttributes } from 'react';
import styles from './Textarea.module.scss';

// ============================================================
// TEXTAREA ATOM
// ============================================================

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  charCount?: number;
  maxCharCount?: number;
}

export function Textarea({
  label,
  error,
  hint,
  charCount,
  maxCharCount,
  id,
  className = '',
  rows = 3,
  ...rest
}: TextareaProps) {
  const textareaId = id ?? `textarea-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <div
      className={[styles.wrapper, error ? styles['wrapper--error'] : ''].filter(Boolean).join(' ')}
    >
      {label && (
        <div className={styles.labelRow}>
          <label htmlFor={textareaId} className={styles.label}>
            {label}
            {rest.required && (
              <span className={styles.required} aria-hidden="true">
                {' '}
                *
              </span>
            )}
          </label>
          {maxCharCount !== undefined && charCount !== undefined && (
            <span
              className={[
                styles.counter,
                charCount > maxCharCount ? styles['counter--over'] : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {charCount}/{maxCharCount}
            </span>
          )}
        </div>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className={[styles.textarea, error ? styles['textarea--error'] : '', className]
          .filter(Boolean)
          .join(' ')}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined
        }
        {...rest}
      />
      {error && (
        <p id={`${textareaId}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${textareaId}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}
