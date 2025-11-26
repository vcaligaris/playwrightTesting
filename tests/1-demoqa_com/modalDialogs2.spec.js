// @ts-check
import { test, expect } from '@playwright/test';

test.describe('DemoQA - Modal Dialogs', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://demoqa.com/modal-dialogs');
    });

    test('Automatización completa con screenshots y asserts avanzados', async ({ page }) => {

        // ================================================================
        // SMALL MODAL
        // ================================================================

        await page.screenshot({ path: 'screenshots/01_before_open_small.png' });

        await page.locator('#showSmallModal').click();

        await page.screenshot({ path: 'screenshots/02_after_open_small.png' });

        const smallModal = page.locator('.modal-content');

        await expect(smallModal).toBeVisible();

        // Assert avanzado → Título exacto
        await expect(page.locator('#example-modal-sizes-title-sm')).toHaveText('Small Modal');

        // Assert avanzado → Contenido completo
        await expect(page.locator('.modal-body')).toHaveText(
            'This is a small modal. It has very less content'
        );

        // Assert avanzado → Solo debe haber 1 modal
        await expect(page.locator('.modal-content')).toHaveCount(1);

        // Assert avanzado → Backdrop visible
        await expect(page.locator('.modal-backdrop')).toBeVisible();

        // Assert avanzado → El body debe tener scroll bloqueado
        const overflow = await page.evaluate(() => document.body.style.overflow);
        expect(overflow === 'hidden').toBeTruthy();

        await page.locator('#closeSmallModal').click();
        await page.screenshot({ path: 'screenshots/03_after_close_small.png' });

        await expect(smallModal).toHaveCount(0);


        // ================================================================
        // LARGE MODAL
        // ================================================================
        await page.screenshot({ path: 'screenshots/04_before_open_large.png' });

        await page.locator('#showLargeModal').click();

        await page.screenshot({ path: 'screenshots/05_after_open_large.png' });

        const largeModal = page.locator('.modal-content');

        await expect(largeModal).toBeVisible();

        await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Large Modal');

        // Assert avanzado → Largo contenido dentro del modal
        await expect(page.locator('.modal-body')).toContainText('Lorem Ipsum');

        // Assert avanzado → Verificar que hay mucho texto
        const textLength = await page.locator('.modal-body').innerText();
        expect(textLength.length).toBeGreaterThan(200);

        // Assert avanzado → Verificar tamaño del modal en px
        const modalBox = await largeModal.boundingBox();
        expect(modalBox).not.toBeNull(); // Asegurar que no es null
        // @ts-ignore
        expect(modalBox.width).toBeGreaterThan(400);
        // @ts-ignore
        expect(modalBox.height).toBeGreaterThan(200);

        await page.locator('#closeLargeModal').click();
        await page.screenshot({ path: 'screenshots/06_after_close_large.png' });

        // Assert avanzado → No existe ningún modal
        await expect(page.locator('.modal-content')).toHaveCount(0);
    });
});
