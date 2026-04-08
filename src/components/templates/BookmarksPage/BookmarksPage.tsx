'use client';

import { useState } from 'react';
import { Header } from '@/components/organisms/Header/Header';
import { Toolbar } from '@/components/organisms/Toolbar/Toolbar';
import { BookmarkList } from '@/components/organisms/BookmarkList/BookmarkList';
import { BookmarkForm } from '@/components/organisms/BookmarkForm/BookmarkForm';
import { Modal } from '@/components/organisms/Modal/Modal';
import { useBookmarkContext } from '@/context/BookmarkContext';
import type { Bookmark, BookmarkFormData } from '@/types/bookmark';
import styles from './BookmarksPage.module.scss';

// ============================================================
// BOOKMARKS PAGE TEMPLATE
// ============================================================

export function BookmarksPage() {
  const { addBookmark, updateBookmark, deleteBookmark, toggleFavorite, filteredBookmarks, searchQuery, selectedCategory, showFavoritesOnly, viewMode } =
    useBookmarkContext();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);

  const openAddForm = () => {
    setEditingBookmark(null);
    setIsFormOpen(true);
  };

  const openEditForm = (bookmark: Bookmark) => {
    setEditingBookmark(bookmark);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingBookmark(null);
  };

  const handleSubmit = (data: BookmarkFormData) => {
    if (editingBookmark) {
      updateBookmark(editingBookmark.id, data);
    } else {
      addBookmark(data);
    }
    closeForm();
  };

  const isFiltered =
    !!searchQuery.trim() || selectedCategory !== 'All' || showFavoritesOnly;

  return (
    <div className={styles.page}>
      <Header onAddClick={openAddForm} />

      <main className={styles.main}>
        <div className={styles.container}>
          <Toolbar />
          <BookmarkList
            bookmarks={filteredBookmarks}
            viewMode={viewMode}
            onDelete={deleteBookmark}
            onEdit={openEditForm}
            onToggleFavorite={toggleFavorite}
            onAddNew={openAddForm}
            isFiltered={isFiltered}
          />
        </div>
      </main>

      <Modal
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingBookmark ? 'Edit Bookmark' : 'Add New Bookmark'}
      >
        {/* key resets form state completely when switching add↔edit */}
        <BookmarkForm
          key={editingBookmark?.id ?? 'new'}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          initialData={editingBookmark ?? undefined}
        />
      </Modal>
    </div>
  );
}
