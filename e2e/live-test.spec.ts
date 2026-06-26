import { test, expect } from '@playwright/test';

test.describe('🔥 LIVE INTERAKTIONS-TEST', () => {
  test('App öffnet und zeigt Dashboard', async ({ page }) => {
    console.log('📱 Öffne App...');
    await page.goto('http://localhost:5173');
    await page.waitForTimeout(1000);

    // Screenshot von Dashboard
    await page.screenshot({ path: 'test-results/01-dashboard.png' });
    console.log('✅ Dashboard geladen');

    // Prüfe ob Titel sichtbar
    const title = await page.locator('h1:has-text("Dashboard")').isVisible();
    console.log(`✅ Dashboard Titel sichtbar: ${title}`);
    expect(title).toBe(true);
  });

  test('Navigation durch alle 8 Seiten', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForTimeout(500);

    const pages = [
      { name: 'Dashboard', icon: '📊' },
      { name: 'Search', icon: '🔍' },
      { name: 'Templates', icon: '📋' },
      { name: 'A/B Report', icon: '📈' },
      { name: 'Blacklist', icon: '🛡️' },
      { name: 'Outreach', icon: '📧' },
      { name: 'Audit', icon: '⚙️' },
      { name: 'Settings', icon: '⚙️' }
    ];

    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      console.log(`\n🔄 Navigiere zu ${p.name}...`);

      // Klicke auf Sidebar Button
      await page.getByRole('navigation').getByRole('button', { name: new RegExp(p.name) }).first().click();
      await page.waitForTimeout(500);

      // Prüfe ob Seite geladen
      const heading = await page.locator(`h1:has-text("${p.name}")`).first().isVisible();
      console.log(`✅ ${p.name} geladen: ${heading}`);

      // Screenshot
      await page.screenshot({ path: `test-results/02-page-${i+1}-${p.name.toLowerCase().replace(/\s/g, '-')}.png` });

      expect(heading).toBe(true);
    }
  });

  test('Search Seite - Interaktion', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.getByRole('navigation').getByRole('button', { name: /Search/ }).first().click();
    await page.waitForTimeout(500);

    console.log('\n🔍 Teste Search Interaktion...');

    // Finde Search Input
    const searchInput = await page.locator('input[placeholder*="Search"]').first();
    const inputVisible = await searchInput.isVisible();
    console.log(`✅ Search Input sichtbar: ${inputVisible}`);
    expect(inputVisible).toBe(true);

    // Tippe etwas ein
    await searchInput.fill('testuser');
    await page.waitForTimeout(300);
    const value = await searchInput.inputValue();
    console.log(`✅ Text eingegeben: "${value}"`);
    expect(value).toBe('testuser');

    // Screenshot
    await page.screenshot({ path: 'test-results/03-search-interaction.png' });
  });

  test('Blacklist Seite - Modal öffnen', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.getByRole('navigation').getByRole('button', { name: /Blacklist/ }).first().click();
    await page.waitForTimeout(500);

    console.log('\n🛡️ Teste Blacklist Modal...');

    // Finde "Add User" Button
    const addButton = await page.getByRole('button', { name: /Add User/i }).first();
    const addVisible = await addButton.isVisible();
    console.log(`✅ Add Button sichtbar: ${addVisible}`);

    if (addVisible) {
      await addButton.click();
      await page.waitForTimeout(500);

      // Prüfe ob Modal geöffnet
      const modal = await page.locator('[role="dialog"]').first().isVisible();
      console.log(`✅ Modal geöffnet: ${modal}`);

      await page.screenshot({ path: 'test-results/04-blacklist-modal.png' });
    }
  });

  test('Settings Seite - Tabs wechseln', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.getByRole('navigation').getByRole('button', { name: /Settings/ }).first().click();
    await page.waitForTimeout(500);

    console.log('\n⚙️ Teste Settings Tabs...');

    const tabs = ['General', 'Appearance', 'Cloud Sync', 'API Keys', 'Advanced'];

    for (const tab of tabs) {
      const tabButton = await page.getByRole('button', { name: new RegExp(tab) }).first();
      const tabVisible = await tabButton.isVisible();
      console.log(`✅ Tab "${tab}" sichtbar: ${tabVisible}`);

      if (tabVisible) {
        await tabButton.click();
        await page.waitForTimeout(300);
      }
    }

    await page.screenshot({ path: 'test-results/05-settings-tabs.png' });
  });

  test('Console Errors sammeln', async ({ page }) => {
    const errors: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('http://localhost:5173');
    await page.waitForTimeout(1000);

    // Durch alle Seiten navigieren
    const pages = ['Dashboard', 'Search', 'Templates', 'A/B Report', 'Blacklist', 'Outreach', 'Audit', 'Settings'];
    for (const p of pages) {
      await page.getByRole('navigation').getByRole('button', { name: new RegExp(p) }).first().click();
      await page.waitForTimeout(300);
    }

    console.log('\n🔍 Console Errors:');
    if (errors.length === 0) {
      console.log('✅ Keine Console Errors!');
    } else {
      console.log(`❌ ${errors.length} Errors gefunden:`);
      errors.forEach(e => console.log(`   - ${e}`));
    }

    // Filtere erwartete Errors (API nicht erreichbar)
    const criticalErrors = errors.filter(e =>
      !e.includes('Failed to load resource') &&
      !e.includes('net::ERR') &&
      !e.includes('API request failed')
    );

    console.log(`\n✅ Kritische Errors: ${criticalErrors.length}`);
    expect(criticalErrors.length).toBe(0);
  });

  test('Responsive Design - Mobile View', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
    await page.goto('http://localhost:5173');
    await page.waitForTimeout(500);

    console.log('\n📱 Teste Mobile View (375x667)...');

    const sidebar = await page.getByRole('navigation').isVisible();
    console.log(`✅ Sidebar auf Mobile sichtbar: ${sidebar}`);

    await page.screenshot({ path: 'test-results/06-mobile-view.png' });
  });

  test('Theme Verification - Dark + Gold', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForTimeout(500);

    console.log('\n🎨 Verifiziere Theme...');

    // Background Color
    const bgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });
    console.log(`✅ Background Color: ${bgColor}`);
    expect(bgColor).not.toBe('rgb(255, 255, 255)'); // Nicht weiß

    // Gold Color vorhanden
    const hasGold = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      for (const el of elements) {
        const style = window.getComputedStyle(el);
        if (style.color.includes('212') || style.backgroundColor.includes('212')) {
          return true;
        }
      }
      return false;
    });
    console.log(`✅ Gold Color (#D4AF37) vorhanden: ${hasGold}`);
    expect(hasGold).toBe(true);
  });
});
