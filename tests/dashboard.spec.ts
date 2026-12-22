import { test, expect } from '../fixtures/pages.fixture';
import { users } from '../utils/testData';

/**
 * Dashboard suite.
 *
 * beforeEach: log in through the UI and land on the reports workspace.
 * afterEach : log out and return to the login screen.
 */
test.describe('Dashboard', () => {
  test.beforeEach(async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.login(users.admin.email, users.admin.password);
    await dashboardPage.openReports();
  });

  test.afterEach(async ({ header }) => {
    await header.logout();
  });

  test('shows the core navigation and report shortcuts', async ({ dashboardPage }) => {
    await dashboardPage.expectCoreNavigationVisible();
    await dashboardPage.expectReportShortcutsVisible();
  });
});
