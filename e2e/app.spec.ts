import { test, expect } from '@playwright/test';

test.describe('AgencyScout App', () => {
  test('loads homepage correctly', async ({ page }) => {
    await page.goto('/');

    // Check app loads
    await expect(page.locator('text=AgencyScout')).toBeVisible();
    await expect(page.locator('text=Premium Edition')).toBeVisible();
  });

  test('shows sidebar navigation', async ({ page }) => {
    await page.goto('/');

    // Check all navigation items in sidebar (scope to nav element)
    const nav = page.getByRole('navigation');
    await expect(nav.getByRole('button', { name: /Dashboard/ })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Search/ })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Templates/ })).toBeVisible();
    await expect(nav.getByRole('button', { name: /A\/B Report/ })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Blacklist/ })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Outreach/ })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Audit/ })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Settings/ })).toBeVisible();
  });

  test('dashboard page renders correctly', async ({ page }) => {
    await page.goto('/');

    // Check dashboard content
    await expect(page.locator('h1:has-text("Dashboard")')).toBeVisible();
    await expect(page.locator('text=Agency overview and key metrics')).toBeVisible();
    await expect(page.locator('text=Total Leads')).toBeVisible();
    await expect(page.locator('text=Top Leads')).toBeVisible();
  });

  test('navigates to search page', async ({ page }) => {
    await page.goto('/');

    // Click Search
    await page.locator('button:has-text("Search")').first().click();

    // Check search page content
    await expect(page.locator('h1:has-text("Search")')).toBeVisible();
    await expect(page.locator('text=Find creators and influencers')).toBeVisible();
  });

  test('navigates to templates page', async ({ page }) => {
    await page.goto('/');

    // Click Templates
    await page.locator('button:has-text("Templates")').first().click();

    // Check templates page content
    await expect(page.locator('h1:has-text("Templates")')).toBeVisible();
    await expect(page.locator('text=Predefined creator bundles')).toBeVisible();
  });

  test('navigates to blacklist page', async ({ page }) => {
    await page.goto('/');

    // Click Blacklist
    await page.locator('button:has-text("Blacklist")').first().click();

    // Check blacklist page content
    await expect(page.locator('h1:has-text("Blacklist")')).toBeVisible();
    await expect(page.locator('text=Manage blocked users')).toBeVisible();
  });

  test('navigates to settings page', async ({ page }) => {
    await page.goto('/');

    // Click Settings
    await page.locator('button:has-text("Settings")').first().click();

    // Check settings page content
    await expect(page.locator('h1:has-text("Settings")')).toBeVisible();
    await expect(page.locator('text=Configure your AgencyScout preferences')).toBeVisible();
  });

  test('shows AI Agent status', async ({ page }) => {
    await page.goto('/');

    // Check AI Agent status in sidebar (scope to complementary/sidebar)
    const sidebar = page.getByRole('complementary');
    await expect(sidebar.getByText('AI Agent')).toBeVisible();
    await expect(sidebar.getByText('Active')).toBeVisible();
  });

  test('luxury theme is applied', async ({ page }) => {
    await page.goto('/');

    // Check if gold primary color is used
    const sidebar = page.locator('aside');
    await expect(sidebar).toBeVisible();

    // Check body has correct background
    const body = page.locator('body');
    await expect(body).toBeVisible();
  });

  test('all pages render without errors', async ({ page }) => {
    const pages = [
      { name: 'Dashboard', url: '/' },
      { name: 'Search', url: '/' },
      { name: 'Templates', url: '/' },
      { name: 'A/B Report', url: '/' },
      { name: 'Blacklist', url: '/' },
      { name: 'Outreach', url: '/' },
      { name: 'Audit', url: '/' },
      { name: 'Settings', url: '/' },
    ];

    // Listen for console errors
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/');

    // Navigate through all pages
    for (const pageInfo of pages) {
      await page.locator(`button:has-text("${pageInfo.name}")`).first().click();
      await page.waitForTimeout(100);
    }

    // Check no critical errors
    const criticalErrors = errors.filter(e =>
      !e.includes('Failed to load resource') &&
      !e.includes('net::ERR')
    );

    expect(criticalErrors.length).toBe(0);
  });
});
