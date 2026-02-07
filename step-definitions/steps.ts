import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { Page, expect } from '@playwright/test';
import { chromium, Browser } from '@playwright/test';
import LoginPage from '@pages/LoginPage';
import DashboardPage from '@pages/DashboardPage';
import SalesforceLoginPage from '@pages/SalesforceLoginPage';
import ConfigManager from '@config/ConfigManager';
const config = ConfigManager.getInstance();
import Logger from '@utils/Logger';
import BasePage from '@pages/BasePage';

let browser: Browser;
let page: Page;
let loginPage: LoginPage;
let dashboardPage: DashboardPage;
let salesforceLoginPage: SalesforceLoginPage;
let basePage: BasePage;

/**
 * Setup and Teardown Hooks
 */

Before(async function () {
  Logger.section('Starting Test');
  config.printConfig();
  
  browser = await chromium.launch({
    headless: config.isHeadless(),
    slowMo: config.getConfig().slowMo,
  });
  
  page = await browser.newPage({
    viewport: config.getViewport(),
  });
  
  loginPage = new LoginPage(page);
  dashboardPage = new DashboardPage(page);
  salesforceLoginPage = new SalesforceLoginPage(page);
  Logger.success('Browser and page initialized');
});

After(async function (scenario) {
  if (scenario.result?.status === 'FAILED') {
    Logger.error(`Test failed: ${scenario.pickle.name}`);
    const timestamp = new Date().getTime();
    await page.screenshot({ path: `./reports/screenshots/${scenario.pickle.name}-${timestamp}.png` });
  }
  
  await page.close();
  await browser.close();
  Logger.section('Test Completed');
});

/**
 * Common Steps
 */

Given('user is on the login page', async function () {
  Logger.info('Step: User is on the login page');
  await loginPage.navigateToLoginPage();
  const isDisplayed = await loginPage.isLoginFormDisplayed();
  expect(isDisplayed).toBe(true);
  Logger.success('Login form is displayed');
});

/**
 * Login Steps
 */

When('user enters username as {string}', async function (username: string) {
  Logger.info(`Step: User enters username: ${username}`);
  await loginPage.enterUsername(username);
});

When('user enters password as {string}', async function (password: string) {
  Logger.info('Step: User enters password');
  await loginPage.enterPassword(password);
});

When('user clicks the login button', async function () {
  Logger.info('Step: User clicks login button');
  await loginPage.clickLoginButton();
});

When('user logs in with username {string} and password {string}', async function (
  username: string,
  password: string
) {
  Logger.info('Step: User logs in with provided credentials');
  await loginPage.login(username, password);
});

When('user logs in with default credentials', async function () {
  Logger.info('Step: User logs in with default credentials');
  await loginPage.loginWithDefaultCredentials();
});

Then('user should see an error message', async function () {
  Logger.info('Step: User should see error message');
  await page.waitForTimeout(1000);
  const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
  expect(isErrorDisplayed).toBe(true);
  const errorMessage = await loginPage.getErrorMessage();
  Logger.success(`Error message displayed: ${errorMessage}`);
});

Then('user should see a success message', async function () {
  Logger.info('Step: User should see success message');
  await page.waitForTimeout(1000);
  const isSuccessDisplayed = await loginPage.isSuccessMessageDisplayed();
  expect(isSuccessDisplayed).toBe(true);
  const successMessage = await loginPage.getSuccessMessage();
  Logger.success(`Success message displayed: ${successMessage}`);
});

Then('error message should contain {string}', async function (expectedMessage: string) {
  Logger.info(`Step: Error message should contain: ${expectedMessage}`);
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain(expectedMessage);
  Logger.success('Error message contains expected text');
});

Then('user should be redirected to {string}', async function (urlPart: string) {
  Logger.info(`Step: User should be redirected to URL containing: ${urlPart}`);
  await page.waitForTimeout(1000);
  const currentURL = await loginPage.getCurrentURL();
  expect(currentURL).toContain(urlPart);
  Logger.success(`User redirected to: ${currentURL}`);
});

/**
 * Additional Steps
 */

When('user clears the login form', async function () {
  Logger.info('Step: User clears the login form');
  await loginPage.clearLoginForm();
  Logger.success('Login form cleared');
});

When('user checks the remember me checkbox', async function () {
  Logger.info('Step: User checks remember me checkbox');
  await loginPage.checkRememberMe();
});

When('user clicks the forgot password link', async function () {
  Logger.info('Step: User clicks forgot password link');
  await loginPage.clickForgotPasswordLink();
});

