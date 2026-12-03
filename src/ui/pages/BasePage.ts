import { Page, Locator, expect } from "@playwright/test";

export abstract class BasePage {
  readonly title: Locator;
  readonly shoppingCartLink: Locator;
  readonly shoppingCartBadge: Locator;
  readonly menuBurgerButton: Locator;
  readonly logoutButton: Locator;

  constructor(protected readonly page: Page) {
    this.title = page.getByTestId("title");
    this.shoppingCartLink = page.getByTestId("shopping-cart-link");
    this.shoppingCartBadge = page.getByTestId("shopping-cart-badge");
    this.menuBurgerButton = page.locator("#react-burger-menu-btn");
    this.logoutButton = page.getByTestId("logout-sidebar-link");
  }

  async assertUrl(path: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(path);
  }

  async clickShoppingCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }

  async getShoppingCartBadgeCount(): Promise<number> {
    if (!(await this.shoppingCartBadge.isVisible())) return 0;
    return parseInt((await this.shoppingCartBadge.textContent()) ?? "0", 10);
  }

  async logout(): Promise<void> {
    await this.menuBurgerButton.click();
    await this.logoutButton.click();
  }
}
