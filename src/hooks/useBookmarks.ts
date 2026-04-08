import { useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import {
  createBookmark,
  deleteBookmarkById,
  toggleBookmarkFavorite,
  updateBookmarkById,
} from '@/services/bookmarkService';
import { LOCAL_STORAGE_KEY } from '@/constants';
import type { Bookmark, BookmarkFormData, SortOption } from '@/types/bookmark';

// ============================================================
// useBookmarks — core bookmark CRUD hook
// ============================================================

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorage<Bookmark[]>(LOCAL_STORAGE_KEY, []);

  const addBookmark = (data: BookmarkFormData) => {
    const newBookmark = createBookmark(data);
    setBookmarks((prev) => [newBookmark, ...prev]);
  };

  const updateBookmark = (id: string, data: Partial<BookmarkFormData>) => {
    setBookmarks((prev) => updateBookmarkById(prev, id, data));
  };

  const deleteBookmark = (id: string) => {
    setBookmarks((prev) => deleteBookmarkById(prev, id));
  };

  const toggleFavorite = (id: string) => {
    setBookmarks((prev) => toggleBookmarkFavorite(prev, id));
  };

  const favoriteCount = useMemo(() => bookmarks.filter((b) => b.isFavorite).length, [bookmarks]);

  return {
    bookmarks,
    addBookmark,
    updateBookmark,
    deleteBookmark,
    toggleFavorite,
    totalCount: bookmarks.length,
    favoriteCount,
  };
}

// ============================================================
// useFilteredBookmarks — derived filtered/sorted list
// ============================================================

export function useFilteredBookmarks(
  bookmarks: Bookmark[],
  searchQuery: string,
  selectedCategory: string,
  showFavoritesOnly: boolean,
  sortBy: SortOption
): Bookmark[] {
  return useMemo(() => {
    let result = [...bookmarks];

    if (showFavoritesOnly) {
      result = result.filter((b) => b.isFavorite);
    }

    if (selectedCategory !== 'All') {
      result = result.filter((b) => b.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.url.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          b.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'alphabetical':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'category':
        result.sort((a, b) => a.category.localeCompare(b.category));
        break;
    }

    return result;
  }, [bookmarks, searchQuery, selectedCategory, showFavoritesOnly, sortBy]);
}
