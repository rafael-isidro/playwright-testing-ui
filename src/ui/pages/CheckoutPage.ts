import { Page, Locator, expect } from "@playwright/test";
import type { CheckoutInfo } from "@models/index";

export class CheckoutPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;
  readonly finishButton: Locator;
  readonly confirmationMessage: Locator;
  readonly summaryItems: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByTestId("firstName");
    this.lastNameInput = page.getByTestId("lastName");
    this.postalCodeInput = page.getByTestId("postalCode");
    this.continueButton = page.getByTestId("continue");
    this.errorMessage = page.getByTestId("error");
    this.finishButton = page.getByTestId("finish");
    this.confirmationMessage = page.getByTestId("complete-header");
    this.summaryItems = page.locator(".cart_item");
  }

  async fillInformation(info: CheckoutInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await expect(this.firstNameInput).toHaveValue(info.firstName);

    await this.lastNameInput.fill(info.lastName);
    await expect(this.lastNameInput).toHaveValue(info.lastName);
    
    await this.postalCodeInput.fill(info.postalCode);
    await expect(this.postalCodeInput).toHaveValue(info.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async assertInformationError(message: string): Promise<void> {
    await expect(this.errorMessage).toContainText(message);
  }

  async assertOverviewContainsProduct(productName: string): Promise<void> {
    await expect(
      this.summaryItems.getByTestId("inventory-item-name").filter({
        hasText: productName,
      }),
    ).toBeVisible();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async assertOrderComplete(message: string): Promise<void> {
    await expect(this.confirmationMessage).toHaveText(message);
    await expect(this.page).toHaveURL("/checkout-complete.html");
  }
}
