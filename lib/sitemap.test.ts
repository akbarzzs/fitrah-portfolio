import { describe, expect, it } from 'vitest';
import sitemap from '../app/sitemap';

describe('sitemap', () => {
  it('does not advertise untranslated blog posts as English pages', () => {
    const blogEntries = sitemap().filter(({ url }) => url.includes('/blog/'));

    expect(blogEntries.length).toBeGreaterThan(0);
    expect(blogEntries.every(({ url }) => url.includes('/id/blog/'))).toBe(true);
    expect(blogEntries.every(({ url }) => !url.includes('/en/blog/'))).toBe(true);
    expect(blogEntries.every((entry) => !entry.lastModified)).toBe(true);
  });
});
