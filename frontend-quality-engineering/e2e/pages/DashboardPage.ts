import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly statusSelect: Locator;
  readonly recordsTable: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-input');
    this.statusSelect = page.getByTestId('status-filter-select');
    this.recordsTable = page.getByTestId('records-table');
    this.logoutButton = page.getByTestId('logout-button');
  }

  async filterBySearch(query: string) {
    await this.searchInput.fill(query);
  }

  async filterByStatus(status: string) {
    await this.statusSelect.selectOption(status);
  }

  async assertRecordVisible(recordName: string) {
    await expect(this.recordsTable).toContainText(recordName);
  }

  async logout() {
    await this.logoutButton.click();
  }
}
