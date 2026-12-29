import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import nextConfig from '../next.config';

describe('admin security headers', () => {
  // Netlify applies netlify.toml on top of the Next.js headers for static admin files.
  it('keeps netlify.toml in step with next.config.ts', async () => {
    const rules = await nextConfig.headers!();
    const fromNext = rules
      .find((rule) => rule.source === '/admin/:path*')!
      .headers.find((header) => header.key === 'Content-Security-Policy')!.value;
    const fromNetlify = readFileSync('netlify.toml', 'utf8').match(/Content-Security-Policy = "(.*)"/)![1];

    expect(fromNetlify).toBe(fromNext);
  });
});
