'use client';

import { useState } from 'react';
import { Badge } from '@/components/atoms/Badge/Badge';
import { Button } from '@/components/atoms/Button/Button';
import { CATEGORY_COLORS } from '@/constants';
import { extractDomain, formatRelativeTime } from '@/utils/formatters';
import type { Bookmark } from '@/types/bookmark';
import styles from './BookmarkCard.module.scss';

// ============================================================
// BOOKMARK CARD MOLECULE
// ============================================================

interface BookmarkCardProps {
  bookmark: Bookmark;
  onDelete: (id: string) => void;
  onEdit: (bookmark: Bookmark) => void;
  onToggleFavorite: (id: string) => void;
  viewMode?: 'grid' | 'list';
}

export function BookmarkCard({
  bookmark,
  onDelete,
  onEdit,
  onToggleFavorite,
  viewMode = 'grid',
}: BookmarkCardProps) {
  const [imgError, setImgError] = useState(false);
  const domain = extractDomain(bookmark.url);
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;

  return (
    <article
      className={[styles.card, viewMode === 'list' ? styles['card--list'] : '']
        .filter(Boolean)
        .join(' ')}
    >
      {/* Header */}
      <div className={styles.cardHeader}>
        <div className={styles.faviconWrapper}>
          {!imgError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={faviconUrl}
              alt=""
              width={20}
              height={20}
              className={styles.favicon}
              onError={() => setImgError(true)}
            />
          ) : (
            <span className={styles.faviconFallback} aria-hidden="true">
              🔗
            </span>
          )}
        </div>

        <Badge
          color={CATEGORY_COLORS[bookmark.category]}
          className={styles.categoryBadge}
        >
          {bookmark.category}
        </Badge>

        <div className={styles.actions}>
          <Button
            variant="icon"
            size="sm"
            onClick={() => onToggleFavorite(bookmark.id)}
            aria-label={bookmark.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            className={[styles.favoriteBtn, bookmark.isFavorite ? styles['favoriteBtn--active'] : '']
              .filter(Boolean)
              .join(' ')}
          >
            {bookmark.isFavorite ? '★' : '☆'}
          </Button>
          <Button
            variant="icon"
            size="sm"
            onClick={() => onEdit(bookmark)}
            aria-label="Edit bookmark"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </Button>
          <Button
            variant="icon"
            size="sm"
            onClick={() => onDelete(bookmark.id)}
            aria-label="Delete bookmark"
            className={styles.deleteBtn}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className={styles.cardBody}>
        <h3 className={styles.title}>
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.titleLink}
          >
            {bookmark.title}
          </a>
        </h3>
        <p className={styles.domain}>{domain}</p>
        {bookmark.description && (
          <p className={styles.description}>{bookmark.description}</p>
        )}
      </div>

      {/* Footer */}
      <div className={styles.cardFooter}>
        {bookmark.tags.length > 0 && (
          <div className={styles.tags}>
            {bookmark.tags.slice(0, 4).map((tag) => (
              <Badge key={tag} variant="default">
                #{tag}
              </Badge>
            ))}
            {bookmark.tags.length > 4 && (
              <Badge variant="default">+{bookmark.tags.length - 4}</Badge>
            )}
          </div>
        )}
        <time className={styles.time} dateTime={bookmark.createdAt}>
          {formatRelativeTime(bookmark.createdAt)}
        </time>
      </div>
    </article>
  );
}
