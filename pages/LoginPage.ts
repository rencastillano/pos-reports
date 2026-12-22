import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage
 * Encapsulates the login screen and the invalid-credentials state.
 */
export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly invalidCredentialsMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.invalidCredentialsMessage = page.getByText('These credentials do not');
  }

  /** Open the login screen and wait for the form to be interactive. */
  async open(): Promise<void> {
    await this.goto('/login');
    await expect(this.loginButton).toBeVisible();
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Full happy-path login. Waits for the workspace link that the app
   * renders only once the session is established.
   */
  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLogin();
    await this.page.getByRole('link').first().waitFor({ state: 'visible' });
  }

  /** Attempt a login that is expected to be rejected. */
  async loginWithInvalidPassword(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLogin();
    await expect(this.invalidCredentialsMessage).toBeVisible();
  }

  async expectInvalidCredentialsVisible(): Promise<void> {
    await expect(this.invalidCredentialsMessage).toBeVisible();
    
  }
}
