import { Page } from '@playwright/test';

export class InventoryPage {

  constructor(private page: Page) {
  }
    async addBackpackToCart() {
      await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }
    async addProductToCart(product: string) {
      await this.page.locator('.inventory_item').filter({ hasText: product }).getByRole('button', { name: 'Add to cart' }).click();
  }
    async openProductDetails(product: string) {
      await this.page.locator('[data-test="inventory-item-name"]').getByText(product).click();
  }
    async openCart() {
      await this.page.locator('[data-test="shopping-cart-link"]').click();
  }
    async openHamburgerMenu() {
      await this.page.getByRole('button', { name: 'Open Menu'}).click();
  }
    async addProductsToCart(productNames: string[]) {
      for (const productName of productNames) {
    const productContainer = this.page.locator('[data-test="inventory-item"]').filter({ hasText: productName })
    await productContainer.getByRole('button', { name: 'Add to Cart'}).click();
    }
  }
}

