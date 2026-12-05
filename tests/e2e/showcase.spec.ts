import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('showcase exposes every built-in theme and has no automated accessibility violations', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'One application. Endless celebrations.' })).toBeVisible();
  const themePicker = page.getByLabel('Holiday theme');
  await expect(themePicker.locator('option')).toHaveCount(11);
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(results.violations).toEqual([]);
});

test('showcase remains usable when the operating system requests reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('[data-festive-scope]')).toBeVisible();
  await page.getByLabel('Holiday theme').selectOption('winter-wonderland');
  await expect(page.locator('[data-festive-theme="winter-wonderland"]')).toBeVisible();
});
