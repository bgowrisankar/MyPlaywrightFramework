import { Page } from '@playwright/test';
import BasePage from './BasePage';
import Logger from '@utils/Logger';

/**
 * Salesforce Login Page Object
 * Handles Salesforce sandbox login functionality
 * URL: https://test.salesforce.com
 */

export class SalesforceLoginPage extends BasePage {
  // Locators for Salesforce Login Page
  private readonly USERNAME_INPUT = 'input[id="username"]';
  private readonly PASSWORD_INPUT = 'input[id="password"]';
  private readonly LOGIN_BUTTON = 'input[id="Login"]';
  private readonly REMEMBER_ME_CHECKBOX = 'input[id="rememberUn"]';
  private readonly FORGOT_PASSWORD_LINK = 'a[href*="forgotpassword"]';
  private readonly ERROR_MESSAGE = 'div[id="error"], div.loginError';
  private readonly CUSTOM_DOMAIN_LINK = 'a[onclick*="customDomain"]';
  private readonly SANDBOX_LABEL = 'label:text-is("Log In to Sandbox")';

  // XPath alternatives (more robust selectors)
  private readonly USERNAME_XPATH = '//input[@id="username"]';
  private readonly PASSWORD_XPATH = '//input[@id="password"]';
  private readonly LOGIN_BUTTON_XPATH = '//input[@id="Login"]';
  private readonly ERROR_XPATH = '//div[@id="error"] | //div[@class="loginError"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to Salesforce login page
   */
  async navigateToSalesforceLogin(): Promise<void> {
    Logger.section('Navigating to Salesforce Login');
    await this.navigate('https://test.salesforce.com');
    await this.waitForPageLoad();
    Logger.success('Salesforce login page loaded');
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded(): Promise<boolean> {
    try {
      const usernameVisible = await this.verifyElementVisible(this.USERNAME_INPUT);
      const passwordVisible = await this.verifyElementVisible(this.PASSWORD_INPUT);
      const loginButtonVisible = await this.verifyElementVisible(this.LOGIN_BUTTON);
      
      const pageLoaded = usernameVisible && passwordVisible && loginButtonVisible;
      if (pageLoaded) {
        Logger.success('Salesforce login page verified');
      }
      return pageLoaded;
    } catch (error) {
      Logger.error('Failed to verify login page', error as Error);
      return false;
    }
  }

  /**
   * Enter username/email
   */
  async enterUsername(username: string): Promise<void> {
    Logger.info(`Entering username: ${username}`);
    await this.fillInput(this.USERNAME_INPUT, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    Logger.info('Entering password');
    await this.fillInput(this.PASSWORD_INPUT, password);
  }

  /**
   * Click Login button
   */
  async clickLoginButton(): Promise<void> {
    Logger.info('Clicking Login button');
    await this.clickElement(this.LOGIN_BUTTON);
    Logger.info('Waiting for page to load after login...');
    await this.page.waitForLoadState('networkidle', { timeout: 60000 });
  }

  /**
   * Perform complete login
   */
  async login(username: string, password: string): Promise<void> {
    Logger.section('Performing Salesforce Login');
    await this.navigateToSalesforceLogin();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
    Logger.success('Login completed');
  }

  /**
   * Login with default credentials from config
   */
  async loginWithDefaultCredentials(): Promise<void> {
    const username = this.config.getUsername();
    const password = this.config.getPassword();
    
    if (!username || !password) {
      Logger.warn('Default credentials not configured in .env');
      throw new Error('Credentials not configured. Please set UAT1_USERNAME and UAT1_PASSWORD in .env');
    }
    
    await this.login(username, password);
  }

  /**
   * Check Remember Me checkbox
   */
  async checkRememberMe(): Promise<void> {
    Logger.info('Checking Remember Me checkbox');
    const isChecked = await this.page.locator(this.REMEMBER_ME_CHECKBOX).isChecked();
    if (!isChecked) {
      await this.clickElement(this.REMEMBER_ME_CHECKBOX);
      Logger.success('Remember Me checked');
    }
  }

  /**
   * Uncheck Remember Me checkbox
   */
  async uncheckRememberMe(): Promise<void> {
    Logger.info('Unchecking Remember Me checkbox');
    const isChecked = await this.page.locator(this.REMEMBER_ME_CHECKBOX).isChecked();
    if (isChecked) {
      await this.clickElement(this.REMEMBER_ME_CHECKBOX);
      Logger.success('Remember Me unchecked');
    }
  }

  /**
   * Is Remember Me checked
   */
  async isRememberMeChecked(): Promise<boolean> {
    return this.page.locator(this.REMEMBER_ME_CHECKBOX).isChecked();
  }

  /**
   * Click Forgot Password link
   */
  async clickForgotPassword(): Promise<void> {
    Logger.info('Clicking Forgot Password link');
    await this.clickElement(this.FORGOT_PASSWORD_LINK);
    await this.waitForPageLoad();
    Logger.success('Navigated to password recovery');
  }

  /**
   * Click Use Custom Domain link
   */
  async clickUseCustomDomain(): Promise<void> {
    Logger.info('Clicking Use Custom Domain link');
    await this.clickElement(this.CUSTOM_DOMAIN_LINK);
    Logger.success('Custom domain dialog opened');
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    await this.waitForElement(this.ERROR_MESSAGE);
    const error = await this.getElementText(this.ERROR_MESSAGE);
    Logger.info(`Error message: ${error}`);
    return error;
  }

  /**
   * Is error message displayed
   */
  async isErrorMessageDisplayed(): Promise<boolean> {
    try {
      return await this.verifyElementVisible(this.ERROR_MESSAGE);
    } catch {
      return false;
    }
  }

  /**
   * Clear login form
   */
  async clearLoginForm(): Promise<void> {
    Logger.info('Clearing login form');
    await this.page.locator(this.USERNAME_INPUT).clear();
    await this.page.locator(this.PASSWORD_INPUT).clear();
    Logger.success('Login form cleared');
  }

  /**
   * Get username input value
   */
  async getUsernameValue(): Promise<string> {
    return this.getInputValue(this.USERNAME_INPUT);
  }

  /**
   * Get password input value
   */
  async getPasswordValue(): Promise<string> {
    return this.getInputValue(this.PASSWORD_INPUT);
  }

  /**
   * Verify sandbox checkbox is visible
   */
  async isSandboxLabelVisible(): Promise<boolean> {
    try {
      return await this.verifyElementVisible(this.SANDBOX_LABEL);
    } catch {
      return false;
    }
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return super.getPageTitle();
  }

  /**
   * Wait for login to complete (Salesforce dashboard loads)
   */
  async waitForLoginComplete(): Promise<void> {
    Logger.info('Waiting for login to complete...');
    // Wait for either dashboard or error message
    try {
      await this.page.waitForURL(/(\/home|\/lightning|\/error)/, { timeout: 60000 });
      Logger.success('Login completed');
    } catch (error) {
      Logger.error('Timeout waiting for login completion', error as Error);
      throw error;
    }
  }

  /**
   * Verify user is logged in
   */
  async isUserLoggedIn(): Promise<boolean> {
    try {
      const url = await this.getCurrentURL();
      const isLoggedIn = url.includes('/home') || url.includes('/lightning');
      Logger.info(`User logged in status: ${isLoggedIn}`);
      return isLoggedIn;
    } catch (error) {
      Logger.warn('Could not verify login status');
      return false;
    }
  }

  /**
   * Get current URL
   */
  async getLoginPageURL(): Promise<string> {
    const url = await this.getCurrentURL();
    Logger.info(`Current URL: ${url}`);
    return url;
  }
}

export default SalesforceLoginPage;
