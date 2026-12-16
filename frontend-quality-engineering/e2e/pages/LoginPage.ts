import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('#email-input');
    this.passwordInput = page.locator('#password-input');
    this.submitButton = page.getByRole('button', { name: /Sign In/i });
    this.errorAlert = page.getByTestId('login-error-alert');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(email: string, pass: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(pass);
    await this.submitButton.click();
  }

  async assertLoginFailed() {
    await expect(this.errorAlert).toBeVisible();
  }
}
