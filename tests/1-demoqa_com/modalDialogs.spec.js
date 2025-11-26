// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/modal-dialogs');
});

test.describe('Modal Dialogs DemoQA', () => {
    test('Automatizar modales pequeños y grandes', async ({ page }) => {

        // ===============================
        // SMALL MODAL
        // ===============================
        await page.locator('#showSmallModal').click();

        const smallModal = page.locator('.modal-content');

        await expect(smallModal).toBeVisible();

        await expect(smallModal.locator('#example-modal-sizes-title-sm')).toHaveText('Small Modal');

        await expect(smallModal.locator('.modal-body')).toContainText('This is a small modal');

        // Cerrar
        await page.locator('#closeSmallModal').click();


        // ===============================
        // LARGE MODAL
        // ===============================
        await page.locator('#showLargeModal').click();

        const largeModal = page.locator('.modal-content');

        await expect(largeModal).toBeVisible();

        await expect(largeModal.locator('#example-modal-sizes-title-lg')).toHaveText('Large Modal');

        await expect(largeModal.locator('.modal-body')).toContainText('Lorem Ipsum');

        // Cerrar
        await page.locator('#closeLargeModal').click();


        // ===============================
        // VALIDAR QUE NO HAY MODAL ABIERTO
        // ===============================
        await expect(page.locator('.modal-content')).toHaveCount(0);
    });
});
