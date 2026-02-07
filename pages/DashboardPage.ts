import { Page } from '@playwright/test';
import BasePage from './BasePage';
import Logger from '@utils/Logger';

/**
 * Dashboard Page Object
 * Handles dashboard functionality after login
 */

export class DashboardPage extends BasePage {
  // Locators
  private readonly USER_PROFILE = '.user-profile, [data-testid="user-profile"]';
  private readonly LOGOUT_BUTTON = 'button[aria-label="Logout"], a[href*="logout"]';
  private readonly WELCOME_MESSAGE = '.welcome-message, h1';
  private readonly SIDEBAR_MENU = 'nav[role="navigation"], aside';
  private readonly MAIN_CONTENT = 'main, [role="main"]';
  private readonly USER_NAME = '.user-name, [data-testid="user-name"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify user is on dashboard
   */
  async verifyDashboardLoaded(): Promise<boolean> {
    try {
      const mainContentVisible = await this.verifyElementVisible(this.MAIN_CONTENT);
      const userProfileVisible = await this.verifyElementVisible(this.USER_PROFILE);
      return mainContentVisible && userProfileVisible;
    } catch (error) {
      Logger.error('Failed to verify dashboard', error as Error);
      return false;
    }
  }

  /**
   * Get welcome message
   */
  async getWelcomeMessage(): Promise<string> {
    await this.waitForElement(this.WELCOME_MESSAGE);
    return this.getElementText(this.WELCOME_MESSAGE);
  }

  /**
   * Get user name displayed on dashboard
   */
  async getUserName(): Promise<string> {
    await this.waitForElement(this.USER_NAME);
    return this.getElementText(this.USER_NAME);
  }

  /**
   * Click user profile
   */
  async clickUserProfile(): Promise<void> {
    await this.clickElement(this.USER_PROFILE);
    Logger.info('Clicked user profile');
  }

  /**
   * Click logout button
   */
  async logout(): Promise<void> {
    Logger.section('Performing Logout');
    await this.clickUserProfile();
    await this.clickElement(this.LOGOUT_BUTTON);
    Logger.info('Clicked logout button');
    await this.waitForPageLoad();
    Logger.success('Logged out successfully');
  }

  /**
   * Is sidebar visible
   */
  async isSidebarVisible(): Promise<boolean> {
    return this.verifyElementVisible(this.SIDEBAR_MENU);
  }

  /**
   * Verify user is logged in
   */
  async isUserLoggedIn(): Promise<boolean> {
    try {
      return await this.verifyDashboardLoaded();
    } catch (error) {
      Logger.warn('User not logged in');
      return false;
    }
  }

  /**
   * Navigate to menu item
   */
  async navigateToMenuItem(menuText: string): Promise<void> {
    const menuItem = `a:has-text("${menuText}"), button:has-text("${menuText}")`;
    await this.clickElement(menuItem);
    Logger.info(`Navigated to: ${menuText}`);
    await this.waitForPageLoad();
  }

  /**
   * Get all menu items
   */
  async getMenuItems(): Promise<string[]> {
    const count = await this.page.locator('nav a, nav button').count();
    const items: string[] = [];
    
    for (let i = 0; i < count; i++) {
      const text = await this.page.locator('nav a, nav button').nth(i).textContent();
      if (text) items.push(text.trim());
    }
    
    Logger.info(`Found ${items.length} menu items`);
    return items;
  }

  /**
   * Is logout button visible
   */
  async isLogoutButtonVisible(): Promise<boolean> {
    return this.verifyElementVisible(this.LOGOUT_BUTTON);
  }

  /**
   * Wait for dashboard to fully load
   */
  async waitForDashboardLoad(): Promise<void> {
    await this.waitForElement(this.MAIN_CONTENT);
    await this.waitForElement(this.USER_PROFILE);
    Logger.success('Dashboard fully loaded');
  }
}

export default DashboardPage;
