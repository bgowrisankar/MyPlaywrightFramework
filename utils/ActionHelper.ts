import { Page, Locator } from '@playwright/test';
import Logger from './Logger';
import WaitHelper from './WaitHelper';

/**
 * Action Helpers
 * Common actions performed on web elements
 */

export class ActionHelper {
  /**
   * Click an element
   */
  static async click(
    page: Page | Locator,
    selector: string | Locator,
    options?: { force?: boolean; timeout?: number }
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.click({
      force: options?.force,
      timeout: options?.timeout,
    });
    Logger.info(`Clicked element: ${selector}`);
  }

  /**
   * Fill/Type text into an input field
   */
  static async fill(
    page: Page | Locator,
    selector: string | Locator,
    text: string,
    options?: { timeout?: number }
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.fill(text, { timeout: options?.timeout });
    Logger.info(`Filled text in element: ${selector}`);
  }

  /**
   * Type text with delay (key by key)
   */
  static async type(
    page: Page | Locator,
    selector: string | Locator,
    text: string,
    options?: { delay?: number; timeout?: number }
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.type(text, {
      delay: options?.delay,
      timeout: options?.timeout,
    });
    Logger.info(`Typed text in element: ${selector}`);
  }

  /**
   * Clear/Empty an input field
   */
  static async clear(
    page: Page | Locator,
    selector: string | Locator,
    options?: { timeout?: number }
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.clear({ timeout: options?.timeout });
    Logger.info(`Cleared element: ${selector}`);
  }

  /**
   * Double click an element
   */
  static async doubleClick(
    page: Page | Locator,
    selector: string | Locator,
    options?: { timeout?: number }
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.dblclick({ timeout: options?.timeout });
    Logger.info(`Double clicked element: ${selector}`);
  }

  /**
   * Right click (context menu) an element
   */
  static async rightClick(
    page: Page | Locator,
    selector: string | Locator,
    options?: { timeout?: number }
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.click({ button: 'right', timeout: options?.timeout });
    Logger.info(`Right clicked element: ${selector}`);
  }

  /**
   * Hover over an element
   */
  static async hover(
    page: Page | Locator,
    selector: string | Locator,
    options?: { timeout?: number }
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.hover({ timeout: options?.timeout });
    Logger.info(`Hovered over element: ${selector}`);
  }

  /**
   * Select an option from dropdown
   */
  static async selectOption(
    page: Page | Locator,
    selector: string | Locator,
    value: string,
    options?: { timeout?: number }
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.selectOption(value, { timeout: options?.timeout });
    Logger.info(`Selected option '${value}' from element: ${selector}`);
  }

  /**
   * Get text from an element
   */
  static async getText(
    page: Page | Locator,
    selector: string | Locator,
    options?: { timeout?: number }
  ): Promise<string> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    const text = await locator.textContent({ timeout: options?.timeout });
    Logger.info(`Got text from element: ${selector}`);
    return text || '';
  }

  /**
   * Get input value
   */
  static async getValue(
    page: Page | Locator,
    selector: string | Locator,
    options?: { timeout?: number }
  ): Promise<string> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    const value = await locator.inputValue({ timeout: options?.timeout });
    Logger.info(`Got value from element: ${selector}`);
    return value;
  }

  /**
   * Get attribute value
   */
  static async getAttribute(
    page: Page | Locator,
    selector: string | Locator,
    attributeName: string,
    options?: { timeout?: number }
  ): Promise<string | null> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    const value = await locator.getAttribute(attributeName, { timeout: options?.timeout });
    Logger.info(`Got attribute '${attributeName}' from element: ${selector}`);
    return value;
  }

  /**
   * Check if element is visible
   */
  static async isVisible(
    page: Page | Locator,
    selector: string | Locator
  ): Promise<boolean> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    const visible = await locator.isVisible();
    Logger.info(`Element visible status: ${visible}`);
    return visible;
  }

  /**
   * Check if element is enabled
   */
  static async isEnabled(
    page: Page | Locator,
    selector: string | Locator
  ): Promise<boolean> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    const enabled = await locator.isEnabled();
    Logger.info(`Element enabled status: ${enabled}`);
    return enabled;
  }

  /**
   * Get count of elements matching selector
   */
  static async getCount(
    page: Page,
    selector: string
  ): Promise<number> {
    const count = await page.locator(selector).count();
    Logger.info(`Element count: ${count}`);
    return count;
  }

  /**
   * Scroll element into view
   */
  static async scrollIntoView(
    page: Page | Locator,
    selector: string | Locator
  ): Promise<void> {
    const locator = typeof selector === 'string' ? page.locator(selector) : selector;
    await locator.scrollIntoViewIfNeeded();
    Logger.info(`Scrolled element into view: ${selector}`);
  }

  /**
   * Take screenshot
   */
  static async takeScreenshot(
    page: Page,
    filename: string
  ): Promise<Buffer> {
    const screenshot = await page.screenshot({ path: `./screenshots/${filename}.png` });
    Logger.success(`Screenshot saved: ${filename}`);
    return screenshot;
  }
}

export default ActionHelper;
