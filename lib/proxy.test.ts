import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { proxy } from '../proxy';

describe('blog proxy', () => {
  it('allows a known blog post', () => {
    const response = proxy(new NextRequest('https://example.test/id/blog/manfaat-sop-operasional'));

    expect(response.status).toBe(200);
    expect(response.headers.get('x-middleware-next')).toBe('1');
  });

  it('returns a 404 for an unknown blog post', () => {
    const response = proxy(new NextRequest('https://example.test/id/blog/missing-post'));

    expect(response.status).toBe(404);
    expect(response.headers.get('x-middleware-rewrite')).toContain('/__not-found__/global');
  });

  it.each([
    '/en/blog/invalid!slug',
    '/fr',
  ])(
    'returns a 404 for an invalid path: %s',
    (pathname) => {
      const response = proxy(new NextRequest(`https://example.test${pathname}`));

      expect(response.status).toBe(404);
      expect(response.headers.get('x-middleware-rewrite')).toContain('/__not-found__/global');
      expect(response.headers.get('x-middleware-request-x-not-found-language')).toBe(
        pathname.startsWith('/en/') ? 'en' : 'id',
      );
    },
  );

  it.each([
    ['/id/nonexistent-page', 'id'],
    ['/en/nonexistent-page', 'en'],
  ])('forwards locale to the global 404 for %s', (pathname, lang) => {
    const response = proxy(new NextRequest(`https://example.test${pathname}`));

    expect(response.headers.get('x-middleware-next')).toBe('1');
    expect(response.headers.get('x-middleware-request-x-not-found-language')).toBe(lang);
  });

  it.each([
    ['https://example.test/', '/id'],
    ['https://example.test/?lang=en', '/en'],
    ['https://example.test/blog?lang=en', '/en/blog'],
    ['https://example.test/blog/first-post?lang=en', '/en/blog/manfaat-sop-operasional'],
    ['https://example.test/id/blog?lang=en', '/id/blog'],
    ['https://example.test/id/blog/manfaat-sop-operasional?lang=en', '/id/blog/manfaat-sop-operasional'],
  ])('redirects legacy URL %s to %s', (requestUrl, location) => {
    const response = proxy(new NextRequest(requestUrl));

    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe(`https://example.test${location}`);
  });

  it('does not redirect Netlify form POSTs away from the submission endpoint', () => {
    const response = proxy(new NextRequest('https://example.test/', { method: 'POST' }));

    expect(response.headers.get('x-middleware-next')).toBe('1');
  });
});
