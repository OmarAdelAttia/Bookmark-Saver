// ============================================================
// BOOKMARK TYPES
// ============================================================

export type BookmarkCategory =
  | 'Technology'
  | 'Design'
  | 'Development'
  | 'Science'
  | 'Business'
  | 'Education'
  | 'Entertainment'
  | 'News'
  | 'Health'
  | 'Other';

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  description: string;
  category: BookmarkCategory;
  tags: string[];
  isFavorite: boolean;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export type BookmarkFormData = Omit<Bookmark, 'id' | 'createdAt' | 'updatedAt'>;

export interface BookmarkState {
  bookmarks: Bookmark[];
  searchQuery: string;
  selectedCategory: BookmarkCategory | 'All';
  showFavoritesOnly: boolean;
  sortBy: SortOption;
  viewMode: ViewMode;
}

export type SortOption = 'newest' | 'oldest' | 'alphabetical' | 'category';

export type ViewMode = 'grid' | 'list';

export interface BookmarkContextValue extends BookmarkState {
  addBookmark: (data: BookmarkFormData) => void;
  updateBookmark: (id: string, data: Partial<BookmarkFormData>) => void;
  deleteBookmark: (id: string) => void;
  toggleFavorite: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: BookmarkCategory | 'All') => void;
  setShowFavoritesOnly: (value: boolean) => void;
  setSortBy: (sort: SortOption) => void;
  setViewMode: (mode: ViewMode) => void;
  filteredBookmarks: Bookmark[];
  totalCount: number;
  favoriteCount: number;
}
