import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

/**
 * Configuration Manager
 * Handles environment-based configuration
 */

export interface ConfigOptions {
  baseUrl: string;
  environment: string;
  headless: boolean;
  slowMo: number;
  timeout: number;
  retries: number;
  browser: string;
  username: string;
  password: string;
  viewportWidth: number;
  viewportHeight: number;
}

class ConfigManager {
  private static instance: ConfigManager;
  private config: ConfigOptions;

  private constructor() {
    const environment = (process.env.ENVIRONMENT || 'dev').toLowerCase();
    
    this.config = {
      baseUrl: this.getEnvironmentUrl(environment),
      environment: environment,
      headless: process.env.HEADLESS !== 'false',
      slowMo: parseInt(process.env.SLOW_MO || '0'),
      timeout: parseInt(process.env.TIMEOUT || '30000'),
      retries: parseInt(process.env.RETRIES || '1'),
      browser: process.env.BROWSER || 'chromium',
      username: this.getEnvironmentCredential(environment, 'USERNAME'),
      password: this.getEnvironmentCredential(environment, 'PASSWORD'),
      viewportWidth: parseInt(process.env.VIEWPORT_WIDTH || '1280'),
      viewportHeight: parseInt(process.env.VIEWPORT_HEIGHT || '720'),
    };
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  getConfig(): ConfigOptions {
    return this.config;
  }

  getBaseUrl(): string {
    return this.config.baseUrl;
  }

  getEnvironment(): string {
    return this.config.environment;
  }

  getUsername(): string {
    return this.config.username;
  }

  getPassword(): string {
    return this.config.password;
  }

  getTimeout(): number {
    return this.config.timeout;
  }

  isHeadless(): boolean {
    return this.config.headless;
  }

  getBrowser(): string {
    return this.config.browser;
  }

  getViewport() {
    return {
      width: this.config.viewportWidth,
      height: this.config.viewportHeight,
    };
  }

  private getEnvironmentUrl(environment: string): string {
    const envKey = `${environment.toUpperCase()}_BASE_URL`;
    return process.env[envKey] || process.env.BASE_URL || 'https://example.com';
  }

  private getEnvironmentCredential(environment: string, credentialType: string): string {
    const envKey = `${environment.toUpperCase()}_${credentialType}`;
    return process.env[envKey] || '';
  }

  printConfig(): void {
    console.log('\n========== Configuration ==========');
    console.log(`Environment: ${this.config.environment}`);
    console.log(`Base URL: ${this.config.baseUrl}`);
    console.log(`Browser: ${this.config.browser}`);
    console.log(`Headless: ${this.config.headless}`);
    console.log(`Timeout: ${this.config.timeout}ms`);
    console.log(`Viewport: ${this.config.viewportWidth}x${this.config.viewportHeight}`);
    console.log('====================================\n');
  }
}

export default ConfigManager;
