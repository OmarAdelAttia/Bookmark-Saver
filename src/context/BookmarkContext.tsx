'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { useBookmarks, useFilteredBookmarks } from '@/hooks/useBookmarks';
import type {
  BookmarkCategory,
  BookmarkContextValue,
  BookmarkFormData,
  SortOption,
  ViewMode,
} from '@/types/bookmark';

// ============================================================
// BOOKMARK CONTEXT
// ============================================================

const BookmarkContext = createContext<BookmarkContextValue | null>(null);

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const { bookmarks, addBookmark, updateBookmark, deleteBookmark, toggleFavorite, favoriteCount } =
    useBookmarks();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BookmarkCategory | 'All'>('All');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const filteredBookmarks = useFilteredBookmarks(
    bookmarks,
    searchQuery,
    selectedCategory,
    showFavoritesOnly,
    sortBy
  );

  const value: BookmarkContextValue = {
    bookmarks,
    searchQuery,
    selectedCategory,
    showFavoritesOnly,
    sortBy,
    viewMode,
    addBookmark: (data: BookmarkFormData) => addBookmark(data),
    updateBookmark,
    deleteBookmark,
    toggleFavorite,
    setSearchQuery,
    setSelectedCategory,
    setShowFavoritesOnly,
    setSortBy,
    setViewMode,
    filteredBookmarks,
    totalCount: bookmarks.length,
    favoriteCount,
  };

  return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>;
}

export function useBookmarkContext(): BookmarkContextValue {
  const ctx = useContext(BookmarkContext);
  if (!ctx) {
    throw new Error('useBookmarkContext must be used within a BookmarkProvider');
  }
  return ctx;
}
