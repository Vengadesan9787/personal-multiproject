import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';

test.describe('Registry Navigation & Filtering Suite', () => {
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('qa.engineer@company.com', 'SecurePass123!');
    dashboardPage = new DashboardPage(page);
  });

  test('should filter records by text search query', async () => {
    await dashboardPage.filterBySearch('Acme');
    await dashboardPage.assertRecordVisible('Acme Global Financials');
    await expect(dashboardPage.recordsTable).not.toContainText('Nexus Cyber Security');
  });

  test('should filter records by status dropdown selection', async () => {
    await dashboardPage.filterByStatus('Pending');
    await dashboardPage.assertRecordVisible('Apex Cloud Solutions');
    await expect(dashboardPage.recordsTable).not.toContainText('Acme Global Financials');
  });
});
