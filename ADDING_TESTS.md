# Adding New Tests Guide

This guide explains how to add new tests to the framework following BDD and Page Object Model patterns.

## 1. Create a Feature File

Feature files should be in `features/` directory and end with `.feature`.

**File: `features/my-feature.feature`**

```gherkin
Feature: My Feature Name
  As a [role]
  I want to [action]
  So that [benefit]

  Background:
    Given user is on some page

  @smoke @my-feature
  Scenario: Descriptive scenario name
    When user performs action
    Then user should see result
    And another assertion

  @regression @my-feature
  Scenario Outline: Parameterized scenario
    Given user has data "<data>"
    When user performs action with "<input>"
    Then user should see "<result>"

    Examples:
      | data  | input | result  |
      | test1 | abc   | success |
      | test2 | xyz   | failed  |
```

### Tagging Guidelines

```gherkin
@smoke           # Critical functionality tests
@regression      # Full test suite
@functional      # Feature testing
@security        # Security related
@performance     # Performance related
@accessibility   # Accessibility testing
@data-driven     # Data-driven tests
@dev             # Dev environment only
@uat1            # UAT environment only
@pvt             # Production environment only
@skip            # Skip this test
@dev-only        # Skip in production
@wip             # Work in progress
@bug-xyz         # Bug fix verification
```

## 2. Create a Page Object

Create page objects in `pages/` directory for each page/component.

**File: `pages/MyPage.ts`**

```typescript
import { Page } from '@playwright/test';
import BasePage from './BasePage';
import Logger from '@utils/Logger';

export class MyPage extends BasePage {
  // Locators
  private readonly ELEMENT_NAME = 'selector-string';
  private readonly ANOTHER_ELEMENT = '[data-testid="element"]';

  constructor(page: Page) {
    super(page);
  }

  // Public methods for test actions
  async performAction(): Promise<void> {
    Logger.info('Performing action');
    await this.clickElement(this.ELEMENT_NAME);
  }

  async getResult(): Promise<string> {
    return this.getElementText(this.ANOTHER_ELEMENT);
  }

  // Private/helper methods
  private async waitForPageLoad(): Promise<void> {
    await this.waitForPageLoad();
  }
}

export default MyPage;
```

### Best Practices for Page Objects

1. **One class per page/component**
2. **Locators at the top as private fields**
3. **Public methods for user actions**
4. **Meaningful method names**
5. **Use descriptive locators**
6. **Inherit from BasePage**
7. **Include logging**

```typescript
// Good - Clear and descriptive
private readonly LOGIN_BUTTON = 'button[type="submit"]';
private readonly EMAIL_INPUT = 'input[type="email"][name="email"]';

// Avoid - Too generic
private readonly BTN = 'button';
private readonly INP = 'input';
```

## 3. Implement Step Definitions

Add steps to `step-definitions/steps.ts`.

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import MyPage from '@pages/MyPage';
import Logger from '@utils/Logger';
import { expect } from '@playwright/test';

// Initialize page object
let myPage: MyPage;

Before(async function () {
  myPage = new MyPage(page);
});

// Implement steps
Given('user has prepared data', async function () {
  Logger.info('Step: User has prepared data');
  // Implementation
  Logger.success('Data prepared');
});

When('user performs an action', async function () {
  Logger.info('Step: User performs action');
  await myPage.performAction();
});

Then('user should see the result', async function () {
  Logger.info('Step: User should see result');
  const result = await myPage.getResult();
  expect(result).toBeTruthy();
  Logger.success(`Result: ${result}`);
});
```

### Step Definition Guidelines

1. **Keyword mapping**
   - `Given` - Prerequisites/setup
   - `When` - User actions
   - `Then` - Assertions/verifications

2. **Parameterized steps**
   ```typescript
   When('user enters {string} in username field', async function (username: string) {
     await myPage.enterUsername(username);
   });
   ```

3. **Clear logging**
   ```typescript
   Logger.info(`Step: User enters ${username}`);
   // ... implementation
   Logger.success('Username entered');
   ```

## 4. Create Playwright Test (Optional)

For direct Playwright tests without Cucumber:

**File: `tests/my-test.spec.ts`**

```typescript
import { test, expect } from '@playwright/test';
import MyPage from '@pages/MyPage';
import Logger from '@utils/Logger';

