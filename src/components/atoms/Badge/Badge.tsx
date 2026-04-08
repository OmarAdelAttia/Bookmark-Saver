import type { ReactNode } from 'react';
import styles from './Badge.module.scss';

// ============================================================
// BADGE ATOM
// ============================================================

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  color?: string; // custom hex color override
  className?: string;
  onClick?: () => void;
  removable?: boolean;
  onRemove?: () => void;
}

export function Badge({
  children,
  variant = 'default',
  color,
  className = '',
  onClick,
  removable,
  onRemove,
}: BadgeProps) {
  const style = color ? ({ '--badge-color': color } as React.CSSProperties) : undefined;

  return (
    <span
      className={[
        styles.badge,
        styles[`badge--${variant}`],
        color ? styles['badge--custom'] : '',
        onClick ? styles['badge--clickable'] : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
      {removable && (
        <button
          type="button"
          className={styles.removeBtn}
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          aria-label={`Remove ${children}`}
        >
          ×
        </button>
      )}
    </span>
  );
}
