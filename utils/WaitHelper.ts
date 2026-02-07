import { Page, Locator, expect } from '@playwright/test';
import Logger from './Logger';

/**
 * Wait Utilities
 * Helper functions for waiting and synchronization
 */

export class WaitHelper {
  /**
   * Wait for element to be visible
   */
  static async waitForElementVisible(
    page: Page | Locator,
    selector: string | Locator,
    timeoutMs?: number
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.waitFor({ state: 'visible', timeout: timeoutMs });
    Logger.success(`Element visible: ${selector}`);
  }

  /**
   * Wait for element to be hidden
   */
  static async waitForElementHidden(
    page: Page | Locator,
    selector: string | Locator,
    timeoutMs?: number
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.waitFor({ state: 'hidden', timeout: timeoutMs });
    Logger.success(`Element hidden: ${selector}`);
  }

  /**
   * Wait for element to be enabled
   */
  static async waitForElementEnabled(
    page: Page | Locator,
    selector: string | Locator,
    timeoutMs?: number
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await expect(locator).toBeEnabled({ timeout: timeoutMs });
    Logger.success(`Element enabled: ${selector}`);
  }

  /**
   * Wait for URL to match
   */
  static async waitForURL(
    page: Page,
    urlPattern: string | RegExp,
    timeoutMs?: number
  ): Promise<void> {
    await page.waitForURL(urlPattern, { timeout: timeoutMs });
    Logger.success(`URL matched: ${urlPattern}`);
  }

  /**
   * Wait for navigation
   */
  static async waitForNavigation(page: Page): Promise<void> {
    await page.waitForLoadState('networkidle');
    Logger.success(`Page navigation completed`);
  }

  /**
   * Wait for timeout
   */
  static async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Retry a function with exponential backoff
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000
  ): Promise<T> {
    let lastError: Error | undefined;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        Logger.debug(`Attempt ${attempt}/${maxAttempts}`);
        return await fn();
      } catch (error) {
        lastError = error as Error;
        if (attempt < maxAttempts) {
          const delay = delayMs * Math.pow(2, attempt - 1);
          Logger.warn(`Attempt ${attempt} failed, retrying in ${delay}ms...`);
          await this.sleep(delay);
        }
      }
    }

    throw new Error(
      `Failed after ${maxAttempts} attempts. Last error: ${lastError?.message}`
    );
  }
}

export default WaitHelper;
