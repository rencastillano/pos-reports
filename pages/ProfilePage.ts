import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ProfilePage
 * The user's profile screen, reached from the account menu.
 */
export class ProfilePage extends BasePage {
  readonly profileLink: Locator;
  readonly profileInformationHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.profileLink = page.getByRole('link', { name: 'Profile' });
    this.profileInformationHeading = page
      .locator('h2')
      .filter({ hasText: /^Profile Information$/ });
  }

  async open(): Promise<void> {
    await this.profileLink.click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.profileInformationHeading).toBeVisible();
  }
}
