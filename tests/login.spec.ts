import { test, expect } from "@playwright/test";

/**
 * Seeded test user credentials
 * Created via: npx prisma db seed
 */
const TEST_USER = {
  username: "testuser",
  password: "testpassword123",
};

test.describe("Authentication", () => {
  test("user can login with valid credentials", async ({ page }) => {
    // 1. Navigate to login page
    await page.goto("/login");
    await expect(page).toHaveURL("/login");
    await expect(page.getByRole("heading", { name: "Log In" })).toBeVisible();

    // 2. Fill in credentials
    await page.getByLabel("Username").fill(TEST_USER.username);
    await page.getByLabel("Password").fill(TEST_USER.password);

    // 3. Click login button
    await page.getByRole("button", { name: /log in/i }).click();

    // 4. Verify successful redirect to posts page (dashboard)
    await expect(page).toHaveURL("/posts", { timeout: 10000 });

    // 5. Verify user is logged in (username displayed)
    await expect(page.getByText(TEST_USER.username)).toBeVisible();
  });

  test("shows error with invalid credentials", async ({ page }) => {
    await page.goto("/login");

    await page.getByLabel("Username").fill("wronguser");
    await page.getByLabel("Password").fill("wrongpassword");
    await page.getByRole("button", { name: /log in/i }).click();

    // Should stay on login page with error message
    await expect(page).toHaveURL("/login");
    await expect(page.getByText(/invalid/i)).toBeVisible();
  });

  test("user can logout after login", async ({ page }) => {
    // Login first
    await page.goto("/login");
    await page.getByLabel("Username").fill(TEST_USER.username);
    await page.getByLabel("Password").fill(TEST_USER.password);
    await page.getByRole("button", { name: /log in/i }).click();
    await expect(page).toHaveURL("/posts", { timeout: 10000 });

    // Click logout link
    await page.getByRole("link", { name: /logout/i }).click();

    // NextAuth shows a confirmation page - click "Sign out"
    await page.getByRole("button", { name: /sign out/i }).click();

    // Should redirect to login page after signout
    await expect(page).toHaveURL("/login", { timeout: 10000 });
    await expect(page.getByRole("heading", { name: "Log In" })).toBeVisible();
  });
});
