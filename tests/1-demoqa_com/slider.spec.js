// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/slider');
});

test.describe('Slider DemoQA', () => {

    test('Mover slider usando teclado (ArrowLeft / ArrowRight)', async ({ page }) => {

        const slider = page.locator('#sliderContainer input[type="range"]');
        const valueBox = page.locator('#sliderValue');

        // ===============================
        // Assert: slider visible
        // ===============================
        await expect(slider).toBeVisible();

        // ===============================
        // Valor inicial
        // ===============================
        const initialValue = await valueBox.inputValue();
        console.log('Valor inicial:', initialValue);

        // ===============================
        // Mover slider a la derecha
        // (10 veces con ArrowRight)
        // ===============================
        await slider.focus();

        for (let i = 0; i < 10; i++) {
            await slider.press('ArrowRight');
        }

        // Esperar pequeño delay para actualización
        await page.waitForTimeout(200);

        const valueAfterRight = await valueBox.inputValue();
        console.log('Valor tras mover a la derecha:', valueAfterRight);

        // Assert: Valor debe ser mayor que el inicial
        await expect(Number(valueAfterRight)).toBeGreaterThan(Number(initialValue));

        // ===============================
        // Mover slider a la izquierda
        // (5 veces con ArrowLeft)
        // ===============================
        for (let i = 0; i < 5; i++) {
            await slider.press('ArrowLeft');
        }

        await page.waitForTimeout(200);

        const valueAfterLeft = await valueBox.inputValue();
        console.log('Valor tras mover a la izquierda:', valueAfterLeft);

        // Assert: Valor debe ser menor al valor tras mover a la derecha
        await expect(Number(valueAfterLeft)).toBeLessThan(Number(valueAfterRight));

        // ===============================
        // Screenshot final
        // ===============================
        await page.screenshot({ path: 'screenshots/slider-final.png', fullPage: false });

        // Assert final
        await expect(slider).toBeVisible();
    });
});