test.describe('My Feature', () => {
  let myPage: MyPage;

  test.beforeEach(async ({ page }) => {
    Logger.section('Test Setup');
    myPage = new MyPage(page);
    await myPage.navigate('https://example.com');
  });

  test('@smoke @my-feature - Should do something', async ({ page }) => {
    Logger.section('Test: Scenario name');

    // Arrange
    const expectedResult = 'expected value';

    // Act
    await myPage.performAction();

    // Assert
    const actualResult = await myPage.getResult();
    expect(actualResult).toBe(expectedResult);

    Logger.success('Test passed');
  });
});
```

## 5. Run Your New Tests

```bash
# Run by tag
npm run test:tag "@my-feature"

# Run by environment
ENVIRONMENT=dev npm run cucumber:all

# Run all
npm test

# Run specific file
npm run test:file tests/my-test.spec.ts

# With headed mode for debugging
npm run test:headed
```

## Example: Complete Login Feature

### Feature File
```gherkin
Feature: Advanced Login
  @smoke @login
  Scenario: Login with email
    Given user is on the login page
    When user enters email "user@example.com"
    And user enters password "password123"
    And user clicks login
    Then user should see welcome message
```

### Page Object
```typescript
export class LoginPage extends BasePage {
  private readonly EMAIL_INPUT = 'input[type="email"]';
  private readonly PASSWORD_INPUT = 'input[type="password"]';
  private readonly LOGIN_BTN = 'button:text("Login")';
  private readonly WELCOME_MSG = '.welcome';

  async enterEmail(email: string): Promise<void> {
    await this.fillInput(this.EMAIL_INPUT, email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.fillInput(this.PASSWORD_INPUT, password);
  }

  async clickLogin(): Promise<void> {
    await this.clickElement(this.LOGIN_BTN);
    await this.waitForPageLoad();
  }

  async getWelcomeMessage(): Promise<string> {
    return this.getElementText(this.WELCOME_MSG);
  }
}
```

### Steps
```typescript
Given('user is on the login page', async function () {
  await loginPage.navigateToLoginPage();
});

When('user enters email {string}', async function (email: string) {
  await loginPage.enterEmail(email);
});

When('user enters password {string}', async function (password: string) {
  await loginPage.enterPassword(password);
});

When('user clicks login', async function () {
  await loginPage.clickLogin();
});

Then('user should see welcome message', async function () {
  const message = await loginPage.getWelcomeMessage();
  expect(message).toContain('Welcome');
});
```

## Testing Pyramid

```
         △ UI/E2E Tests (10%)
        ◇ Integration Tests (20%)
       □ Unit Tests (70%)
```

Focus on:
- ✅ High-value user workflows
- ✅ Critical path scenarios
- ✅ Cross-browser compatibility
- ✅ Error handling

## Performance Tips

1. **Use page.locator() for multiple selections**
   ```typescript
   const items = await page.locator('li').count();
   ```

2. **Parallel tests when possible**
   ```bash
   npm test  # Runs in parallel by default
   ```

3. **Reuse login state**
   ```typescript
   test.beforeEach(async ({ page }) => {
     // Reuse login session
     await storageState(page);
   });
   ```

4. **Mock external APIs**
   ```typescript
   await page.route('**/api/**', route => route.abort());
   ```

## Debugging

```bash
# Debug mode
npm run test:debug

# UI mode
npm run test:ui

# Headed mode
npm run test:headed

# Verbose logging
DEBUG=pw:api npm test
```

## Common Issues

### Flaky Tests
- Use explicit waits, not sleep
- Increase timeouts in CI
- Mock external dependencies

### Element Not Found
- Verify selector is correct
- Use `npm run test:ui` to inspect
- Add wait before interaction

### Timeout Errors
- Increase TIMEOUT in `.env`
- Check network connectivity
- Verify page is loading

---

Happy Testing! 🚀
