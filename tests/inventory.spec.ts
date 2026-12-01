import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { login } from './helpers/login';
import { users } from '../test-data/users';

test.beforeEach(async ({ page }) => {
   await login(page, users.standard.username, users.standard.password); 
});

test('products sorting is functional', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText('Sauce Labs Onesie'); 
const prices = 
    await page.locator('[data-test="inventory-item-price"]').allTextContents();
const numericPrices = prices.map(price => parseFloat(price.replace('$', '')));
const sortedPrices = [...numericPrices].sort((a, b) => a - b);
expect(numericPrices).toEqual(sortedPrices);
});

test('products priced above $20 are identified correctly', async ({page}) => {
    const priceElements = page.locator('[data-test="inventory-item-price"]');
    await expect(priceElements).toHaveCount(6);
    const prices = await priceElements.allTextContents();
    const numericPrices = prices.map(price => parseFloat(price.replace('$', '')));
    const highPrices = numericPrices.filter(price => price > 20);
    expect(highPrices).toEqual([29.99, 49.99]);
});
test('average product price is calculated correctly', async ({ page}) => {
    const priceElements = page.locator('[data-test="inventory-item-price"]');
    await expect(priceElements).toHaveCount(6);
    const prices = await priceElements.allTextContents();
    const numericPrices = prices.map(price => parseFloat(price.replace('$', '')));
    const totalPrice = numericPrices.reduce((total, current) => total + current,0);
    const averagePrice = totalPrice / numericPrices.length;
    expect(averagePrice).toBeCloseTo(21.66, 2);
});
test('each product has a valid name and positive price', async ({ page }) => {
const nameElements = page.locator('[data-test="inventory-item-name"]');
    await expect(nameElements).toHaveCount(6);
const names = await nameElements.allTextContents();
const allNamesValid = names.every(name => name.trim().length > 0);
expect(allNamesValid).toBe(true);
const priceElements = page.locator('[data-test="inventory-item-price"]');
    await expect(priceElements).toHaveCount(6);
const prices = await priceElements.allTextContents();
const numericPrices = prices.map(price => parseFloat(price.replace('$', '')));
const allPricesValid = numericPrices.every(price => price > 0);
expect(allPricesValid).toBe(true);
});
test('all product prices use the expected currency format', async ({ page }) => {
const priceElements = page.locator('[data-test="inventory-item-price"]');
    await expect(priceElements).toHaveCount(6);
const prices = await priceElements.allTextContents();
const allPricesValid = prices.every(price => /^\$\d+\.\d{2}$/.test(price));
expect(allPricesValid).toBe(true);
});
