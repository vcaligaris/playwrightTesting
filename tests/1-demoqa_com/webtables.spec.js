// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/webtables');
});

test.describe('Testing WebTables', () => {

    test('Automatizar CRUD de WebTables', async ({ page }) => {

        // ===============================
        // ADD NEW RECORD
        // ===============================

        await page.locator('#addNewRecordButton').click();

        await page.locator('#firstName').fill('Juan');
        await page.locator('#lastName').fill('Pérez');
        await page.locator('#userEmail').fill('juan.perez@example.com');
        await page.locator('#age').fill('30');
        await page.locator('#salary').fill('5000');
        await page.locator('#department').fill('QA');

        await page.locator('#submit').click();

        // ASSERT: verificar que el registro aparece
        const row = page.locator('.rt-tbody .rt-tr-group').filter({
            hasText: 'Juan'
        });

        await expect(row).toHaveCount(1);
        await expect(row).toContainText('Juan');
        await expect(row).toContainText('Pérez');
        await expect(row).toContainText('30');

        await page.screenshot({ path: 'screenshots/webtables-added.png' });


        // ===============================
        // SEARCH RECORD
        // ===============================

        await page.locator('#searchBox').fill('Juan');

        const filteredRow = page.locator('.rt-tbody .rt-tr-group').first();
        await expect(filteredRow).toContainText('Juan');

        await page.screenshot({ path: 'screenshots/webtables-search.png' });


        // ===============================
        // EDIT RECORD
        // ===============================

        await filteredRow.locator('[title="Edit"]').click();

        await page.locator('#department').fill('Automation');
        await page.locator('#submit').click();

        // ASSERT: buscar nuevamente y verificar cambio
        await page.locator('#searchBox').fill('Juan');

        const updatedRow = page.locator('.rt-tbody .rt-tr-group').first();
        await expect(updatedRow).toContainText('Automation');

        await page.screenshot({ path: 'screenshots/webtables-edited.png' });


        // ===============================
        // DELETE RECORD
        // ===============================

        await updatedRow.locator('[title="Delete"]').click();

        // Después de eliminar, el resultado debe mostrar “No rows found”
        const noDataRow = page.locator('.rt-noData');
        await expect(noDataRow).toHaveText('No rows found');

        await page.screenshot({ path: 'screenshots/webtables-deleted.png' });


        // ===============================
        // ASSERTS AVANZADOS
        // ===============================

        // Verificar que NO existe ninguna fila con "Juan"
        const rows = page.locator('.rt-tr-group');
        const rowsText = await rows.allTextContents();
        expect(rowsText.some(t => t.includes('Juan'))).toBeFalsy();

        // Verificar que el buscador queda con el valor utilizado
        await expect(page.locator('#searchBox')).toHaveValue('Juan');

    });

});
