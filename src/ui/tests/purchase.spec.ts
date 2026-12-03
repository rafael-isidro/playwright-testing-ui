import { test } from "@fixtures/index";
import { USERS } from "@data/users";
import uiData from "@data/ui-data.json";
import type { CheckoutInfo } from "@models/index";

const productName = uiData.products.firstAZ;
const checkoutErrors: Array<{
  id: string;
  info: CheckoutInfo;
  message: string;
}> = [
  {
    id: "TC-PUR-03",
    info: uiData.checkout.missingFirstName,
    message: "First Name is required",
  },
  {
    id: "TC-PUR-04",
    info: uiData.checkout.missingLastName,
    message: "Last Name is required",
  },
  {
    id: "TC-PUR-05",
    info: uiData.checkout.missingPostalCode,
    message: "Postal Code is required",
  },
];

test.describe("Purchase Flow Tests", () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.assertLoadedInventoryPage();
    await inventoryPage.addProductToCart(productName);
    await inventoryPage.openCart();
    await cartPage.assertContainsProduct(productName);
  });

  test("TC-PUR-01: Should display the selected product in the cart", async ({
    cartPage,
  }) => {
    await cartPage.assertContainsProduct(productName);
  });

  test("TC-PUR-02: Should remove the selected product from the cart", async ({
    cartPage,
  }) => {
    await cartPage.removeProduct(productName);
    await cartPage.assertEmpty();
  });

  for (const { id, info, message } of checkoutErrors) {
    test(`${id}: Should require checkout information`, async ({
      cartPage,
      checkoutPage,
    }) => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillInformation(info);
      await checkoutPage.continueToOverview();
      await checkoutPage.assertInformationError(message);
    });
  }

  test("TC-PUR-06: Should complete a purchase with valid information", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation(uiData.checkout.valid);
    await checkoutPage.continueToOverview();
    await checkoutPage.assertOverviewContainsProduct(productName);
    await checkoutPage.finishOrder();
    await checkoutPage.assertOrderComplete(uiData.messages.orderComplete);
  });
});
