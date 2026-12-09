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
const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductsToCart(selectedProducts);
    await page.getByRole('button', { name: 'Remove' }).count();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');
    await inventoryPage.openCart();
const itemElements = page.locator('[data-test="inventory-item-name"]');
    await expect(itemElements).toHaveCount(3);
const cartProductNames = await itemElements.allTextContents();
    expect(cartProductNames).toEqual(selectedProducts);
});

test('remove a dynamically selected product from the cart', async ({ page }) => {
    await login(page, users.standard.username, users.standard.password);
const allProductNames = page.locator('[data-test="inventory-item-name"]');
    await expect(allProductNames).toHaveCount(6);
const productNames = await allProductNames.allTextContents();
const selectedProducts = productNames.slice(0, 3);
const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductsToCart(selectedProducts);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');
    await inventoryPage.openCart();
const itemElements = page.locator('[data-test="inventory-item"]');
    await expect(itemElements).toHaveCount(3);
const productsToRemove = selectedProducts[1];
    await page.locator('.cart_item').filter({ hasText: productsToRemove}).getByRole('button', { name: 'Remove' }).click();
    await expect(itemElements).toHaveCount(2);
    await expect(page.locator('.cart_item').filter({ hasText: productsToRemove})).toHaveCount(0);
const cartProductNames = await page.locator('[data-test="inventory-item-name"]').allTextContents();
const remainingProducts = selectedProducts.filter(product =>        product !== productsToRemove);
    expect(cartProductNames).toEqual(remainingProducts);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
});