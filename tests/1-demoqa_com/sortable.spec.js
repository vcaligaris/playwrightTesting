// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/sortable');
});

test.describe('Testing Sortable', () => {

    test('Automatizar sortable list y grid', async ({ page }) => {

        // ===============================
        // LIST MODE
        // ===============================

        await page.getByRole('tab', { name: 'List' }).click();
        const listItems = page.locator('#demo-tabpane-list .list-group-item');

        // Orden inicial
        const initialListOrder = await listItems.allTextContents();

        // Drag & Drop: mover item 6 al inicio
        await listItems.nth(5).dragTo(listItems.nth(0));

        await page.waitForTimeout(500);

        const newListOrder = await listItems.allTextContents();

        // Asserts avanzados
        await expect(newListOrder).not.toEqual(initialListOrder);
        await expect(newListOrder[0]).not.toBe(initialListOrder[0]);

        // Screenshot evidencia
        await page.screenshot({ path: 'screenshots/sortable-list.png' });


        // ===============================
        // GRID MODE
        // ===============================

        await page.getByRole('tab', { name: 'Grid' }).click();
        const gridItems = page.locator('#demo-tabpane-grid .list-group-item');

        // Orden inicial del grid
        const initialGridOrder = await gridItems.allTextContents();

        // Drag & Drop: mover "Nine" a la primera posición
        const itemNine = gridItems.filter({ hasText: 'Nine' });
        const firstGridItem = gridItems.nth(0);

        await itemNine.dragTo(firstGridItem);

        await page.waitForTimeout(500);

        const newGridOrder = await gridItems.allTextContents();

        // Asserts avanzados
        await expect(newGridOrder).not.toEqual(initialGridOrder);
        await expect(newGridOrder[0]).toBe('Nine');

        // Screenshot evidencia
        await page.screenshot({ path: 'screenshots/sortable-grid.png' });

    });

});
