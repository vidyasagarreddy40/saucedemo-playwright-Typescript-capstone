import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Scenario 3: Customer Sorts Products and Adds a Product', () => {
  test('sorts by price low-to-high, selects cheapest item, and adds to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectLoaded();

    await inventoryPage.sortBy('lohi');

    const pricesText = await page.locator('[data-test="inventory-item-price"]').allTextContents();
    const prices = pricesText.map((raw) => Number(raw.replace('$', '')));
    expect(prices[0]).toBe(Math.min(...prices));

    const cheapestName = await page.locator('[data-test="inventory-item-name"]').first().innerText();
    await inventoryPage.addProductToCart(cheapestName);

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
