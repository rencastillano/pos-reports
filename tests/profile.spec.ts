import { test, expect } from '../fixtures/pages.fixture';
import { users } from '../utils/testData';

/**
 * Profile suite.
 *
 * beforeEach: log in and open the profile screen from the account menu.
 * afterEach : log out.
 */
test.describe('User Profile', () => {
  test.beforeEach(async ({ loginPage, dashboardPage, profilePage }) => {
    await loginPage.open();
    await loginPage.login(users.admin.email, users.admin.password);
    await dashboardPage.openProfileMenu();
    await profilePage.open();
  });

  test.afterEach(async ({ header }) => {
    await header.logout();
  });

  test('displays profile information', async ({ profilePage }) => {
    await profilePage.expectLoaded();
  });
});
