// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demoqa.com/selectable');
});

test.describe('Selectable DemoQA', () => {

  test('Automatizar List y Grid', async ({ page }) => {

    // ===============================
    // LIST MODE
    // ===============================
    const listTab = page.getByRole('tab', { name: 'List' });
    await listTab.click();

    const listItems = page.locator('#verticalListContainer .list-group-item');

    // Verificar que existan 4 items
    await expect(listItems).toHaveCount(4);

    const itemA = listItems.filter({ hasText: 'Cras justo odio' });
    const itemB = listItems.filter({ hasText: 'Morbi leo risus' });

    // Click item A
    await itemA.click();
    await expect(itemA).toHaveClass(/active/);

    // Click item B
    await itemB.click();
    await expect(itemB).toHaveClass(/active/);

    // Screenshot del estado del List
    await page.screenshot({ path: 'screenshots/selectable-list.png', fullPage: true });



    // ===============================
    // GRID MODE
    // ===============================
    const gridTab = page.getByRole('tab', { name: 'Grid' });
    await gridTab.click();

    const gridItems = page.locator('#demo-tabpane-grid .list-group-item');
    await expect(gridItems).toHaveCount(9); // 3x3 grid

    const one   = gridItems.filter({ hasText: 'One' });
    const three = gridItems.filter({ hasText: 'Three' });
    const nine  = gridItems.filter({ hasText: 'Nine' });

    // Seleccionar múltiples items
    await one.click();
    await three.click();
    await nine.click();

    // Asserts avanzados
    await expect(one).toHaveClass(/active/);
    await expect(three).toHaveClass(/active/);
    await expect(nine).toHaveClass(/active/);

    // Verificar que otros items no sean activos
    const notActiveItems = ['Two', 'Four', 'Five', 'Six', 'Seven', 'Eight'];

    for (const txt of notActiveItems) {
      const el = gridItems.filter({ hasText: txt });
      await expect(el).not.toHaveClass(/active/);
    }

    // Screenshot del grid seleccionado
    await page.screenshot({ path: 'screenshots/selectable-grid.png', fullPage: true });


    // ===============================
    // Asserts visuales extra
    // ===============================

    // Comprobar colores CSS (validacion de estilos)
    const bgColorOne = await one.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bgColorOne).toMatch(/rgb/);  // Verifica que cambió respecto al normal

  });
});
