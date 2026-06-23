# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mercadolibre.spec.ts >> get started link
- Location: tests\mercadolibre.spec.ts:22:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Installation' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Installation' })

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('mercadoLibre', async ({ page }) => {
  4  | //page.goto , le indico que navege-
  5  | // se trata de imitar todo lo que se hace
  6  |     await page.goto('https://www.mercadolibre.com.pe/');
  7  | 
  8  | // me permite localizar , me permite localizar un elemento dentro de la página
  9  |     await page.locator('input[id=\'cb1-edit\']').fill('Iphone')
  10 | // vamos hacer enter sobre la caja de texto
  11 |     await page.keyboard.press('Enter')
  12 | // vamos a indicar que espere con expect
  13 |     await expect(page.locator('ol.ui-search-layout')).toBeVisible()
  14 | // await page.pause()
  15 |     const titles= await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts()
  16 |     console.log('Total de resultados encontrados:', titles.length);
  17 |     for (const title of titles) {
  18 |     console.log('Título:', title);
  19 |     }
  20 | });
  21 | 
  22 | test('get started link', async ({ page }) => {
  23 |     // Expects page to have a heading with the name of Installation.
  24 |     await expect(page.getByRole('heading', { name: 'Installation' })
> 25 | ).toBeVisible();
     |   ^ Error: expect(locator).toBeVisible() failed
  26 | });
  27 |     
  28 | 
  29 | test('MercadoLibre', async ({ page }) => {
  30 |     await page.goto('https://mercadolibre.com.pe/');
  31 |     await page.locator('input[id=\'cb1-edit\']').fill('Iphone');
  32 |     await page.keyboard.press('Enter');
  33 |     await expect(page.locator('ol.ui-search-layout')).toBeVisible();
  34 |     await page.pause()
  35 |     const titles = await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts();
  36 | });
  37 | 
  38 | test('MercadoLibre1', async ({ page }) => {
  39 |     await page.goto('https://mercadolibre.com.pe/');
  40 |     await page.locator('input[id=\'cb1-edit\']').fill('Iphone');
  41 |     await page.keyboard.press('Enter');
  42 |     await expect(page.locator('ol.ui-search-layout')).toBeVisible();
  43 |     await page.pause()
  44 |     const titles = await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts();
  45 |     console.log('Total de resultados encontrados:', titles.length);
  46 |     for (const title of titles) {
  47 |         console.log('Título:', title);
  48 |     }
  49 | });
  50 | 
```