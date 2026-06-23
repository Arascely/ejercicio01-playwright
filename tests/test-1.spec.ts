import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Record
await page.locator('body').click();
await page.goto('https://www.mercadolibre.com.pe/');
await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).click();
await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).press('CapsLock');
await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).fill('Iphone');
await page.getByRole('button', { name: 'Buscar' }).click();
await page.getByRole('link', { name: 'Apple iPhone 17e (256 Gb) -' }).click();
await page.getByTestId('image-946058-MLA107966735825_032026').click();
await page.pause();
});
