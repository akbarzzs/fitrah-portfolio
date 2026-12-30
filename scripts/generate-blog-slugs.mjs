import { readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { slugify } from '../lib/slugify.mjs';

const blogDirectory = join(process.cwd(), 'content', 'blog');
const filenames = await readdir(blogDirectory);
const slugs = filenames
  .filter((filename) => filename.endsWith('.md'))
  .map((filename) => slugify(filename.slice(0, -3)))
  .filter(Boolean)
  .sort();

const generatedFile = join(process.cwd(), 'lib', 'generated-blog-slugs.ts');
await writeFile(
  generatedFile,
  `export const blogSlugs = ${JSON.stringify(slugs)} as const;\n`,
  'utf8',
);
