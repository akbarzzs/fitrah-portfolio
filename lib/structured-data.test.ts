import { describe, expect, it } from 'vitest';
import { buildBlogPostJsonLd, buildHomeJsonLd, serializeJsonLd } from './structured-data';

describe('structured-data helpers', () => {
  it('escapes "<" characters to prevent script tag breakouts in JSON-LD', () => {
    const serialized = serializeJsonLd({ title: '</script><script>alert(1)</script>' });
    expect(serialized).not.toContain('</script>');
    expect(serialized).toContain('\\u003c/script>');
  });

  it('builds ProfessionalService and FAQPage graph for home page', () => {
    const data = buildHomeJsonLd('id');
    const [serviceNode, faqNode] = data['@graph'];
    expect(data['@graph']).toHaveLength(2);
    expect(serviceNode?.['@type']).toBe('ProfessionalService');
    expect(faqNode?.['@type']).toBe('FAQPage');
    expect(faqNode && 'mainEntity' in faqNode ? (faqNode.mainEntity?.length ?? 0) : 0).toBeGreaterThan(0);
  });

  it('builds BlogPosting structured data', () => {
    const data = buildBlogPostJsonLd({
      title: 'Test Article',
      description: 'Short summary',
      url: 'https://example.com/id/blog/test-article',
      datePublished: '2026-10-21T00:00:00.000Z',
      category: 'SOP',
    });

    expect(data['@type']).toBe('BlogPosting');
    expect(data.headline).toBe('Test Article');
    expect(data.datePublished).toBe('2026-10-21T00:00:00.000Z');
    expect(data.articleSection).toBe('SOP');
  });
});
