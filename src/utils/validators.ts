import { MAX_DESCRIPTION_LENGTH, MAX_TAG_LENGTH, MAX_TAGS, MAX_TITLE_LENGTH } from '@/constants';
import type { BookmarkFormData } from '@/types/bookmark';

// ============================================================
// VALIDATORS
// ============================================================

export interface ValidationErrors {
  title?: string;
  url?: string;
  description?: string;
  tags?: string;
}

export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateBookmarkForm(data: Partial<BookmarkFormData>): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.title?.trim()) {
    errors.title = 'Title is required.';
  } else if (data.title.trim().length > MAX_TITLE_LENGTH) {
    errors.title = `Title must be ${MAX_TITLE_LENGTH} characters or fewer.`;
  }

  if (!data.url?.trim()) {
    errors.url = 'URL is required.';
  } else if (!isValidUrl(data.url.trim())) {
    errors.url = 'Please enter a valid URL (must start with http:// or https://).';
  }

  if (data.description && data.description.length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Description must be ${MAX_DESCRIPTION_LENGTH} characters or fewer.`;
  }

  if (data.tags && data.tags.length > MAX_TAGS) {
    errors.tags = `You can add a maximum of ${MAX_TAGS} tags.`;
  } else if (data.tags?.some((tag) => tag.length > MAX_TAG_LENGTH)) {
    errors.tags = `Each tag must be ${MAX_TAG_LENGTH} characters or fewer.`;
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
