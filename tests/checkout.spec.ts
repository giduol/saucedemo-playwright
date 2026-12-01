import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });

  test('deve adicionar um produto ao carrinho e finalizar a compra', async ({ page }) => {
    const produto = 'Sauce Labs Backpack';
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await test.step('adicionar produto ao carrinho', async () => {
      await inventory.addToCart(produto);
      await expect(inventory.cartBadge).toHaveText('1');
    });

    await test.step('validar produto no carrinho', async () => {
      await inventory.openCart();
      await expect(page).toHaveURL(/cart/);
      await expect(cart.itemNames).toHaveText([produto]);
    });

    await test.step('preencher dados do comprador', async () => {
      await cart.checkout();
      await checkout.fillInformation('João', 'Silva', '01001-000');
      await expect(page).toHaveURL(/checkout-step-two/);
    });

    await test.step('revisar e finalizar pedido', async () => {
      await expect(checkout.itemNames).toHaveText([produto]);
      await expect(checkout.itemTotal).toContainText('$29.99');
      await checkout.finish();
    });

    await test.step('validar confirmação da compra', async () => {
      await expect(page).toHaveURL(/checkout-complete/);
      await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
      await expect(inventory.cartBadge).toBeHidden();
    });
  });
});
