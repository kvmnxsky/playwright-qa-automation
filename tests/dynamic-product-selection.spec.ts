import { test, expect} from '@playwright/test';
import { login } from './helpers/login';
import { users } from '../test-data/users'
import { products } from '../test-data/products';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('adding 3 dynamically selected products to the cart', async  ({ page }) => {
    await login(page, users.standard.username, users.standard.password);
const allProductNames = page.locator('[data-test="inventory-item-name"]');
    await expect(allProductNames).toHaveCount(6);
const productNames = await allProductNames.allTextContents();
const selectedProducts = productNames.slice(0, 3);
for (const selectedProduct of selectedProducts) {
    const productContainer = page.locator('[data-test="inventory-item"]').filter({ hasText: selectedProduct })
    await productContainer.getByRole('button', { name: 'Add to Cart'}).click();
}
    await page.getByRole('button', { name: 'Remove' }).count();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');
const inventoryPage = new InventoryPage(page);
    await inventoryPage.openCart();
const itemElements = page.locator('[data-test="inventory-item-name"]');
    await expect(itemElements).toHaveCount(3);
const cartProductNames = await itemElements.allTextContents();
    expect(cartProductNames).toEqual(selectedProducts);
});