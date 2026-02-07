import { test, expect } from '@playwright/test';
import LoginPage from '@pages/LoginPage';
import ConfigManager from '@config/ConfigManager';
import Logger from '@utils/Logger';

test.describe('Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    Logger.section('Test Setup');
    ConfigManager.printConfig();
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  test('@smoke @login - Successful login with valid credentials', async ({ page }) => {
    Logger.section('Test: Successful Login');
    
    await loginPage.enterUsername('user@example.com');
    await loginPage.enterPassword('password123');
    await loginPage.clickLoginButton();
    
    const isSuccessDisplayed = await loginPage.isSuccessMessageDisplayed();
    expect(isSuccessDisplayed).toBe(true);
    
    Logger.success('Test passed: Login successful');
  });

  test('@smoke @login - Failed login with invalid credentials', async ({ page }) => {
    Logger.section('Test: Failed Login');
    
    await loginPage.enterUsername('invalid@example.com');
    await loginPage.enterPassword('wrongpassword');
    await loginPage.clickLoginButton();
    
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    
    Logger.success('Test passed: Error message displayed');
  });

  test('@regression @login - Login form is displayed', async ({ page }) => {
    Logger.section('Test: Login Form Display');
    
    const isFormDisplayed = await loginPage.isLoginFormDisplayed();
    expect(isFormDisplayed).toBe(true);
    
    Logger.success('Test passed: Login form displayed');
  });

  test('@dev @login - Login with default credentials', async ({ page }) => {
    Logger.section('Test: Login with Default Credentials');
    
    await loginPage.loginWithDefaultCredentials();
    
    const isSuccessDisplayed = await loginPage.isSuccessMessageDisplayed();
    expect(isSuccessDisplayed).toBe(true);
    
    Logger.success('Test passed: Login with default credentials successful');
  });

  test('@regression @login - Clear login form', async ({ page }) => {
    Logger.section('Test: Clear Login Form');
    
    await loginPage.enterUsername('user@example.com');
    await loginPage.enterPassword('password123');
    await loginPage.clearLoginForm();
    
    const usernameValue = await loginPage.getInputValue('input[type="email"]');
    const passwordValue = await loginPage.getInputValue('input[type="password"]');
    
    expect(usernameValue).toBe('');
    expect(passwordValue).toBe('');
    
    Logger.success('Test passed: Login form cleared');
  });

  test('@functional @login - Verify page title', async ({ page }) => {
    Logger.section('Test: Verify Page Title');
    
    const pageTitle = await loginPage.getPageTitle();
    expect(pageTitle).toBeTruthy();
    expect(pageTitle.length).toBeGreaterThan(0);
    
    Logger.success(`Test passed: Page title is "${pageTitle}"`);
  });
});
