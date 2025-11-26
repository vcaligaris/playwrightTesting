// @ts-check
import { test, expect } from '@playwright/test';
const path = require('path');

test.beforeEach(async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
});

test.describe('Testing Form', () => {
  test('Automatizar demoqa practice form', async ({ page }) => {

    // ===============================
    // Datos básicos
    // ===============================
    await page.locator('#firstName').fill('Juan');
    await page.locator('#lastName').fill('Pérez');
    await page.locator('#userEmail').fill('juan.perez@example.com');

    // Genero
    await page.locator('label[for="gender-radio-1"]').click();

    // Celular
    await page.locator('#userNumber').fill('5991122334');


    // ===============================
    // Fecha de nacimiento
    // ===============================
    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__year-select').selectOption('1990');
    await page.locator('.react-datepicker__month-select').selectOption('8'); // Septiembre
    await page.locator('.react-datepicker__day--010:not(.react-datepicker__day--outside-month)').click();


    // ===============================
    // Subjects
    // ===============================
    await page.locator('#subjectsInput').fill('Maths');
    await page.keyboard.press('Enter');


    // ===============================
    // Hobbies
    // ===============================
    //await page.locator('#hobbies-checkbox-1').check({ force: true }); // Sports
    //await page.locator('#hobbies-checkbox-2').check({ force: true }); // Reading




    // ===============================
    // Subir Imagen
    // ===============================
    //const filePath = path.resolve(__dirname, 'fixtures', 'foto.png');
    //await page.setInputFiles('#uploadPicture', filePath);


    // ===============================
    // Dirección
    // ===============================
    await page.locator('#currentAddress').fill('Av. Demo 123, Ciudad Ejemplo');


    // ===============================
    // Select React → State & City
    // ===============================
    // State
    //await page.locator('#state').click();
    //await page.locator('div[id^="react-select-3-option"]:has-text("NCR")').click();

    // City
    //await page.locator('#city').click();
    //await page.locator('div[id^="react-select-4-option"]:has-text("Delhi")').click();


    // ===============================
    // Submit
    // ===============================
    await page.locator('#submit').scrollIntoViewIfNeeded();
    await page.locator('#submit').click({ force: true });


    // ===============================
    // Modal / Aserciones
    // ===============================
    const modal = page.locator('.modal-content');

    // Aumentar timeout porque DemoQA es lento a veces
    await expect(modal).toBeVisible({ timeout: 15000 });

    await expect(modal).toContainText('Juan Pérez');
    await expect(modal).toContainText('juan.perez@example.com');
    await expect(modal).toContainText('599112233');
    await expect(modal).toContainText('10 September,1990');
    //await expect(modal).toContainText('Sports, Reading');
    //await expect(modal).toContainText('foto.png');
    //await expect(modal).toContainText('Av. Demo 123, Ciudad Ejemplo');
    //await expect(modal).toContainText('NCR Delhi');

    // Cerrar modal
    await page.locator('#closeLargeModal').click({ force: true });
  });
});
