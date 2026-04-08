import { isValidUrl, validateBookmarkForm, hasValidationErrors } from '../validators';

describe('isValidUrl', () => {
  it('returns true for valid http URL', () => {
    expect(isValidUrl('http://example.com')).toBe(true);
  });

  it('returns true for valid https URL', () => {
    expect(isValidUrl('https://example.com/path?q=1')).toBe(true);
  });

  it('returns false for missing protocol', () => {
    expect(isValidUrl('example.com')).toBe(false);
  });

  it('returns false for ftp protocol', () => {
    expect(isValidUrl('ftp://example.com')).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(isValidUrl('')).toBe(false);
  });

  it('returns false for plain text', () => {
    expect(isValidUrl('not a url')).toBe(false);
  });
});

describe('validateBookmarkForm', () => {
  const validForm = {
    title: 'My Bookmark',
    url: 'https://example.com',
    description: '',
    category: 'Technology' as const,
    tags: [],
    isFavorite: false,
  };

  it('returns no errors for a valid form', () => {
    const errors = validateBookmarkForm(validForm);
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it('requires title', () => {
    const errors = validateBookmarkForm({ ...validForm, title: '' });
    expect(errors.title).toBeDefined();
  });

  it('requires url', () => {
    const errors = validateBookmarkForm({ ...validForm, url: '' });
    expect(errors.url).toBeDefined();
  });

  it('validates url format', () => {
    const errors = validateBookmarkForm({ ...validForm, url: 'not-a-url' });
    expect(errors.url).toBeDefined();
  });

  it('enforces max title length', () => {
    const errors = validateBookmarkForm({ ...validForm, title: 'a'.repeat(101) });
    expect(errors.title).toBeDefined();
  });

  it('enforces max description length', () => {
    const errors = validateBookmarkForm({ ...validForm, description: 'x'.repeat(301) });
    expect(errors.description).toBeDefined();
  });

  it('enforces max tags count', () => {
    const errors = validateBookmarkForm({ ...validForm, tags: ['a', 'b', 'c', 'd', 'e', 'f'] });
    expect(errors.tags).toBeDefined();
  });
});

describe('hasValidationErrors', () => {
  it('returns false for empty errors object', () => {
    expect(hasValidationErrors({})).toBe(false);
  });

  it('returns true when there are errors', () => {
    expect(hasValidationErrors({ title: 'required' })).toBe(true);
  });
});
