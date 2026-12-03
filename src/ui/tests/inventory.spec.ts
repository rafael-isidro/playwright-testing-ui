import { test } from "@fixtures/index";
import { USERS } from "@data/users";
import uiData from "@data/ui-data.json";

test.describe("Inventory Tests", () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.assertLoadedInventoryPage();
  });

  test("TC-INV-01: Should display all products", async ({ inventoryPage }) => {
    await inventoryPage.assertProductCount(uiData.products.expectedCount);
  });

  test("TC-INV-02: Should sort products from A to Z", async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortProducts("az");
    await inventoryPage.assertFirstProductName(uiData.products.firstAZ);
  });

  test("TC-INV-03: Should sort products from Z to A", async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortProducts("za");
    await inventoryPage.assertFirstProductName(uiData.products.firstZA);
  });

  test("TC-INV-04: Should sort products by price from low to high", async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortProducts("lohi");
    await inventoryPage.assertFirstProductName(uiData.products.firstLowHigh);
  });

  test("TC-INV-05: Should sort products by price from high to low", async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortProducts("hilo");
    await inventoryPage.assertFirstProductName(uiData.products.firstHighLow);
  });
});
