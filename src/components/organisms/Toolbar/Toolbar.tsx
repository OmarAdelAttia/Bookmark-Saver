'use client';

import { Button } from '@/components/atoms/Button/Button';
import { CategoryFilter } from '@/components/molecules/CategoryFilter/CategoryFilter';
import { SORT_OPTIONS } from '@/constants';
import { useBookmarkContext } from '@/context/BookmarkContext';
import styles from './Toolbar.module.scss';

// ============================================================
// TOOLBAR ORGANISM — filters, sort, view toggle
// ============================================================

export function Toolbar() {
  const {
    selectedCategory,
    setSelectedCategory,
    showFavoritesOnly,
    setShowFavoritesOnly,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    filteredBookmarks,
  } = useBookmarkContext();

  return (
    <div className={styles.toolbar}>
      {/* Row 1: categories */}
      <div className={styles.categoryRow}>
        <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
      </div>

      {/* Row 2: controls */}
      <div className={styles.controlsRow}>
        <div className={styles.leftControls}>
          <span className={styles.resultCount}>
            {filteredBookmarks.length} result{filteredBookmarks.length !== 1 ? 's' : ''}
          </span>

          <Button
            variant={showFavoritesOnly ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            leftIcon={<span>⭐</span>}
          >
            Favorites
          </Button>
        </div>

        <div className={styles.rightControls}>
          {/* Sort */}
          <div className={styles.sortWrapper}>
            <label htmlFor="sort-select" className={styles.sortLabel}>
              Sort:
            </label>
            <select
              id="sort-select"
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* View toggle */}
          <div className={styles.viewToggle} role="group" aria-label="View mode">
            <Button
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </Button>
            <Button
              variant={viewMode === 'list' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <circle cx="3" cy="6" r="1" fill="currentColor" />
                <circle cx="3" cy="12" r="1" fill="currentColor" />
                <circle cx="3" cy="18" r="1" fill="currentColor" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
