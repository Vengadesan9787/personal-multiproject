import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test.describe('Authentication Security Suite', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should reject invalid credentials with alert message', async () => {
    await loginPage.login('wrong@company.com', 'InvalidPassword!');
    await loginPage.assertLoginFailed();
  });

  test('should successfully authenticate authorized user', async ({ page }) => {
    await loginPage.login('qa.engineer@company.com', 'SecurePass123!');
    await expect(page.getByRole('button', { name: /Sign Out/i })).toBeVisible();
  });
});
