// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/auto-complete');
});

test.describe('Testing Auto Complete', () => {
    test('Automatizar auto-complete de colores', async ({ page }) => {

        // ==================================================
        // Múltiples colores
        // ==================================================
        const multipleInput = page.locator('#autoCompleteMultipleInput');

        // --- Seleccionar RED ---
        await multipleInput.click();
        await multipleInput.fill('Red');
        await page.locator('div[id*="react-select"][id$="-option-0"]').click();

        // --- Seleccionar GREEN ---
        await multipleInput.click();
        await multipleInput.fill('Green');
        await page.locator('div[id*="react-select"][id$="-option-0"]').click();

        // --- Seleccionar BLUE ---
        await multipleInput.click();
        await multipleInput.fill('Blue');
        await page.locator('div[id*="react-select"][id$="-option-0"]').click();

        // Validar que los tags fueron agregados
        const multipleContainer = page.locator('.auto-complete__multi-value__label');

        await expect(multipleContainer).toHaveCount(3);
        await expect(multipleContainer).toContainText(['Red', 'Green', 'Blue']);


        // ==================================================
        // Single Color
        // ==================================================
        const singleInput = page.locator('#autoCompleteSingleInput');

        await singleInput.click();
        await singleInput.fill('Black');
        await page.locator('div[id*="react-select"][id$="-option-0"]').click();

        // Validar valor seleccionado
        const singleContainer = page.locator('.auto-complete__single-value');
        await expect(singleContainer).toHaveText('Black');
        await expect(singleContainer).toBeVisible();
    });
});
