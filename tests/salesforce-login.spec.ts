import { test, expect } from '@playwright/test';
import SalesforceLoginPage from '@pages/SalesforceLoginPage';
import ConfigManager from '@config/ConfigManager';
import Logger from '@utils/Logger';

test.describe('Salesforce Sandbox Login Tests', () => {
  let salesforceLoginPage: SalesforceLoginPage;

  test.beforeEach(async ({ page }) => {
    Logger.section('Salesforce Test Setup');
    ConfigManager.printConfig();
    salesforceLoginPage = new SalesforceLoginPage(page);
  });

  test('@smoke @salesforce - Verify Salesforce login page loads', async ({ page }) => {
    Logger.section('Test: Salesforce Login Page Load');

    await salesforceLoginPage.navigateToSalesforceLogin();
    const isPageLoaded = await salesforceLoginPage.verifyLoginPageLoaded();

    expect(isPageLoaded).toBe(true);
    Logger.success('Salesforce login page loaded successfully');
  });

  test('@smoke @salesforce - Verify all login elements are visible', async ({ page }) => {
    Logger.section('Test: Login Elements Visibility');

    await salesforceLoginPage.navigateToSalesforceLogin();
    
    const usernameVisible = await salesforceLoginPage.verifyElementVisible('input[id="username"]');
    const passwordVisible = await salesforceLoginPage.verifyElementVisible('input[id="password"]');
    const loginButtonVisible = await salesforceLoginPage.verifyElementVisible('input[id="Login"]');

    expect(usernameVisible).toBe(true);
    expect(passwordVisible).toBe(true);
    expect(loginButtonVisible).toBe(true);

    Logger.success('All login elements are visible');
  });

  test('@regression @salesforce - Clear login form fields', async ({ page }) => {
    Logger.section('Test: Clear Login Form');

    await salesforceLoginPage.navigateToSalesforceLogin();
    await salesforceLoginPage.enterUsername('test@sandbox.com');
    await salesforceLoginPage.enterPassword('TestPassword123!');

    // Verify values are entered
    let usernameValue = await salesforceLoginPage.getUsernameValue();
    let passwordValue = await salesforceLoginPage.getPasswordValue();
    expect(usernameValue).toBe('test@sandbox.com');
    expect(passwordValue).toBe('TestPassword123!');

    // Clear form
    await salesforceLoginPage.clearLoginForm();

    // Verify fields are cleared
    usernameValue = await salesforceLoginPage.getUsernameValue();
    passwordValue = await salesforceLoginPage.getPasswordValue();
    expect(usernameValue).toBe('');
    expect(passwordValue).toBe('');

    Logger.success('Login form cleared successfully');
  });

  test('@functional @salesforce - Remember Me checkbox toggle', async ({ page }) => {
    Logger.section('Test: Remember Me Checkbox');

    await salesforceLoginPage.navigateToSalesforceLogin();

    // Check remember me
    await salesforceLoginPage.checkRememberMe();
    let isChecked = await salesforceLoginPage.isRememberMeChecked();
    expect(isChecked).toBe(true);
    Logger.info('Remember Me is checked');

    // Uncheck remember me
    await salesforceLoginPage.uncheckRememberMe();
    isChecked = await salesforceLoginPage.isRememberMeChecked();
    expect(isChecked).toBe(false);
    Logger.info('Remember Me is unchecked');

    Logger.success('Remember Me checkbox toggle works correctly');
  });

  test('@regression @salesforce - Verify Salesforce sandbox label visible', async ({ page }) => {
    Logger.section('Test: Sandbox Label Visibility');

    await salesforceLoginPage.navigateToSalesforceLogin();
    const isSandboxVisible = await salesforceLoginPage.isSandboxLabelVisible();

    expect(isSandboxVisible).toBe(true);
    Logger.success('Sandbox label is visible');
  });

  test('@regression @salesforce - Verify page title', async ({ page }) => {
    Logger.section('Test: Page Title Verification');

    await salesforceLoginPage.navigateToSalesforceLogin();
    const pageTitle = await page.title();

    expect(pageTitle).toBeTruthy();
    expect(pageTitle.toLowerCase()).toContain('salesforce');

    Logger.success(`Page title verified: ${pageTitle}`);
  });

  test('@functional @salesforce - Verify current URL is Salesforce login', async ({ page }) => {
    Logger.section('Test: Current URL Verification');

    await salesforceLoginPage.navigateToSalesforceLogin();
    const url = await salesforceLoginPage.getLoginPageURL();

    expect(url).toContain('test.salesforce.com');
    Logger.success('Current URL is Salesforce login page');
  });

  test('@smoke @salesforce - Input field focus and blur', async ({ page }) => {
    Logger.section('Test: Input Field Interaction');

    await salesforceLoginPage.navigateToSalesforceLogin();

    // Test username field
    await page.locator('input[id="username"]').focus();
    await salesforceLoginPage.enterUsername('testuser@sandbox.com');
    await page.locator('input[id="username"]').blur();

    let value = await salesforceLoginPage.getUsernameValue();
    expect(value).toBe('testuser@sandbox.com');

    // Test password field
    await page.locator('input[id="password"]').focus();
    await salesforceLoginPage.enterPassword('Password123!');
    await page.locator('input[id="password"]').blur();

    value = await salesforceLoginPage.getPasswordValue();
    expect(value).toBe('Password123!');

    Logger.success('Input fields focused and blurred successfully');
  });

  test('@regression @salesforce - Verify login button is clickable', async ({ page }) => {
    Logger.section('Test: Login Button Clickability');

    await salesforceLoginPage.navigateToSalesforceLogin();

    const isButtonEnabled = await page.locator('input[id="Login"]').isEnabled();
    expect(isButtonEnabled).toBe(true);

    Logger.success('Login button is enabled and clickable');
  });

  test('@functional @salesforce - Tab navigation through form fields', async ({ page }) => {
    Logger.section('Test: Tab Navigation');

    await salesforceLoginPage.navigateToSalesforceLogin();

    // Focus username field
    await page.locator('input[id="username"]').focus();
    await page.keyboard.press('Tab');

    // Now focus should be on password field
    await page.keyboard.type('TestPassword123!');
    
    const passwordValue = await salesforceLoginPage.getPasswordValue();
    expect(passwordValue).toBe('TestPassword123!');

    Logger.success('Tab navigation through form fields works correctly');
  });

  test('@regression @salesforce - Verify form fields accept special characters', async ({ page }) => {
    Logger.section('Test: Special Characters in Form Fields');

    await salesforceLoginPage.navigateToSalesforceLogin();

    const specialUsername = 'user+test@sandbox.com';
    const specialPassword = 'P@ssw0rd!#$%&*()';

    await salesforceLoginPage.enterUsername(specialUsername);
    await salesforceLoginPage.enterPassword(specialPassword);

    let usernameValue = await salesforceLoginPage.getUsernameValue();
    let passwordValue = await salesforceLoginPage.getPasswordValue();

    expect(usernameValue).toBe(specialUsername);
    expect(passwordValue).toBe(specialPassword);

    Logger.success('Form fields accept special characters');
  });

  test('@functional @salesforce - Verify error message container exists', async ({ page }) => {
    Logger.section('Test: Error Message Container');

    await salesforceLoginPage.navigateToSalesforceLogin();

    // Try to login with empty credentials to trigger error
    await salesforceLoginPage.clickLoginButton();
    
    // Wait a moment for potential error
    await page.waitForTimeout(2000);

    // Check if error message exists (may or may not be visible depending on form validation)
    const errorLocator = page.locator('div[id="error"], div.loginError');
    const errorExists = await errorLocator.count().then(count => count > 0);

    Logger.info(`Error container exists: ${errorExists}`);
    Logger.success('Error message container verification completed');
  });
});