Then('login form should be displayed', async function () {
  Logger.info('Step: Login form should be displayed');
  const isDisplayed = await loginPage.isLoginFormDisplayed();
  expect(isDisplayed).toBe(true);
  Logger.success('Login form is displayed');
});

Then('page title should contain {string}', async function (expectedTitle: string) {
  Logger.info(`Step: Page title should contain: ${expectedTitle}`);
  const pageTitle = await loginPage.getPageTitle();
  expect(pageTitle).toContain(expectedTitle);
  Logger.success(`Page title contains: ${expectedTitle}`);
});

/**
 * Dashboard Steps
 */

Then('user should see the dashboard', async function () {
  Logger.info('Step: User should see the dashboard');
  const isDashboardLoaded = await dashboardPage.verifyDashboardLoaded();
  expect(isDashboardLoaded).toBe(true);
  Logger.success('Dashboard is displayed');
});

Then('dashboard should load successfully', async function () {
  Logger.info('Step: Dashboard should load successfully');
  await dashboardPage.waitForDashboardLoad();
  const isDashboardLoaded = await dashboardPage.verifyDashboardLoaded();
  expect(isDashboardLoaded).toBe(true);
  Logger.success('Dashboard loaded successfully');
});

Then('welcome message should be displayed', async function () {
  Logger.info('Step: Welcome message should be displayed');
  const welcomeMessage = await dashboardPage.getWelcomeMessage();
  expect(welcomeMessage).toBeTruthy();
  Logger.success(`Welcome message: ${welcomeMessage}`);
});

Then('user profile should be visible', async function () {
  Logger.info('Step: User profile should be visible');
  const userName = await dashboardPage.getUserName();
  expect(userName).toBeTruthy();
  Logger.success(`User profile visible: ${userName}`);
});

When('user clicks logout', async function () {
  Logger.info('Step: User clicks logout');
  await dashboardPage.logout();
  Logger.success('Logged out');
});

Then('user should be logged out', async function () {
  Logger.info('Step: User should be logged out');
  const isLoggedIn = await dashboardPage.isUserLoggedIn();
  expect(isLoggedIn).toBe(false);
  Logger.success('User logged out');
});

/**
 * Salesforce Login Steps
 */

Given('user is on the Salesforce login page', async function () {
  Logger.info('Step: User is on the Salesforce login page');
  await salesforceLoginPage.navigateToSalesforceLogin();
  const isPageLoaded = await salesforceLoginPage.verifyLoginPageLoaded();
  expect(isPageLoaded).toBe(true);
  Logger.success('Salesforce login page is displayed');
});

When('user enters Salesforce username as {string}', async function (username: string) {
  Logger.info(`Step: User enters Salesforce username: ${username}`);
  await salesforceLoginPage.enterUsername(username);
});

When('user enters Salesforce password as {string}', async function (password: string) {
  Logger.info('Step: User enters Salesforce password');
  await salesforceLoginPage.enterPassword(password);
});

When('user clicks Salesforce login button', async function () {
  Logger.info('Step: User clicks Salesforce login button');
  await salesforceLoginPage.clickLoginButton();
});

When('user logs in to Salesforce with default credentials', async function () {
  Logger.info('Step: User logs in to Salesforce with default credentials');
  await salesforceLoginPage.loginWithDefaultCredentials();
});

When('user clears Salesforce login form', async function () {
  Logger.info('Step: User clears Salesforce login form');
  await salesforceLoginPage.clearLoginForm();
  Logger.success('Salesforce login form cleared');
});

When('user checks Salesforce remember me checkbox', async function () {
  Logger.info('Step: User checks Salesforce remember me checkbox');
  await salesforceLoginPage.checkRememberMe();
  Logger.success('Salesforce remember me checkbox checked');
});

When('user clicks Salesforce forgot password link', async function () {
  Logger.info('Step: User clicks Salesforce forgot password link');
  await salesforceLoginPage.clickForgotPassword();
  Logger.success('Navigated to Salesforce password recovery');
});

Then('user should be logged in to Salesforce', async function () {
  Logger.info('Step: User should be logged in to Salesforce');
  await page.waitForTimeout(2000);
  const isLoggedIn = await salesforceLoginPage.isUserLoggedIn();
  expect(isLoggedIn).toBe(true);
  Logger.success('User is logged in to Salesforce');
});

Then('user should see Salesforce error message', async function () {
  Logger.info('Step: User should see Salesforce error message');
  await page.waitForTimeout(1000);
  const isErrorDisplayed = await salesforceLoginPage.isErrorMessageDisplayed();
  expect(isErrorDisplayed).toBe(true);
  const errorMessage = await salesforceLoginPage.getErrorMessage();
  Logger.success(`Salesforce error message displayed: ${errorMessage}`);
});

