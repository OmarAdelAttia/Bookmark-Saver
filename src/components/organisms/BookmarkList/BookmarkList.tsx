'use client';

import { BookmarkCard } from '@/components/molecules/BookmarkCard/BookmarkCard';
import { Button } from '@/components/atoms/Button/Button';
import type { Bookmark, ViewMode } from '@/types/bookmark';
import styles from './BookmarkList.module.scss';

// ============================================================
// BOOKMARK LIST ORGANISM
// ============================================================

interface BookmarkListProps {
  bookmarks: Bookmark[];
  viewMode: ViewMode;
  onDelete: (id: string) => void;
  onEdit: (bookmark: Bookmark) => void;
  onToggleFavorite: (id: string) => void;
  onAddNew: () => void;
  isFiltered: boolean;
}

export function BookmarkList({
  bookmarks,
  viewMode,
  onDelete,
  onEdit,
  onToggleFavorite,
  onAddNew,
  isFiltered,
}: BookmarkListProps) {
  if (bookmarks.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon} aria-hidden="true">
          {isFiltered ? '🔍' : '🔖'}
        </span>
        <h2 className={styles.emptyTitle}>
          {isFiltered ? 'No bookmarks match your search' : 'No bookmarks yet'}
        </h2>
        <p className={styles.emptyText}>
          {isFiltered
            ? 'Try adjusting your filters or search query.'
            : 'Start building your collection by adding your first bookmark.'}
        </p>
        {!isFiltered && (
          <Button
            variant="primary"
            onClick={onAddNew}
            leftIcon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" />
              </svg>
            }
          >
            Add Your First Bookmark
          </Button>
        )}
      </div>
    );
  }

  return (
    <ul
      className={[
        styles.list,
        viewMode === 'grid' ? styles['list--grid'] : styles['list--list'],
      ]
        .filter(Boolean)
        .join(' ')}
      role="list"
    >
      {bookmarks.map((bookmark) => (
        <li key={bookmark.id} role="listitem">
          <BookmarkCard
            bookmark={bookmark}
            viewMode={viewMode}
            onDelete={onDelete}
            onEdit={onEdit}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  );
}
