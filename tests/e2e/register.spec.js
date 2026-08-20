import { test, expect } from '@playwright/test';
import { RegisterPage } from '../../support/pages/RegisterPage';
import { UserFactory } from '../../support/factories/UserFactory';

test.describe('Registration Scope - Complete Scenarios', () => {
  let registerPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.navigateToRegister();
    
    await expect(page).toHaveURL('/cadastrarusuarios');
  });

  test('TC-001 [Sad Path]: Should display mandatory field errors when submitting empty form', async () => {
    await registerPage.submitRegistrationForm('', '', '');

    await expect(registerPage.nameError).toBeVisible();
    await expect(registerPage.emailError).toBeVisible();
    await expect(registerPage.passwordError).toBeVisible();
  });

  test('TC-002 [Sad Path]: Should display error when submitting an invalid email format', async () => {
    await registerPage.submitRegistrationForm('Test Invalid', 'invalid_email_address', 'pass123');

    const validationMessage = await registerPage.emailInput.evaluate((el) => el.validationMessage);
    
    expect(validationMessage).toContain("@");
    
    const isEmailValid = await registerPage.emailInput.evaluate((el) => el.validity.valid);
    expect(isEmailValid).toBeFalsy();
  });

  test('TC-003 [Happy Path]: Should successfully register a standard common user', async ({ page }) => {
    const standardUser = UserFactory.createValidStandardUser();

    await registerPage.submitRegistrationForm(standardUser.name, standardUser.email, standardUser.password, false);

    await expect(page).toHaveURL('/home');
  });

  test('TC-004 [Happy Path]: Should successfully register an administrator user', async ({ page }) => {
    const adminUser = UserFactory.createValidAdminUser();

    await registerPage.submitRegistrationForm(adminUser.name, adminUser.email, adminUser.password, true);

    await expect(page).toHaveURL('/admin/home');
  });
});