import { test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { CustomerFormPage } from './pages/CustomerFormPage';

test.describe('Customer Onboarding Form Suite', () => {
  let formPage: CustomerFormPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('qa.engineer@company.com', 'SecurePass123!');
    formPage = new CustomerFormPage(page);
  });

  test('should reject form submission when mandatory organization name is missing', async () => {
    await formPage.fillAndSubmit('', 'contact@valid.com');
    await formPage.assertError();
  });

  test('should successfully submit form with valid attributes', async () => {
    await formPage.fillAndSubmit('Cyberdyne Systems', 'admin@cyberdyne.com', 'Enterprise');
    await formPage.assertSuccess();
  });
});
