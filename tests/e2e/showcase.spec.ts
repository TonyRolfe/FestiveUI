import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const colorScheme of ['light', 'dark'] as const) {
  test(`showcase passes Axe for every built-in theme in ${colorScheme} mode`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    // Audit each theme's settled palette, excluding intermediate transition colors.
    await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; }' });
    await expect(page.getByRole('heading', { level: 1, name: 'One application. Endless celebrations.' })).toBeVisible();
    const themePicker = page.getByLabel('Holiday theme');
    const options = themePicker.locator('option');
    await expect(options).toHaveCount(11);
    const themes = await options.evaluateAll((items) => items.map((item) => (item as HTMLOptionElement).value));
    expect(new Set(themes).size).toBe(11);

    for (const theme of themes) {
      await test.step(`Render and scan ${theme}`, async () => {
        await themePicker.selectOption(theme);
        await expect(page.locator('[data-festive-scope]').first()).toHaveAttribute('data-festive-theme', theme);
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        const violations = results.violations.map(({ id, nodes }) => ({
          id,
          nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
        }));
        expect.soft(violations, `Accessibility violations in ${theme}`).toEqual([]);
      });
    }
  });
}

test('showcase remains usable when the operating system requests reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('[data-festive-scope]')).toBeVisible();
  await page.getByLabel('Holiday theme').selectOption('winter-wonderland');
  await expect(page.locator('[data-festive-theme="winter-wonderland"]')).toBeVisible();
  const snow = page.locator('.fui-effect-stage .fui-fx-snow').first();
  const animation = () => snow.evaluate((element) => getComputedStyle(element, '::before').animationName);
  await expect.poll(animation).toBe('fui-fx-snow-fall');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(animation).toBe('none');
});
