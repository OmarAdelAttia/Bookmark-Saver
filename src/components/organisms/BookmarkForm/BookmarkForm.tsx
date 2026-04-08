'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { Input } from '@/components/atoms/Input/Input';
import { Textarea } from '@/components/atoms/Textarea/Textarea';
import { Select } from '@/components/atoms/Select/Select';
import { Badge } from '@/components/atoms/Badge/Badge';
import { BOOKMARK_CATEGORIES, MAX_DESCRIPTION_LENGTH, MAX_TAGS } from '@/constants';
import { parseTags } from '@/utils/formatters';
import { validateBookmarkForm, hasValidationErrors, type ValidationErrors } from '@/utils/validators';
import type { Bookmark, BookmarkCategory, BookmarkFormData } from '@/types/bookmark';
import styles from './BookmarkForm.module.scss';

// ============================================================
// BOOKMARK FORM ORGANISM
// ============================================================

interface BookmarkFormProps {
  onSubmit: (data: BookmarkFormData) => void;
  onCancel: () => void;
  initialData?: Bookmark;
}

const CATEGORY_OPTIONS = BOOKMARK_CATEGORIES.map((c) => ({ value: c, label: c }));

function buildInitialForm(initialData?: Bookmark): BookmarkFormData {
  if (!initialData) {
    return { title: '', url: '', description: '', category: 'Technology', tags: [], isFavorite: false };
  }
  return {
    title: initialData.title,
    url: initialData.url,
    description: initialData.description,
    category: initialData.category,
    tags: [...initialData.tags],
    isFavorite: initialData.isFavorite,
  };
}

// NOTE: Mount this component with key={bookmark?.id ?? 'new'} in the parent so that
// state is fully reset when switching between add / edit modes.
export function BookmarkForm({ onSubmit, onCancel, initialData }: BookmarkFormProps) {
  const [formData, setFormData] = useState<BookmarkFormData>(() => buildInitialForm(initialData));
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const set = <K extends keyof BookmarkFormData>(key: K, value: BookmarkFormData[K]) => {
    setFormData((prev) => {
      const next = { ...prev, [key]: value };
      // Live-validate touched fields
      if (touched[key]) setErrors(validateBookmarkForm(next));
      return next;
    });
  };

  const blur = (key: string) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    setErrors(validateBookmarkForm(formData));
  };

  const addTag = () => {
    const tags = parseTags(tagInput);
    if (!tags.length) return;
    const next = [...new Set([...formData.tags, ...tags])].slice(0, MAX_TAGS);
    set('tags', next);
    setTagInput('');
  };

  const removeTag = (tag: string) => {
    set('tags', formData.tags.filter((t) => t !== tag));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Touch all fields to show all errors
    setTouched(Object.fromEntries(Object.keys(formData).map((k) => [k, true])));
    const validationErrors = validateBookmarkForm(formData);
    setErrors(validationErrors);
    if (hasValidationErrors(validationErrors)) return;
    onSubmit(formData);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>
        <Input
          label="Title"
          required
          value={formData.title}
          onChange={(e) => set('title', e.target.value)}
          onBlur={() => blur('title')}
          error={touched.title ? errors.title : undefined}
          placeholder="My Awesome Resource"
          maxLength={100}
        />

        <Input
          label="URL"
          required
          type="url"
          value={formData.url}
          onChange={(e) => set('url', e.target.value)}
          onBlur={() => blur('url')}
          error={touched.url ? errors.url : undefined}
          placeholder="https://example.com"
          leftIcon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          }
        />

        <Select
          label="Category"
          required
          value={formData.category}
          onChange={(e) => set('category', e.target.value as BookmarkCategory)}
          options={CATEGORY_OPTIONS}
        />

        <Textarea
          label="Description"
          value={formData.description}
          onChange={(e) => set('description', e.target.value)}
          onBlur={() => blur('description')}
          error={touched.description ? errors.description : undefined}
          placeholder="A short description of the resource…"
          rows={3}
          charCount={formData.description.length}
          maxCharCount={MAX_DESCRIPTION_LENGTH}
        />

        {/* Tags */}
        <div className={styles.tagsSection}>
          <div className={styles.tagInput}>
            <Input
              label={`Tags (${formData.tags.length}/${MAX_TAGS})`}
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ',') {
                  e.preventDefault();
                  addTag();
                }
              }}
              placeholder="Type a tag and press Enter"
              hint="Separate tags with commas or press Enter"
              error={touched.tags ? errors.tags : undefined}
              disabled={formData.tags.length >= MAX_TAGS}
            />
          </div>

          {formData.tags.length > 0 && (
            <div className={styles.tagList}>
              {formData.tags.map((tag) => (
                <Badge key={tag} variant="primary" removable onRemove={() => removeTag(tag)}>
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Favorite toggle */}
        <label className={styles.favoriteToggle}>
          <input
            type="checkbox"
            checked={formData.isFavorite}
            onChange={(e) => set('isFavorite', e.target.checked)}
            className={styles.checkbox}
          />
          <span>⭐ Mark as favorite</span>
        </label>
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialData ? 'Save Changes' : 'Add Bookmark'}
        </Button>
      </div>
    </form>
  );
}
