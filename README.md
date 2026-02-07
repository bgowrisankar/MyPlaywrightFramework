# Playwright BDD Automation Testing Framework

A comprehensive end-to-end test automation framework built with Playwright, Cucumber (BDD), TypeScript, and the Page Object Model pattern.

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [Page Object Model](#page-object-model)
- [Utilities and Helpers](#utilities-and-helpers)
- [Reports](#reports)
- [Environment Management](#environment-management)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## ✨ Features

- **Playwright**: Latest stable version for cross-browser testing (Chrome, Firefox, Safari)
- **Cucumber (BDD)**: Gherkin syntax for readable feature files
- **TypeScript**: Full type safety and IDE support
- **Page Object Model**: Maintainable and scalable test structure
- **Environment Support**: Easy switching between dev, uat1, and pvt environments
- **Custom Reporters**: HTML and Allure reporting support
- **Reusable Helpers**: ActionHelper, WaitHelper, Logger utilities
- **Configuration Management**: Centralized config with environment variables
- **Parallel Execution**: Run tests in parallel across browsers
- **Mobile Testing**: Built-in mobile viewport support

## 📦 Prerequisites

- **Node.js**: v16 or higher
- **npm**: v8 or higher
- **macOS/Linux/Windows**: Cross-platform support
- **Visual Studio Code**: Recommended editor

## 📁 Project Structure

```
Playwright_Automation/
├── features/                    # Gherkin feature files
│   └── login.feature           # Example feature file
├── step-definitions/           # Cucumber step implementations
│   └── steps.ts                # Login steps
├── pages/                      # Page Object Models
│   ├── BasePage.ts             # Base page class with common methods
│   └── LoginPage.ts            # Login page object
├── utils/                      # Utility and helper classes
│   ├── Logger.ts               # Colored console logger
│   ├── ActionHelper.ts         # Common web actions
│   └── WaitHelper.ts           # Wait and synchronization utilities
├── config/                     # Configuration files
│   └── ConfigManager.ts        # Environment-based config manager
├── tests/                      # Playwright test files
│   └── login.spec.ts           # Example Playwright test
├── reports/                    # Test reports directory
├── test-results/               # Test execution results
├── playwright-report/          # HTML report output
├── playwright.config.ts        # Playwright configuration
├── cucumber.js                 # Cucumber configuration
├── tsconfig.json              # TypeScript configuration
├── .env                       # Environment variables
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## 🚀 Installation

### Step 1: Clone or Download the Project

```bash
cd Playwright_Automation
```

### Step 2: Install Dependencies

Using npm:
```bash
npm install
```

This will install all required dependencies:
- Playwright
- Cucumber
- TypeScript
- ts-node
- dotenv
- Reporters (HTML, Allure)

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

### Step 4: Verify Installation

```bash
npm run lint
```

## ⚙️ Configuration

### 1. Environment Variables (.env)

The `.env` file contains all configuration settings:

```env
# General Settings
ENVIRONMENT=dev                    # dev, uat1, or pvt
HEADLESS=true                     # true for headless mode
SLOW_MO=0                         # Slow down actions (ms)
TIMEOUT=30000                     # Action timeout (ms)
RETRIES=1                         # Retry failed tests
BROWSER=chromium                  # Browser type

# Environment-Specific URLs
DEV_BASE_URL=https://dev.example.com
UAT1_BASE_URL=https://uat1.example.com
PVT_BASE_URL=https://pvt.example.com

# Credentials
DEV_USERNAME=dev_user
DEV_PASSWORD=dev_password
UAT1_USERNAME=uat_user
UAT1_PASSWORD=uat_password
PVT_USERNAME=pvt_user
PVT_PASSWORD=pvt_password

# Viewport Settings
VIEWPORT_WIDTH=1280
VIEWPORT_HEIGHT=720
```

### 2. Playwright Configuration (playwright.config.ts)

Supports multiple browsers and configurations:
- Chromium, Firefox, Safari
- Mobile Chrome, Mobile Safari
- Configurable timeouts and retries

### 3. TypeScript Configuration (tsconfig.json)

Path aliases for cleaner imports:
- `@pages/*` → pages/
- `@steps/*` → step-definitions/
- `@utils/*` → utils/
- `@config/*` → config/

## 🧪 Running Tests

### Playwright Tests

```bash
# Run all tests
npm test

# Run specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run tests in headed mode
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests in UI mode
npm run test:ui

# Run single test
npm run test:single "test name"

# Run from specific file
npm run test:file tests/login.spec.ts
```

### Cucumber Tests

```bash
# Run all cucumber tests
npm run cucumber:all

# Run tests by environment
npm run cucumber:dev
npm run cucumber:uat
npm run cucumber:pvt

# Run tests by tag
npm run cucumber:smoke
npm run cucumber:regression

# Run specific tags
npm run test:tag "@smoke and @login"
```

### Parallel Execution

```bash
# Playwright runs tests in parallel by default
npm test

# Customize workers in playwright.config.ts
```

## 📝 Writing Tests

### Feature Files (Gherkin)

Create feature files in `features/` directory:

```gherkin
Feature: User Login
  Scenario: Successful login
    Given user is on the login page
    When user enters username as "user@example.com"
    And user enters password as "password123"
    And user clicks the login button
    Then user should see a success message
```

### Step Definitions

Add steps to `step-definitions/steps.ts`:

```typescript
Given('user is on the login page', async function () {
  await loginPage.navigateToLoginPage();
  const isDisplayed = await loginPage.isLoginFormDisplayed();
  expect(isDisplayed).toBe(true);
});
```

### Playwright Tests

Create test files in `tests/` directory:

```typescript
import { test, expect } from '@playwright/test';
import LoginPage from '@pages/LoginPage';

test('successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login('user@example.com', 'password123');
  
  const isSuccess = await loginPage.isSuccessMessageDisplayed();
  expect(isSuccess).toBe(true);
});
```

## 🏗️ Page Object Model

### BasePage (Base Class)

Contains common methods available to all page objects:

```typescript
abstract class BasePage {
  async navigate(url: string)
  async getCurrentURL(): string
  async getPageTitle(): string
  async reloadPage()
  async executeScript<T>(script: string)
  // ... more methods
}
```

### Creating New Page Objects

```typescript
import BasePage from './BasePage';

export class DashboardPage extends BasePage {
  private readonly WELCOME_MESSAGE = '.welcome';
  
  constructor(page: Page) {
    super(page);
  }
  
  async getWelcomeMessage(): Promise<string> {
    return this.getElementText(this.WELCOME_MESSAGE);
  }
}
```

## 🛠️ Utilities and Helpers

### Logger Utility

Colored console logging with timestamps:

```typescript
import Logger from '@utils/Logger';

Logger.info('Information message');
Logger.debug('Debug message');
Logger.warn('Warning message');
Logger.error('Error message', error);
Logger.success('Success message');
Logger.section('Section Title');
```

### ActionHelper

Common web element interactions:

```typescript
import ActionHelper from '@utils/ActionHelper';

await ActionHelper.click(page, 'button[type="submit"]');
await ActionHelper.fill(page, 'input[type="email"]', 'user@example.com');
await ActionHelper.getText(page, '.message');
await ActionHelper.selectOption(page, 'select', 'option-value');
await ActionHelper.hover(page, 'element');
await ActionHelper.takeScreenshot(page, 'screenshot-name');
```

### WaitHelper

Synchronization and waiting utilities:

```typescript
import WaitHelper from '@utils/WaitHelper';

await WaitHelper.waitForElementVisible(page, 'selector');
await WaitHelper.waitForElementHidden(page, 'selector');
await WaitHelper.waitForElementEnabled(page, 'selector');
await WaitHelper.waitForURL(page, /dashboard/);
await WaitHelper.sleep(1000);
await WaitHelper.retry(async () => { ... }, 3, 1000);
```

### ConfigManager

Centralized configuration management:

```typescript
import ConfigManager from '@config/ConfigManager';

const baseURL = ConfigManager.getBaseUrl();
const username = ConfigManager.getUsername();
const environment = ConfigManager.getEnvironment();
const timeout = ConfigManager.getTimeout();

ConfigManager.printConfig(); // Print current config
```

## 📊 Reports

### HTML Report

Generate after test run:

```bash
npm run test:report
```

Opens interactive HTML report showing:
- Test results
- Execution timeline
- Screenshots
- Videos
- Error details

### Allure Report

Allure reporter is integrated for advanced reporting:

Test reports are saved in:
- `test-results/results.json`
- `test-results/junit.xml`
- `playwright-report/` (HTML)

## 🌍 Environment Management

### Switching Environments

Set the `ENVIRONMENT` variable before running tests:

```bash
# Dev environment
ENVIRONMENT=dev npm test

# UAT environment
ENVIRONMENT=uat1 npm test

# Production environment
ENVIRONMENT=pvt npm test
```

### Environment-Specific Credentials

Each environment has its own credentials configured in `.env`:

```bash
# Login with dev credentials
ENVIRONMENT=dev npm run cucumber:dev

# Login with uat credentials
ENVIRONMENT=uat1 npm run cucumber:uat
```

## 📌 Best Practices

### 1. Page Object Model

- Keep page objects focused on single page
- Use clear, descriptive locator names
- Encapsulate element interaction logic
- Extend BasePage for common functionality

### 2. Test Data

- Use `.env` file for credentials and URLs
- Use Scenario Outline for data-driven tests
- Avoid hardcoded values in step definitions

### 3. Wait Strategies

- Use explicit waits (WaitHelper)
- Avoid `sleep()` unless necessary
- Wait for network idle after navigation
- Use appropriate timeouts

### 4. Logging and Reporting

- Use Logger for meaningful log messages
- Take screenshots on failures
- Include test context in error messages
- Use tags for test categorization

### 5. Code Organization

- One scenario per feature file section
- Reusable step definitions
- DRY (Don't Repeat Yourself) principle
- Clear naming conventions

### 6. Tagging Strategy

```gherkin
@smoke            # Critical tests
@regression       # Full regression suite
@dev              # Dev environment only
@uat1             # UAT environment only
@pvt              # Production environment only
@skip             # Skip these tests
@dev-only         # Skip in production
```

## 🐛 Troubleshooting

### Issue: Tests timeout

**Solution**: Increase timeout in `.env`
```env
TIMEOUT=60000
```

### Issue: Element not found

**Solution**: Verify selector and use explicit wait
```typescript
await WaitHelper.waitForElementVisible(page, 'selector', 5000);
```

### Issue: Browser not installed

**Solution**: Install browsers
```bash
npx playwright install
```

### Issue: TypeScript errors

**Solution**: Compile and check
```bash
npm run lint
```

### Issue: Tests fail in CI/CD

**Solution**: 
- Set `HEADLESS=true` and `SLOW_MO=0` in CI
- Use `workers=1` for stable results
- Check network connectivity

### Issue: Port already in use

**Solution**: Kill process or change port
```bash
lsof -i :3000
kill -9 <PID>
```

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Cucumber Documentation](https://cucumber.io)
- [BDD Best Practices](https://cucumber.io/docs/bdd/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 🤝 Contributing

1. Create new feature files for new functionality
2. Follow naming conventions
3. Add corresponding page objects
4. Include both Cucumber and Playwright tests
5. Update this README for new features

## 📄 License

MIT

## ✉️ Support

For issues or questions:
1. Check Troubleshooting section
2. Review test logs in `test-results/`
3. Check browser console in screenshots
4. Verify environment configuration

---

**Last Updated**: February 2026
**Framework Version**: 1.0.0
