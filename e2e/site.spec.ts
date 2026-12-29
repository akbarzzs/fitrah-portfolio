import { expect, test } from '@playwright/test';

test('root redirects to a localized home page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/(id|en)\/?$/);
  await expect(page.locator('h1').first()).toBeVisible();
});

test('contact form submits and shows success state', async ({ page }) => {
  await page.route('**/contact.html', (route) => route.fulfill({ status: 200, body: 'ok' }));
  await page.goto('/id');

  const form = page.locator('form[name="contact"]');
  await form.scrollIntoViewIfNeeded();
  await form.locator('input[name="name"]').fill('Budi Tester');
  await form.locator('input[name="email"]').fill('budi@example.com');
  await form.locator('textarea[name="message"]').fill('Halo, saya butuh bantuan SOP.');
  await form.locator('button[type="submit"]').click();

  await expect(page.getByRole('status')).toBeVisible();
});

test('contact form shows error state when submission fails', async ({ page }) => {
  await page.route('**/contact.html', (route) => route.fulfill({ status: 500, body: 'fail' }));
  await page.goto('/id');

  const form = page.locator('form[name="contact"]');
  await form.locator('input[name="name"]').fill('Budi Tester');
  await form.locator('input[name="email"]').fill('budi@example.com');
  await form.locator('textarea[name="message"]').fill('Halo');
  await form.locator('button[type="submit"]').click();

  await expect(page.getByRole('status')).toHaveCount(0);
  await expect(form.locator('[role="alert"] a[href^="https://wa.me/"]')).toBeVisible();
  await expect(form.locator('button[type="submit"]')).toBeEnabled();
});

test('blog search filters posts and shows nothing for unknown query', async ({ page }) => {
  await page.goto('/id/blog');
  const search = page.getByRole('textbox').first();
  await search.fill('zzzz-tidak-ada-artikel-ini');
  await expect(page.locator('article')).toHaveCount(0);

  await search.fill('sop');
  expect(await page.locator('article').count()).toBeGreaterThan(0);
});

test('blog post page renders in Indonesian and EN version is noindex', async ({ page }) => {
  await page.goto('/id/blog/pemetaan-proses-bisnis-untuk-sop');
  await expect(page.locator('h1')).toBeVisible();

  await page.goto('/en/blog/pemetaan-proses-bisnis-untuk-sop');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

test('mobile navigation toggles', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile-only');
  await page.goto('/id');
  const toggle = page.locator('button[aria-controls="mobile-navigation"]');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('home and article pages expose social share images', async ({ page, request }) => {
  for (const path of ['/id', '/en', '/id/blog', '/id/blog/pemetaan-proses-bisnis-untuk-sop']) {
    await page.goto(path);
    const og = await page.locator('meta[property="og:image"]').first().getAttribute('content');
    expect(og).toMatch(/\/images\/og-(id|en)\.jpg$/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    const res = await request.get(new URL(og!).pathname);
    expect(res.ok()).toBe(true);
  }
});

test('article offers a WhatsApp consultation shortcut', async ({ page }) => {
  await page.goto('/id/blog/pemetaan-proses-bisnis-untuk-sop');
  const cta = page.locator('aside[aria-labelledby="article-cta-title"]');
  await expect(cta.locator('a[href^="https://wa.me/"]')).toBeVisible();
  await expect(cta.locator('a[href$="#contact"]')).toBeVisible();
});

test('contact form links to the privacy policy', async ({ page }) => {
  await page.goto('/id');
  await page.locator('form[name="contact"] a[href="/id/privacy"]').click();
  await expect(page).toHaveURL(/\/id\/privacy$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Kebijakan Privasi' })).toBeVisible();
});
