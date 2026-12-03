import { describe, expect, it } from 'vitest';
import { localizedPath, localizedUrl } from './site';

describe('localized URLs', () => {
  it('builds locale-prefixed paths for roots and nested pages', () => {
    expect(localizedPath('/', 'en')).toBe('/en');
    expect(localizedPath('/blog/an-article', 'id')).toBe('/id/blog/an-article');
  });

  it('builds absolute canonical URLs without locale query parameters', () => {
    const url = new URL(localizedUrl('/blog/an-article', 'en'));

    expect(url.pathname).toBe('/en/blog/an-article');
    expect(url.search).toBe('');
  });
});
