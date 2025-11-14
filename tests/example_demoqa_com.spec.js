// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
});


test.describe('Testing Form', () => {

  test('submit correcto', async ({ page }) => {
    await page.getByRole('textbox', { name: 'First Name' }).fill('Victor');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Caligaris');
    await page.getByRole('textbox', { name: 'name@example.com' }).fill('vcaligaris@gmail.com');
    page.locator('label:has-text("Male")').selectOption;
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('1234567890');
    page.locator('label:has-text("Sports")').selectOption;
    page.locator('label:has-text("Reading")').selectOption;
    
    await page.getByRole('button', { name: 'Submit' }).click();
    
    const p = await page.getByText('Thanks for submitting the form', { exact: true });

    expect(p).toBeDefined();
  });

  /*test('cerrar modal', async ({ page }) => {
    //cerrar modal
    await page.getByRole('button', { name: 'Close' }).click();

    //verificar campos vacios
    const inputFirstName = page.getByRole('textbox', { name: 'First Name' });
    const inputLastName = page.getByRole('textbox', { name: 'Last Name' });
    const inputEmail =  page.getByRole('textbox', { name: 'name@example.com' });
    const optionGernder1 = page.locator('label:has-text("Male")');
    const optionGernder2 = page.locator('label:has-text("Female")');
    const optionGernder3 = page.locator('label:has-text("Other")');
    const inputMobile = page.getByRole('textbox', { name: 'Mobile Number' });
    const optionHobbies1 = page.locator('label:has-text("Sports")');
    const optionHobbies2 = page.locator('label:has-text("Reading")');
    const optionHobbies3 = page.locator('label:has-text("Music")');

    await expect(inputFirstName).toBeEmpty();
    await expect(inputLastName).toBeEmpty();
    await expect(inputEmail).toBeEmpty();
    await expect(optionGernder1).not.toBeChecked();
    await expect(optionGernder2).not.toBeChecked();
    await expect(optionGernder3).not.toBeChecked();;
    await expect(inputMobile).toBeEmpty();
    await expect(optionHobbies1).not.toBeChecked();
    await expect(optionHobbies2).not.toBeChecked();
    await expect(optionHobbies3).not.toBeChecked();
  })*/

});
