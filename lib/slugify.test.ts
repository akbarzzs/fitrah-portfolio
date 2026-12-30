import { describe, expect, it } from 'vitest';
import { slugify } from './slugify.mjs';

describe('slugify', () => {
  it.each([
    ['tips-sop-no.-1', 'tips-sop-no-1'],
    ['sop-café-~-versi-2.0', 'sop-cafe-versi-2-0'],
    ['manfaat-sop-operasional', 'manfaat-sop-operasional'],
  ])('turns the file name "%s" into "%s"', (name, slug) => {
    expect(slugify(name)).toBe(slug);
  });
});
