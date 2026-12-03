import { test, expect } from "@fixtures/index";
import { USERS } from "@data/users";

test.describe("Login Tests", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test("TC-AUTH-01: Should login with valid credentials", async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.assertLoadedInventoryPage();
  });

  test("TC-AUTH-02: Should not login with blocked user", async ({
    loginPage,
  }) => {
    await loginPage.loginAs(USERS.locked);
    await loginPage.assertError(
      "Epic sadface: Sorry, this user has been locked out.",
    );
  });

  test("TC-AUTH-03: Should not login with invalid credentials", async ({
    loginPage,
  }) => {
    await loginPage.loginAs(USERS.invalid);
    await loginPage.assertError(
      "Epic sadface: Username and password do not match any user in this service",
    );
  });

  test("TC-AUTH-04: Should not login with empty username", async ({
    loginPage,
  }) => {
    await loginPage.login("", USERS.standard.password);
    await loginPage.assertError("Epic sadface: Username is required");
  });

  test("TC-AUTH-05: Should not login with empty password", async ({
    loginPage,
  }) => {
    await loginPage.loginAs({
      username: USERS.standard.username,
      password: "",
    });
    await loginPage.assertError("Epic sadface: Password is required");
  });
});
