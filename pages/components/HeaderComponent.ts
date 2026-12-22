import { Page, Locator, expect } from '@playwright/test';

/**
 * HeaderComponent
 * The account menu in the site header. Shared across pages, so it lives as a
 * component rather than being duplicated in each page object.
 */
export class HeaderComponent {
  private readonly page: Page;
  readonly accountMenuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accountMenuButton = page.getByRole('button', { name: 'Parkmate Admin' });
    this.logoutLink = page.getByRole('button', { name: 'Log Out' }).locator('a');
  }

  async openAccountMenu(): Promise<void> {
    await this.accountMenuButton.click();
  }

  /** Log out and wait for the login screen to come back. */
  async logout(): Promise<void> {
    await this.openAccountMenu();
    await expect(this.logoutLink).toBeVisible();
    await this.logoutLink.click();
    await expect(this.page.getByRole('button', { name: 'Log in' })).toBeVisible();
  }
}
