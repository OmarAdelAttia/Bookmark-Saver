import { v4 as uuidv4 } from 'uuid';
import { LOCAL_STORAGE_KEY } from '@/constants';
import type { Bookmark, BookmarkFormData } from '@/types/bookmark';

// ============================================================
// BOOKMARK SERVICE  — localStorage CRUD
// ============================================================

export function loadBookmarks(): Bookmark[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Bookmark[];
  } catch {
    return [];
  }
}

export function saveBookmarks(bookmarks: Bookmark[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(bookmarks));
}

export function createBookmark(data: BookmarkFormData): Bookmark {
  const now = new Date().toISOString();
  return {
    ...data,
    id: uuidv4(),
    createdAt: now,
    updatedAt: now,
  };
}

export function updateBookmarkById(
  bookmarks: Bookmark[],
  id: string,
  data: Partial<BookmarkFormData>
): Bookmark[] {
  return bookmarks.map((b) =>
    b.id === id ? { ...b, ...data, updatedAt: new Date().toISOString() } : b
  );
}

export function deleteBookmarkById(bookmarks: Bookmark[], id: string): Bookmark[] {
  return bookmarks.filter((b) => b.id !== id);
}

export function toggleBookmarkFavorite(bookmarks: Bookmark[], id: string): Bookmark[] {
  return bookmarks.map((b) =>
    b.id === id ? { ...b, isFavorite: !b.isFavorite, updatedAt: new Date().toISOString() } : b
  );
}
