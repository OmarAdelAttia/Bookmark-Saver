import type { BookmarkCategory, SortOption } from '@/types/bookmark';

// ============================================================
// APPLICATION CONSTANTS
// ============================================================

export const BOOKMARK_CATEGORIES: BookmarkCategory[] = [
  'Technology',
  'Design',
  'Development',
  'Science',
  'Business',
  'Education',
  'Entertainment',
  'News',
  'Health',
  'Other',
];

export const ALL_CATEGORIES_LABEL = 'All';

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'alphabetical', label: 'A → Z' },
  { value: 'category', label: 'By Category' },
];

export const CATEGORY_COLORS: Record<BookmarkCategory, string> = {
  Technology: '#4f46e5',
  Design: '#ec4899',
  Development: '#8b5cf6',
  Science: '#06b6d4',
  Business: '#f59e0b',
  Education: '#10b981',
  Entertainment: '#f97316',
  News: '#64748b',
  Health: '#14b8a6',
  Other: '#94a3b8',
};

export const LOCAL_STORAGE_KEY = 'bookmark-saver-bookmarks';

export const MAX_TAGS = 5;
export const MAX_TAG_LENGTH = 20;
export const MAX_TITLE_LENGTH = 100;
export const MAX_DESCRIPTION_LENGTH = 300;
