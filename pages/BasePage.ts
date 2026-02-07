import { Page } from '@playwright/test';
import Logger from '@utils/Logger';
import ActionHelper from '@utils/ActionHelper';
import WaitHelper from '@utils/WaitHelper';
import ConfigManager from '@config/ConfigManager';

/**
 * Base Page Object Model
 * Contains common methods for all page objects
 */

export abstract class BasePage {
  protected page: Page;
  protected config: ReturnType<typeof ConfigManager.getInstance>;

  constructor(page: Page) {
    this.page = page;
    this.config = ConfigManager.getInstance();
  }

  /**
   * Navigate to a specific URL
   */
  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
    Logger.info(`Navigated to: ${url}`);
    await WaitHelper.waitForNavigation(this.page);
  }

  /**
   * Navigate to base URL
   */
  async navigateToBaseURL(): Promise<void> {
    const baseURL = this.config.getBaseUrl();
    await this.navigate(baseURL);
  }


  /**
   * Get current URL
   */
  async getCurrentURL(): Promise<string> {
    const url = this.page.url();
    Logger.info(`Current URL: ${url}`);
    return url;
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    const title = await this.page.title();
    Logger.info(`Page title: ${title}`);
    return title;
  }

  /**
   * Reload page
   */
  async reloadPage(): Promise<void> {
    await this.page.reload();
    Logger.info(`Page reloaded`);
    await WaitHelper.waitForNavigation(this.page);
  }

  /**
   * Go back
   */
  async goBack(): Promise<void> {
    await this.page.goBack();
    Logger.info(`Navigated back`);
    await WaitHelper.waitForNavigation(this.page);
  }

  /**
   * Go forward
   */
  async goForward(): Promise<void> {
    await this.page.goForward();
    Logger.info(`Navigated forward`);
    await WaitHelper.waitForNavigation(this.page);
  }

  /**
   * Close current page
   */
  async closePage(): Promise<void> {
    await this.page.close();
    Logger.info(`Page closed`);
  }

  /**
   * Get page content
   */
  async getPageContent(): Promise<string> {
    const content = await this.page.content();
    return content;
  }

  /**
   * Execute JavaScript
   */
  async executeScript<T = any>(script: string, ...args: any[]): Promise<T> {
    const result = await this.page.evaluate(script, ...args);
    Logger.info(`Script executed`);
    return result as T;
  }

  /**
   * Wait for page load
   */
  async waitForPageLoad(): Promise<void> {
    await WaitHelper.waitForNavigation(this.page);
  }

  /**
   * Verify element is visible
   */
  async verifyElementVisible(selector: string): Promise<boolean> {
    return ActionHelper.isVisible(this.page, selector);
  }

  /**
   * Verify element is enabled
   */
  protected async verifyElementEnabled(selector: string): Promise<boolean> {
    return ActionHelper.isEnabled(this.page, selector);
  }

  /**
   * Click element
   */
  protected async clickElement(selector: string, options?: any): Promise<void> {
    await ActionHelper.click(this.page, selector, options);
  }

  /**
   * Fill text input
   */
  protected async fillInput(selector: string, text: string, options?: any): Promise<void> {
    await ActionHelper.fill(this.page, selector, text, options);
  }

  /**
   * Type text
   */
  protected async typeText(selector: string, text: string, options?: any): Promise<void> {
    await ActionHelper.type(this.page, selector, text, options);
  }

  /**
   * Get text from element
   */
  protected async getElementText(selector: string): Promise<string> {
    return ActionHelper.getText(this.page, selector);
  }

  /**
   * Get input value
   */
  protected async getInputValue(selector: string): Promise<string> {
    return ActionHelper.getValue(this.page, selector);
  }

  /**
   * Wait for element to be visible
   */
  protected async waitForElement(selector: string, timeoutMs?: number): Promise<void> {
    await WaitHelper.waitForElementVisible(this.page, selector, timeoutMs);
  }
}

export default BasePage;
