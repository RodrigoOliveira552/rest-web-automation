import { test, expect } from '@playwright/test';
import { LoginPage } from '../../support/pages/LoginPage';
import { UserFactory } from '../../support/factories/UserFactory';

test.describe('Login Scope - Complete Scenarios', () => {
  let loginPage;
  let apiContext;

  // ⚙️ SETUP: Cria um contexto de API isolado
  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: 'https://serverest.dev'
    });
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
  });

  test('TC-005 [Sad Path]: Should display mandatory field errors when submitting empty form', async () => {
    await loginPage.submitLogin('', '');

    await expect(loginPage.emailError).toBeVisible();
    await expect(loginPage.passwordError).toBeVisible();
  });

  test('TC-006 [Sad Path]: Should display native error when submitting an invalid email format', async () => {
    await loginPage.submitLogin('email_without_@', 'test123');

    const validationMessage = await loginPage.emailInput.evaluate((el) => el.validationMessage);
    
    expect(validationMessage).toContain("@");
    
    const isEmailValid = await loginPage.emailInput.evaluate((el) => el.validity.valid);
    expect(isEmailValid).toBeFalsy();
  });

  test('TC-007 [Sad Path]: Should deny access for unregistered credentials', async () => {
    const invalidUser = UserFactory.createValidStandardUser();
    
    await loginPage.submitLogin(invalidUser.email, invalidUser.password);

    await expect(loginPage.invalidCredentialsError).toBeVisible();
  });

  test('TC-008 [Happy Path]: Should successfully authenticate a standard user', async ({ page }) => {
    const standardUser = UserFactory.createValidStandardUser();

    const response = await apiContext.post('/usuarios', {
      data: {
        nome: standardUser.name,
        email: standardUser.email,
        password: standardUser.password,
        administrador: 'false'
      }
    });
    expect(response.status()).toBe(201); 

    await loginPage.submitLogin(standardUser.email, standardUser.password);

    await expect(page).toHaveURL('/home');
  });

  test('TC-009 [Happy Path]: Should successfully authenticate an admin user', async ({ page }) => {
    const adminUser = UserFactory.createValidAdminUser();

    const response = await apiContext.post('/usuarios', {
      data: {
        nome: adminUser.name,
        email: adminUser.email,
        password: adminUser.password,
        administrador: 'true'
      }
    });
    expect(response.status()).toBe(201);

    await loginPage.submitLogin(adminUser.email, adminUser.password);

    await expect(page).toHaveURL('/admin/home');
  });
});