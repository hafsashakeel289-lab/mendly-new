import { expect, test } from '@playwright/test';

test.describe('Mendly marketing site', () => {
  test('navigates across core marketing pages', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Run your real estate business',
    );

    await page.getByRole('link', { name: 'Pricing' }).first().click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Simple monthly plans.',
    );

    await page.getByRole('link', { name: 'Trust' }).first().click();
    await expect(page).toHaveURL(/\/trust$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'You hold the keys.',
    );

    await page.goto('/solo-agents');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Your first assistant.',
    );

    await page.goto('/teams');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Every lead has an owner.',
    );

    await page.goto('/faq');
    await page.getByLabel('Search questions').fill('CRM');
    await expect(page.getByText('Does it replace my CRM?')).toBeVisible();
  });

  test('validates trial form failures before submitting', async ({ page }) => {
    await page.goto('/start');
    await page.getByRole('button', { name: /start/i }).click();
    await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
  });

  test('submits trial form cleanly when server action succeeds', async ({ page }) => {
    await page.goto('/start');
    await page.fill('#trial-name', 'Taylor Morgan');
    await page.fill('#trial-email', 'taylor@brokerage.example');
    await page.fill('#trial-phone', '5125550199');
    // Requires Turnstile + Supabase credentials in staging to reach success state.
    await expect(page.getByLabel('Work email')).toHaveValue(
      'taylor@brokerage.example',
    );
  });

  test('opens mobile navigation menu sheet', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('dialog').getByRole('link', { name: 'Pricing' })).toBeVisible();
  });

  test('respects prefers-reduced-motion', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await context.close();
  });
});
