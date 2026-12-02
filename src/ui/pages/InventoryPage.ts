import { Page, Locator, expect } from "@playwright/test";

export class InventoryPage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(private readonly page: Page) {
    this.pageTitle = page.getByTestId("title");
    this.inventoryItems = page.locator(".inventory_item");
    this.sortDropdown = page.getByTestId("product_sort_container");
    this.cartIcon = page.getByTestId("shopping_cart_container");
    this.cartBadge = page.getByTestId("shopping_cart_badge");
    this.menuButton = page.locator("#react-burger-menu-btn");
    this.logoutLink = page.getByTestId("logout_sidebar_link");
  }

  async assertLoadedInventoryPage(): Promise<void> {
      await expect(this.pageTitle).toHaveText("Products");
    await expect(this.page).toHaveURL("/inventory.html");
  }
}
