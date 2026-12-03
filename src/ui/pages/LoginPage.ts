import { Page, Locator, expect } from "@playwright/test";
import type { SauceUser } from "@models/index";

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByTestId("username");
    this.passwordInput = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-button");
    this.errorMessage = page.getByTestId("error");
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginAs(user: SauceUser): Promise<void> {
    await this.login(user.username, user.password);
  }

  async assertOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL("/");
    await expect(this.loginButton).toBeVisible();
  }

  async assertError(text: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(text);
  }
}
