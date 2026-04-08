import { extractDomain, truncate, parseTags, formatRelativeTime } from '../formatters';

describe('extractDomain', () => {
  it('extracts domain from https URL', () => {
    expect(extractDomain('https://www.example.com/path')).toBe('example.com');
  });

  it('strips www prefix', () => {
    expect(extractDomain('https://www.github.com')).toBe('github.com');
  });

  it('returns input for invalid URL', () => {
    expect(extractDomain('not-a-url')).toBe('not-a-url');
  });
});

describe('truncate', () => {
  it('returns string unchanged if within limit', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('truncates and appends ellipsis', () => {
    expect(truncate('hello world', 8)).toBe('hello...');
  });

  it('handles exact length match', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });
});

describe('parseTags', () => {
  it('splits comma-separated tags', () => {
    expect(parseTags('react,typescript,nextjs')).toEqual(['react', 'typescript', 'nextjs']);
  });

  it('splits space-separated tags', () => {
    expect(parseTags('react typescript nextjs')).toEqual(['react', 'typescript', 'nextjs']);
  });

  it('lowercases tags', () => {
    expect(parseTags('React TypeScript')).toEqual(['react', 'typescript']);
  });

  it('filters empty strings', () => {
    expect(parseTags('  ,  ,  ')).toEqual([]);
  });

  it('handles mixed separators', () => {
    expect(parseTags('a, b c,d')).toEqual(['a', 'b', 'c', 'd']);
  });
});

describe('formatRelativeTime', () => {
  it('returns "just now" for very recent dates', () => {
    const now = new Date().toISOString();
    expect(formatRelativeTime(now)).toBe('just now');
  });

  it('returns minutes for dates < 1 hour ago', () => {
    const past = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    expect(formatRelativeTime(past)).toBe('5 minutes ago');
  });

  it('returns hours for dates < 1 day ago', () => {
    const past = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString();
    expect(formatRelativeTime(past)).toBe('3 hours ago');
  });

  it('returns "1 minute ago" (singular)', () => {
    const past = new Date(Date.now() - 61 * 1000).toISOString();
    expect(formatRelativeTime(past)).toBe('1 minute ago');
  });
});
