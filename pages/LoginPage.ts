import { Page } from '@playwright/test';
import BasePage from './BasePage';
import Logger from '@utils/Logger';

/**
 * Login Page Object
 * Handles login functionality
 */

export class LoginPage extends BasePage {
  // Locators
  private readonly USERNAME_INPUT = 'input[type="email"]';
  private readonly PASSWORD_INPUT = 'input[type="password"]';
  private readonly LOGIN_BUTTON = 'button[type="submit"]';
  private readonly ERROR_MESSAGE = '.error-message, .alert-danger';
  private readonly SUCCESS_MESSAGE = '.success-message, .alert-success';
  private readonly REMEMBER_ME_CHECKBOX = 'input[type="checkbox"]';
  private readonly FORGOT_PASSWORD_LINK = 'a[href*="forgot"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.navigateToBaseURL();
    Logger.info('Navigated to Login Page');
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.fillInput(this.USERNAME_INPUT, username);
    Logger.info(`Entered username: ${username}`);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.fillInput(this.PASSWORD_INPUT, password);
    Logger.info(`Entered password`);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    await this.clickElement(this.LOGIN_BUTTON);
    Logger.info(`Clicked Login button`);
    await this.waitForPageLoad();
  }

  /**
   * Perform login
   */
  async login(username: string, password: string): Promise<void> {
    Logger.section('Performing Login');
    await this.navigateToLoginPage();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
    Logger.success('Login completed');
  }

  /**
   * Login with default credentials
   */
  async loginWithDefaultCredentials(): Promise<void> {
    const username = this.config.getUsername();
    const password = this.config.getPassword();
    await this.login(username, password);
  }

  /**
   * Check if login form is displayed
   */
  async isLoginFormDisplayed(): Promise<boolean> {
    const usernameVisible = await this.verifyElementVisible(this.USERNAME_INPUT);
    const passwordVisible = await this.verifyElementVisible(this.PASSWORD_INPUT);
    const loginButtonVisible = await this.verifyElementVisible(this.LOGIN_BUTTON);
    
    return usernameVisible && passwordVisible && loginButtonVisible;
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    await this.waitForElement(this.ERROR_MESSAGE);
    return this.getElementText(this.ERROR_MESSAGE);
  }

  /**
   * Get success message
   */
  async getSuccessMessage(): Promise<string> {
    await this.waitForElement(this.SUCCESS_MESSAGE);
    return this.getElementText(this.SUCCESS_MESSAGE);
  }

  /**
   * Is error message displayed
   */
  async isErrorMessageDisplayed(): Promise<boolean> {
    return this.verifyElementVisible(this.ERROR_MESSAGE);
  }

  /**
   * Is success message displayed
   */
  async isSuccessMessageDisplayed(): Promise<boolean> {
    return this.verifyElementVisible(this.SUCCESS_MESSAGE);
  }

  /**
   * Check remember me checkbox
   */
  async checkRememberMe(): Promise<void> {
    await this.clickElement(this.REMEMBER_ME_CHECKBOX);
    Logger.info('Checked Remember Me');
  }

  /**
   * Click forgot password link
   */
  async clickForgotPasswordLink(): Promise<void> {
    await this.clickElement(this.FORGOT_PASSWORD_LINK);
    Logger.info('Clicked Forgot Password link');
    await this.waitForPageLoad();
  }

  /**
   * Clear login form
   */
  async clearLoginForm(): Promise<void> {
    await this.page.locator(this.USERNAME_INPUT).clear();
    await this.page.locator(this.PASSWORD_INPUT).clear();
    Logger.info('Cleared login form');
  }

  /**
   * Verify page loaded
   */
  async verifyPageLoaded(): Promise<boolean> {
    return this.isLoginFormDisplayed();
  }
}

export default LoginPage;
