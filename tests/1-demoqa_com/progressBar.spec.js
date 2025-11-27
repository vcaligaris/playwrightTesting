// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demoqa.com/progress-bar');
});

test.describe('DemoQA - Progress Bar', () => {
  test('Automatizar la progress bar', async ({ page }) => {

    const progressBar = page.locator('#progressBar');
    const startStopBtn = page.locator('#startStopButton');

    // Screenshot inicial
    await page.screenshot({ path: 'screenshots/progress-bar-initial.png' });

    // Verificar valor inicial
    await expect(progressBar).toHaveText('0%');

    // Hacer click en Start
    await startStopBtn.click();

    // Esperar hasta que la barra llegue a 100%
    await page.waitForFunction(() => {
      const el = document.querySelector('#progressBar');
      return el && el.textContent.trim() === '100%';
    }, null, { timeout: 15000 });

    // Screenshot final
    await page.screenshot({ path: 'screenshots/progress-bar-100.png' });

    // Assert final
    await expect(progressBar).toHaveText('100%');

    // Verificar que el botón ahora dice "Reset"
    const resetBtn = page.locator('#resetButton');
    await expect(resetBtn).toHaveText('Reset');

    // Click en Reset y verificar que vuelve a 0%
    await resetBtn.click();
    await expect(progressBar).toHaveText('0%');

    await page.screenshot({ path: 'screenshots/progress-bar-reset.png' });
  });
});
