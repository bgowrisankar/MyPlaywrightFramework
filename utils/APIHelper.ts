import { Page, Response } from '@playwright/test';
import Logger from './Logger';

/**
 * API Request Helper
 * For handling API calls and responses
 */

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  data?: Record<string, any>;
  timeout?: number;
}

export class APIHelper {
  /**
   * Make API request
   */
  static async makeRequest(
    page: Page,
    url: string,
    options: RequestOptions = {}
  ): Promise<Response> {
    const method = options.method || 'GET';
    const headers = options.headers || { 'Content-Type': 'application/json' };
    
    Logger.info(`Making ${method} request to: ${url}`);
    
    const response = await page.request.fetch(url, {
      method,
      headers,
      data: options.data,
    });
    
    Logger.info(`Response status: ${response.status()}`);
    return response;
  }

  /**
   * GET request
   */
  static async get(page: Page, url: string, options?: RequestOptions): Promise<Response> {
    return this.makeRequest(page, url, { ...options, method: 'GET' });
  }

  /**
   * POST request
   */
  static async post(
    page: Page,
    url: string,
    data: Record<string, any>,
    options?: RequestOptions
  ): Promise<Response> {
    return this.makeRequest(page, url, { ...options, method: 'POST', data });
  }

  /**
   * PUT request
   */
  static async put(
    page: Page,
    url: string,
    data: Record<string, any>,
    options?: RequestOptions
  ): Promise<Response> {
    return this.makeRequest(page, url, { ...options, method: 'PUT', data });
  }

  /**
   * DELETE request
   */
  static async delete(page: Page, url: string, options?: RequestOptions): Promise<Response> {
    return this.makeRequest(page, url, { ...options, method: 'DELETE' });
  }

  /**
   * Get response body as JSON
   */
  static async getJSON(response: Response): Promise<Record<string, any>> {
    const json = await response.json();
    Logger.info('Response JSON parsed');
    return json;
  }

  /**
   * Get response body as text
   */
  static async getText(response: Response): Promise<string> {
    const text = await response.text();
    Logger.info('Response text retrieved');
    return text;
  }

  /**
   * Check response status
   */
  static getStatus(response: Response): number {
    return response.status();
  }

  /**
   * Check if response is OK
   */
  static isOk(response: Response): boolean {
    return response.ok();
  }
}

export default APIHelper;