Then('user should see Salesforce {string} message', async function (messageType: string) {
  Logger.info(`Step: User should see Salesforce ${messageType} message`);
  await page.waitForTimeout(1000);
  
  if (messageType.toLowerCase() === 'error') {
    const isErrorDisplayed = await salesforceLoginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    Logger.success('Salesforce error message is displayed');
  } else if (messageType.toLowerCase() === 'success') {
    const isLoggedIn = await salesforceLoginPage.isUserLoggedIn();
    expect(isLoggedIn).toBe(true);
    Logger.success('Salesforce success (logged in) confirmed');
  }
});

Then('error message should contain {string}', async function (expectedText: string) {
  Logger.info(`Step: Error message should contain: ${expectedText}`);
  const errorMessage = await salesforceLoginPage.getErrorMessage();
  expect(errorMessage.toLowerCase()).toContain(expectedText.toLowerCase());
  Logger.success('Error message contains expected text');
});

Then('Salesforce home page should be displayed', async function () {
  Logger.info('Step: Salesforce home page should be displayed');
  const url = await salesforceLoginPage.getLoginPageURL();
  const isLoggedIn = url.includes('/home') || url.includes('/lightning');
  expect(isLoggedIn).toBe(true);
  Logger.success('Salesforce home page is displayed');
});

Then('user should be navigated to password recovery page', async function () {
  Logger.info('Step: User should be navigated to password recovery page');
  const url = await salesforceLoginPage.getLoginPageURL();
  expect(url).toContain('forgotpassword');
  Logger.success('User navigated to password recovery page');
});

Then('Salesforce username input should be visible', async function () {
  Logger.info('Step: Salesforce username input should be visible');
  const isVisible = await salesforceLoginPage.verifyElementVisible('input[id="username"]');
  expect(isVisible).toBe(true);
  Logger.success('Salesforce username input is visible');
});

Then('Salesforce password input should be visible', async function () {
  Logger.info('Step: Salesforce password input should be visible');
  const isVisible = await salesforceLoginPage.verifyElementVisible('input[id="password"]');
  expect(isVisible).toBe(true);
  Logger.success('Salesforce password input is visible');
});

Then('Salesforce login button should be visible', async function () {
  Logger.info('Step: Salesforce login button should be visible');
  const isVisible = await salesforceLoginPage.verifyElementVisible('input[id="Login"]');
  expect(isVisible).toBe(true);
  Logger.success('Salesforce login button is visible');
});

Then('Salesforce remember me checkbox should be visible', async function () {
  Logger.info('Step: Salesforce remember me checkbox should be visible');
  const isVisible = await salesforceLoginPage.verifyElementVisible('input[id="rememberUn"]');
  expect(isVisible).toBe(true);
  Logger.success('Salesforce remember me checkbox is visible');
});

Then('Salesforce forgot password link should be visible', async function () {
  Logger.info('Step: Salesforce forgot password link should be visible');
  const isVisible = await salesforceLoginPage.verifyElementVisible('a[href*="forgotpassword"]');
  expect(isVisible).toBe(true);
  Logger.success('Salesforce forgot password link is visible');
});

Then('remember me checkbox should remain checked', async function () {
  Logger.info('Step: Remember me checkbox should remain checked');
  const isChecked = await salesforceLoginPage.isRememberMeChecked();
  expect(isChecked).toBe(true);
  Logger.success('Remember me checkbox is still checked');
});

Then('Salesforce username field should be empty', async function () {
  Logger.info('Step: Salesforce username field should be empty');
  const value = await salesforceLoginPage.getUsernameValue();
  expect(value).toBe('');
  Logger.success('Salesforce username field is empty');
});

Then('Salesforce password field should be empty', async function () {
  Logger.info('Step: Salesforce password field should be empty');
  const value = await salesforceLoginPage.getPasswordValue();
  expect(value).toBe('');
  Logger.success('Salesforce password field is empty');
});

Then('user should be {string}', async function (status: string) {
  Logger.info(`Step: User should be ${status}`);
  const isLoggedIn = await salesforceLoginPage.isUserLoggedIn();
  
  if (status.toLowerCase().includes('logged in')) {
    expect(isLoggedIn).toBe(true);
    Logger.success('User is logged in');
  } else if (status.toLowerCase().includes('not logged in')) {
    expect(isLoggedIn).toBe(false);
    Logger.success('User is not logged in');
  }
});
