import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Scenario 4: Customer Completes Checkout', () => {
  test('completes full checkout flow and verifies confirmation', async ({ page }) => {
    const productName = 'Sauce Labs Bolt T-Shirt';
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectLoaded();

    await inventoryPage.addProductToCart(productName);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await cartPage.expectProductInCart(productName);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInfo('Alex', 'Rivera', '500032');
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderConfirmation();
  });
});
