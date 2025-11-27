// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/tabs');
});

test.describe('Testing Tabs', () => {

    test('Automatizar Tabs: What, Origin y Use', async ({ page }) => {

        // ===============================
        // Selectores principales
        // ===============================
        const tabWhat = page.getByRole('tab', { name: 'What' });
        const tabOrigin = page.getByRole('tab', { name: 'Origin' });
        const tabUse = page.getByRole('tab', { name: 'Use' });

        const whatContent = page.locator('#demo-tabpane-what');
        const originContent = page.locator('#demo-tabpane-origin');
        const useContent = page.locator('#demo-tabpane-use');


        // ===============================
        // Verificar TAB: What
        // ===============================
        await tabWhat.click();

        await expect(whatContent).toBeVisible();
        await expect(whatContent).toContainText('Lorem Ipsum is simply');

        // Las otras pestañas NO deben ser visibles
        await expect(originContent).not.toBeVisible();
        await expect(useContent).not.toBeVisible();

        await page.screenshot({ path: 'screenshots/tabs-what.png' });


        // ===============================
        // Verificar TAB: Origin
        // ===============================
        await tabOrigin.click();

        await expect(originContent).toBeVisible();
        await expect(originContent).toContainText('It has roots in a piece');

        await expect(whatContent).not.toBeVisible();
        await expect(useContent).not.toBeVisible();

        await page.screenshot({ path: 'screenshots/tabs-origin.png' });


        // ===============================
        // Verificar TAB: Use
        // ===============================
        await tabUse.click();

        await expect(useContent).toBeVisible();
        await expect(useContent).toContainText('Various versions have evolved');

        await expect(whatContent).not.toBeVisible();
        await expect(originContent).not.toBeVisible();

        await page.screenshot({ path: 'screenshots/tabs-use.png' });


        // ===============================
        // Asserts avanzados
        // ===============================

        // Validar estados de las tabs (clase 'active')
        await expect(tabUse).toHaveClass(/active/);
        await expect(tabWhat).not.toHaveClass(/active/);
        await expect(tabOrigin).not.toHaveClass(/active/);

        // Validar que el contenido solo esté visible para la pestaña activa
        const visibleItems = await page.locator('.tab-content .fade.show.active').allTextContents();
        expect(visibleItems.length).toBe(1); // Solo un tab visible a la vez

    });

});
