// Mock uuid so it works in CommonJS / ts-jest environment
jest.mock('uuid', () => ({ v4: () => 'test-uuid' }));

import {
  createBookmark,
  updateBookmarkById,
  deleteBookmarkById,
  toggleBookmarkFavorite,
} from '../bookmarkService';
import type { Bookmark, BookmarkFormData } from '@/types/bookmark';

const mockFormData: BookmarkFormData = {
  title: 'Test Bookmark',
  url: 'https://test.com',
  description: 'A test bookmark',
  category: 'Technology',
  tags: ['test'],
  isFavorite: false,
};

const mockBookmark: Bookmark = {
  id: 'abc-123',
  ...mockFormData,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('createBookmark', () => {
  it('creates a bookmark with a non-empty id', () => {
    const bm = createBookmark(mockFormData);
    expect(typeof bm.id).toBe('string');
    expect(bm.id.length).toBeGreaterThan(0);
  });

  it('sets createdAt and updatedAt to the same ISO string', () => {
    const bm = createBookmark(mockFormData);
    expect(bm.createdAt).toBe(bm.updatedAt);
    expect(() => new Date(bm.createdAt)).not.toThrow();
  });

  it('copies all form data fields', () => {
    const bm = createBookmark(mockFormData);
    expect(bm.title).toBe(mockFormData.title);
    expect(bm.url).toBe(mockFormData.url);
    expect(bm.tags).toEqual(mockFormData.tags);
  });
});

describe('updateBookmarkById', () => {
  it('updates only the matched bookmark', () => {
    const list = [mockBookmark, { ...mockBookmark, id: 'xyz-456', title: 'Other' }];
    const updated = updateBookmarkById(list, 'abc-123', { title: 'Updated' });
    expect(updated.find((b) => b.id === 'abc-123')?.title).toBe('Updated');
    expect(updated.find((b) => b.id === 'xyz-456')?.title).toBe('Other');
  });

  it('returns same list if id not found', () => {
    const list = [mockBookmark];
    const updated = updateBookmarkById(list, 'nonexistent', { title: 'X' });
    expect(updated[0].title).toBe(mockBookmark.title);
  });

  it('updates updatedAt timestamp', () => {
    const list = [mockBookmark];
    const updated = updateBookmarkById(list, 'abc-123', { title: 'New' });
    expect(updated[0].updatedAt).not.toBe(mockBookmark.updatedAt);
  });
});

describe('deleteBookmarkById', () => {
  it('removes the bookmark with the given id', () => {
    const list = [mockBookmark, { ...mockBookmark, id: 'xyz-456' }];
    const result = deleteBookmarkById(list, 'abc-123');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('xyz-456');
  });

  it('returns an empty array when the only bookmark is deleted', () => {
    const result = deleteBookmarkById([mockBookmark], 'abc-123');
    expect(result).toHaveLength(0);
  });
});

describe('toggleBookmarkFavorite', () => {
  it('toggles isFavorite from false to true', () => {
    const list = [mockBookmark];
    const result = toggleBookmarkFavorite(list, 'abc-123');
    expect(result[0].isFavorite).toBe(true);
  });

  it('toggles isFavorite from true to false', () => {
    const list = [{ ...mockBookmark, isFavorite: true }];
    const result = toggleBookmarkFavorite(list, 'abc-123');
    expect(result[0].isFavorite).toBe(false);
  });
});
