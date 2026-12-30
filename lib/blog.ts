import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { slugify } from './slugify.mjs';

const postsDirectory = path.join(process.cwd(), 'content', 'blog');

export type BlogPostSummary = {
  slug: string;
  frontmatter: {
    title: string;
    date: string;
    excerpt?: string;
    category?: string;
  };
};

export type BlogPost = BlogPostSummary & {
  content: string;
};

function normalizeDate(value: unknown): string {
  if (!(value instanceof Date) && typeof value !== 'string') return '';

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}

export function parseFrontmatter(
  slug: string,
  data: unknown,
): BlogPostSummary['frontmatter'] {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new Error(`Invalid blog post "${slug}.md": frontmatter must be an object.`);
  }

  const metadata = data as Record<string, unknown>;
  const title = typeof metadata.title === 'string' ? metadata.title.trim() : '';
  if (!title) {
    throw new Error(`Invalid blog post "${slug}.md": title must be a non-empty string.`);
  }

  const date = normalizeDate(metadata.date);
  if (!date) {
    throw new Error(`Invalid blog post "${slug}.md": date must be a valid date.`);
  }

  const excerpt = typeof metadata.excerpt === 'string' ? metadata.excerpt.trim() : undefined;
  const category = typeof metadata.category === 'string' ? metadata.category.trim() : undefined;

  return {
    title,
    date,
    ...(excerpt ? { excerpt } : {}),
    ...(category ? { category } : {}),
  };
}

function postFiles(): Map<string, string> {
  return new Map(
    fs
      .readdirSync(postsDirectory)
      .filter((fileName) => fileName.endsWith('.md'))
      .map((fileName) => [slugify(fileName.slice(0, -3)), fileName]),
  );
}

function readPost(slug: string): BlogPost | null {
  const fileName = postFiles().get(slug);
  if (!fileName) return null;

  const fullPath = path.join(postsDirectory, fileName);

  const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'));

  return {
    slug,
    frontmatter: parseFrontmatter(slug, data),
    content,
  };
}

export function getAllPosts(): BlogPostSummary[] {
  return [...postFiles().keys()]
    .map(readPost)
    .filter((post): post is BlogPost => post !== null)
    .map(({ slug, frontmatter }) => ({ slug, frontmatter }))
    .sort((a, b) => {
      const dateDifference =
        (Date.parse(b.frontmatter.date) || 0) - (Date.parse(a.frontmatter.date) || 0);
      return dateDifference || a.slug.localeCompare(b.slug);
    });
}

export function getPostBySlug(slug: string): BlogPost | null {
  return readPost(slug);
}
