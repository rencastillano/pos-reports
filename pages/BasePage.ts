import { Page, expect } from '@playwright/test';

/**
 * BasePage
 * Holds the shared page handle and helpers used by every page object.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to a path relative to the app's baseURL. */
  async goto(path = '/login'): Promise<void> {
    await this.page.goto(path);
  }

  /** Wait until the browser reports the page as fully loaded. */
  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /** Soft assertion helper so a page object can assert on its own state. */
  async expectVisible(locatorText: string): Promise<void> {
    await expect(this.page.getByText(locatorText)).toBeVisible();
  }
}
