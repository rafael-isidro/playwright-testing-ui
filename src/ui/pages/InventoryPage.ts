import { Page, Locator, expect } from "@playwright/test";
import { TIMEOUTS } from "@config/env";
import type { SortOption } from "@models/index";

export class InventoryPage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly productNames: Locator;
  readonly sortDropdown: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(private readonly page: Page) {
    this.pageTitle = page.getByTestId("title");
    this.inventoryItems = page.locator(".inventory_item");
    this.productNames = page.getByTestId("inventory-item-name");
    this.sortDropdown = page.getByRole("combobox", { name: "Sort products" });
    this.cartIcon = page.getByTestId("shopping_cart_container");
    this.cartBadge = page.getByTestId("shopping_cart_badge");
    this.menuButton = page.locator("#react-burger-menu-btn");
    this.logoutLink = page.getByTestId("logout_sidebar_link");
  }

  async assertLoadedInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL("/inventory.html", {
      timeout: TIMEOUTS.DEFAULT,
    });
    await expect(this.pageTitle).toHaveText("Products");
  }

  async assertProductCount(expectedCount: number): Promise<void> {
    await expect(this.inventoryItems).toHaveCount(expectedCount);
  }

  async sortProducts(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async assertFirstProductName(expectedName: string): Promise<void> {
    await expect(this.productNames.first()).toHaveText(expectedName);
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.inventoryItems.filter({ hasText: productName });
    await product.getByRole("button", { name: "Add to cart" }).click();
  }

  async openCart(): Promise<void> {
    await this.page.getByTestId("shopping-cart-link").click();
  }
}
