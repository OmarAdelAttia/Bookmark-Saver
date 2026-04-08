'use client';

import { Button } from '@/components/atoms/Button/Button';
import { SearchBar } from '@/components/molecules/SearchBar/SearchBar';
import { useBookmarkContext } from '@/context/BookmarkContext';
import styles from './Header.module.scss';

// ============================================================
// HEADER ORGANISM
// ============================================================

interface HeaderProps {
  onAddClick: () => void;
}

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export function Header({ onAddClick }: HeaderProps) {
  const { searchQuery, setSearchQuery, totalCount, favoriteCount } = useBookmarkContext();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">🔖</span>
          <div className={styles.brandText}>
            <span className={styles.appName}>Bookmark Saver</span>
            <span className={styles.stats}>
              {totalCount} saved · {favoriteCount} starred
            </span>
          </div>
        </div>

        {/* Search — full row on mobile, inline on md+ */}
        <div className={styles.searchWrapper}>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Add button — icon-only on xs, label on sm+ */}
        <div className={styles.addBtn}>
          <Button
            variant="primary"
            onClick={onAddClick}
            leftIcon={<PlusIcon />}
            aria-label="Add bookmark"
          >
            <span className={styles.addBtnLabel}>Add Bookmark</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
