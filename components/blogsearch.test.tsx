// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import BlogSearch from './blogsearch';
import type { BlogPostSummary } from '../lib/blog';
import { dictionary } from '../lib/dictionary';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

afterEach(() => {
  cleanup();
});

const samplePosts: BlogPostSummary[] = [
  {
    slug: 'sop-operasional',
    frontmatter: {
      title: 'Panduan SOP Operasional',
      date: '2026-10-21T00:00:00.000Z',
      excerpt: 'Langkah menyusun SOP tim.',
      category: 'SOP',
    },
  },
  {
    slug: 'audit-bisnis',
    frontmatter: {
      title: 'Audit Proses Bisnis',
      date: '2026-10-19T00:00:00.000Z',
      excerpt: 'Menemukan bottleneck kerja.',
      category: 'Audit',
    },
  },
];

describe('BlogSearch component', () => {
  it('filters posts by query and shows empty state when no results match', () => {
    render(<BlogSearch posts={samplePosts} lang="id" />);

    const input = screen.getByPlaceholderText(dictionary.id.blog.searchPlaceholder);
    fireEvent.change(input, { target: { value: 'Audit' } });

    expect(screen.getByText('Audit Proses Bisnis')).toBeTruthy();
    expect(screen.queryByText('Panduan SOP Operasional')).toBeNull();

    fireEvent.change(input, { target: { value: 'tidak-ada-hasil' } });
    expect(screen.getByRole('status').textContent).toBe(dictionary.id.blog.noResults);
  });
});
