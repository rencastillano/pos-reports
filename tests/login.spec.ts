import { test, expect } from '../fixtures/pages.fixture';
import { users } from '../utils/testData';

/**
 * Login suite.
 *
 * beforeEach: open the login page.
 * afterEach : log out if a session was established (the negative test never
 *             reaches an authenticated state, so cleanup is conditional).
 */
test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test.afterEach(async ({ page, header }) => {
    // Clean up only when we actually got past the login screen.
    const isLoggedIn = await page
      .getByRole('button', { name: users.admin.displayName })
      .isVisible()
      .catch(() => false);

    if (isLoggedIn) {
      await header.logout();
    }
  });

  test('rejects invalid credentials, then logs in successfully', async ({
    loginPage,
    dashboardPage,
  }) => {
    // Negative path: wrong password shows the inline error.
    await loginPage.loginWithInvalidPassword(users.admin.email, users.invalidPassword);
    await expect(loginPage.invalidCredentialsMessage).toBeVisible();

    // Positive path: correct the password and continue.
    await loginPage.fillPassword(users.admin.password);
    await loginPage.clickLogin();

    // Reached the reports workspace.
    await dashboardPage.openReports();
    await expect(dashboardPage.bannerHeading).toBeVisible();
  });
});
