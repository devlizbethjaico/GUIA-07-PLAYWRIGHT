import { test, expect } from '@playwright/test';

test('testmercadoLibre', async ({ page }) => {
   await page.goto('https://www.mercadolibre.com.pe/');
  await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).fill('iphone');
  await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).press('Enter');
await page.locator('ol.ui-search-layout li.ui-search-layout__item').first().click();
 
  await page.getByRole('button', { name: 'Comprar ahora' }).click();

});