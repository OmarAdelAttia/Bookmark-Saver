'use client';

import { Badge } from '@/components/atoms/Badge/Badge';
import { ALL_CATEGORIES_LABEL, BOOKMARK_CATEGORIES, CATEGORY_COLORS } from '@/constants';
import type { BookmarkCategory } from '@/types/bookmark';
import styles from './CategoryFilter.module.scss';

// ============================================================
// CATEGORY FILTER MOLECULE
// ============================================================

interface CategoryFilterProps {
  selected: BookmarkCategory | 'All';
  onChange: (category: BookmarkCategory | 'All') => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className={styles.filterWrapper} role="group" aria-label="Filter by category">
      <button
        type="button"
        className={[styles.pill, selected === ALL_CATEGORIES_LABEL ? styles['pill--active'] : '']
          .filter(Boolean)
          .join(' ')}
        onClick={() => onChange('All')}
        aria-pressed={selected === 'All'}
      >
        All
      </button>

      {BOOKMARK_CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          className={[styles.pill, selected === category ? styles['pill--active'] : '']
            .filter(Boolean)
            .join(' ')}
          style={
            {
              '--pill-color': CATEGORY_COLORS[category],
            } as React.CSSProperties
          }
          onClick={() => onChange(category)}
          aria-pressed={selected === category}
        >
          <span
            className={styles.dot}
            style={{ backgroundColor: CATEGORY_COLORS[category] }}
            aria-hidden="true"
          />
          {category}
        </button>
      ))}
    </div>
  );
}
