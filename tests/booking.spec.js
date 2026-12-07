import { test, expect } from '@playwright/test';

test('completeaza si trimite formularul de programare', async ({page}) =>
{
    await page.goto('file:///C:/Users/pop6clj/Desktop/NODE/Playwright_automation/Studio_verde.html');
    await page.getByTestId('input-name').fill('Ana Popescu');
    await page.getByTestId('input-email').fill('Alexandra@yahoo.com');
    await page.getByTestId('input-phone').fill('0753624802');
    await page.getByTestId('select-course').selectOption('yoga');
    await page.getByTestId('radio-morning').check();
    await page.getByTestId('radio-morning').check();
    await page.getByTestId('checkbox-terms').check();
    await page.getByTestId('submit-button').click();
    await expect(page.getByTestId('success-message')).toBeVisible();
});

test('Verificare erori', async ({page}) =>
{
    await page.goto('file:///C:/Users/pop6clj/Desktop/NODE/Playwright_automation/Studio_verde.html');
    await page.getByTestId('submit-button').click();
    await expect(page.locator('#error-name')).toBeVisible();
    await expect(page.locator('#error-name')).toHaveText('Introdu numele tău.');
    // await expect(page.getByTestId('success-message')).toBeVisible();
});