import { test, expect } from '@playwright/test';

test('mercadoLibre', async ({ page }) => {
//page.goto , le indico que navege-
// se trata de imitar todo lo que se hace
    await page.goto('https://www.mercadolibre.com.pe/');

// me permite localizar , me permite localizar un elemento dentro de la página
    await page.locator('input[id=\'cb1-edit\']').fill('Iphone')
// vamos hacer enter sobre la caja de texto
    await page.keyboard.press('Enter')
// vamos a indicar que espere con expect
    await expect(page.locator('ol.ui-search-layout')).toBeVisible()
// await page.pause()
    const titles= await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts()
    console.log('Total de resultados encontrados:', titles.length);
    for (const title of titles) {
    console.log('Título:', title);
    }
});
 

test('MercadoLibre', async ({ page }) => {
    await page.goto('https://mercadolibre.com.pe/');
    await page.locator('input[id=\'cb1-edit\']').fill('Iphone');
    await page.keyboard.press('Enter');
    await expect(page.locator('ol.ui-search-layout')).toBeVisible();
    await page.pause()
    const titles = await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts();
});

test('MercadoLibre1', async ({ page }) => {
    await page.goto('https://mercadolibre.com.pe/');
    await page.locator('input[id=\'cb1-edit\']').fill('Iphone');
    await page.keyboard.press('Enter');
    await expect(page.locator('ol.ui-search-layout')).toBeVisible();
    await page.pause()
    const titles = await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts();
    console.log('Total de resultados encontrados:', titles.length);
    for (const title of titles) {
        console.log('Título:', title);
    }
});
