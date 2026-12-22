import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DashboardPage
 * The landing workspace shown right after a successful login: the app picker
 * link plus the top-level navigation and report shortcuts.
 */
export class DashboardPage extends BasePage {
  //readonly appLink: Locator;
  readonly bannerHeading: Locator;
  readonly dashboardLink: Locator;
  readonly eJournalsLink: Locator;
  readonly adminLink: Locator;
  readonly profileMenuButton: Locator;
  readonly birReportButton: Locator;
  readonly dtrReportButton: Locator;
  readonly cashierReportButton: Locator;

  constructor(page: Page) {
    super(page);
    // this.appLink = page.getByRole('link').first();
    this.bannerHeading = page.getByRole('banner').getByRole('heading', { name: 'BIR Reports' });
    this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
    this.eJournalsLink = page.getByRole('link', { name: 'E-Journals' });
    this.adminLink = page.getByRole('link', { name: 'Admin' });
    this.profileMenuButton = page.getByRole('button', { name: 'Parkmate Admin' });
    this.birReportButton = page.getByRole('button', { name: 'BIR Report' });
    this.dtrReportButton = page.getByRole('button', { name: 'DTR Report' });
    this.cashierReportButton = page.getByRole('button', { name: 'Cashier Report' });
  }

  /** Click through the first app tile into the reports workspace. */
  async openReports(): Promise<void> {
    await this.dashboardLink.click();
    await expect(this.bannerHeading).toBeVisible();
  }

  /** @deprecated alias kept for readability in tests */
  async enterReports(): Promise<void> {
    await this.openReports();
  }

  async openProfileMenu(): Promise<void> {
    await this.profileMenuButton.click();
  }

  async expectCoreNavigationVisible(): Promise<void> {
    await expect(this.dashboardLink).toBeVisible();
    await expect(this.eJournalsLink).toBeVisible();
    await expect(this.adminLink).toBeVisible();
  }

  async expectReportShortcutsVisible(): Promise<void> {
    await expect(this.profileMenuButton).toBeVisible();
    await expect(this.birReportButton).toBeVisible();
    await expect(this.dtrReportButton).toBeVisible();
    await expect(this.cashierReportButton).toBeVisible();
  }
}
