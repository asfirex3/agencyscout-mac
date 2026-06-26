import { test, expect } from '@playwright/test';

test.describe('Visual Verification', () => {
  test('dashboard has dark luxury theme', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(500); // Wait for animations

    // Verify dark background (not white/light)
    const bgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });
    expect(bgColor).not.toBe('rgb(255, 255, 255)');
    expect(bgColor).not.toBe('rgba(0, 0, 0, 0)'); // not transparent
  });

  test('all pages render without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    const pages = ['Dashboard', 'Search', 'Templates', 'A/B Report', 'Blacklist', 'Outreach', 'Audit', 'Settings'];

    await page.goto('/');

    for (const name of pages) {
      await page.getByRole('navigation').getByRole('button', { name: new RegExp(name) }).first().click();
      await page.waitForTimeout(200);
    }

    // Filter out network errors (expected without backend)
    const criticalErrors = errors.filter(e =>
      !e.includes('Failed to load resource') &&
      !e.includes('net::ERR') &&
      !e.includes('API request failed')
    );

    expect(criticalErrors.length).toBe(0);
  });

  test('gold color theme is applied', async ({ page }) => {
    await page.goto('/');

    // Check that gold color (#D4AF37) is used somewhere in the page
    const hasGoldColor = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      for (const el of elements) {
        const style = window.getComputedStyle(el);
        const bg = style.backgroundColor;
        const color = style.color;
        const border = style.borderColor;
        // Check for gold-ish colors (RGB: 212, 175, 55)
        if (bg.includes('212') || color.includes('212') || border.includes('212')) {
          return true;
        }
      }
      return false;
    });

    expect(hasGoldColor).toBe(true);
  });

  test('sidebar is visible and has correct structure', async ({ page }) => {
    await page.goto('/');

    const sidebar = page.getByRole('navigation');
    await expect(sidebar).toBeVisible();

    // Sidebar should have buttons
    const buttons = sidebar.getByRole('button');
    const count = await buttons.count();
    expect(count).toBeGreaterThanOrEqual(8);
  });

  test('page transitions work smoothly', async ({ page }) => {
    await page.goto('/');

    // Navigate to each page and verify content changes
    const nav = page.getByRole('navigation');

    await nav.getByRole('button', { name: /Search/ }).click();
    await expect(page.getByRole('heading', { name: /Search/ })).toBeVisible();

    await nav.getByRole('button', { name: /Templates/ }).click();
    await expect(page.getByRole('heading', { name: /Templates/ })).toBeVisible();

    await nav.getByRole('button', { name: /Settings/ }).click();
    await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
  });
});
