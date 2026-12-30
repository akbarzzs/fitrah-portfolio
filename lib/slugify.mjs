/**
 * Turns an article file name into a URL-safe slug.
 * The CMS keeps dots and accented letters from the title in the file name.
 *
 * @param {string} name File name without the .md extension.
 * @returns {string}
 */
export function slugify(name) {
  return name
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
