import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const fieldNames = (file: string) =>
  [...readFileSync(file, 'utf8').matchAll(/<(?:input|textarea)\b[^>]*?\bname="([^"]+)"/g)]
    .map((match) => match[1])
    .sort();

describe('Netlify form definition', () => {
  // Netlify only stores the fields declared in the static form.
  it('declares every field the contact form sends', () => {
    expect(fieldNames('public/contact.html')).toEqual(fieldNames('components/contactform.tsx'));
  });
});
