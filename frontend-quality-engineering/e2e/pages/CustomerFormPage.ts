import { Page, Locator, expect } from '@playwright/test';

export class CustomerFormPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly tierSelect: Locator;
  readonly submitButton: Locator;
  readonly successAlert: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByTestId('customer-name-input');
    this.emailInput = page.getByTestId('customer-email-input');
    this.tierSelect = page.getByTestId('customer-tier-select');
    this.submitButton = page.getByTestId('submit-customer-button');
    this.successAlert = page.getByTestId('form-success-alert');
    this.errorAlert = page.getByTestId('form-error-alert');
  }

  async fillAndSubmit(name: string, email: string, tier = 'Enterprise') {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.tierSelect.selectOption(tier);
    await this.submitButton.click();
  }

  async assertSuccess() {
    await expect(this.successAlert).toBeVisible();
  }

  async assertError() {
    await expect(this.errorAlert).toBeVisible();
  }
}
