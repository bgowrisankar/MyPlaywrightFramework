# Quick Start Guide

Get started with the Playwright BDD Framework in 5 minutes!

## Prerequisites

- Node.js v16+ installed
- npm v8+ installed

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Install Playwright Browsers

```bash
npx playwright install
```

## Step 3: Configure Environment

Edit `.env` file with your test environment details:

```env
ENVIRONMENT=dev
BASE_URL=https://your-app.com
DEV_USERNAME=your_username
DEV_PASSWORD=your_password
```

## Step 4: Run Your First Test

### Option A: Playwright Tests

```bash
npm test
```

### Option B: Cucumber Tests

```bash
npm run cucumber:all
```

### Option C: Specific Browser

```bash
npm run test:chromium
```

## Step 5: View Reports

```bash
npm run test:report
```

---

## Common Commands

### Run Tests by Tag
```bash
npm run cucumber:smoke      # Run smoke tests
npm run test:tag "@login"   # Run login tests
```

### Run Tests by Environment
```bash
ENVIRONMENT=dev npm test     # Dev environment
ENVIRONMENT=uat1 npm test    # UAT environment
ENVIRONMENT=pvt npm test     # Production environment
```

### Run in Headed Mode
```bash
npm run test:headed
```

### Debug Mode
```bash
npm run test:debug
```

### UI Mode
```bash
npm run test:ui
```

---

## Project Structure Explained

```
Playwright_Automation/
├── features/              # Write Gherkin scenarios here
├── step-definitions/      # Implement feature steps here
├── pages/                # Page Object Models for your app
├── utils/                # Helper utilities (Logger, Actions, Wait)
├── config/               # Configuration management
├── tests/                # Playwright test files
└── reports/              # Test results and screenshots
```

---

## Writing Your First Test

### 1. Create a Feature File

Create `features/my-test.feature`:

```gherkin
Feature: My First Test
  Scenario: Do something
    Given user is on the login page
    When user enters username as "user@example.com"
    Then login form should be displayed
```

### 2. Create a Page Object

Create `pages/MyPage.ts`:

```typescript
import BasePage from './BasePage';
import { Page } from '@playwright/test';

export class MyPage extends BasePage {
  async doSomething(): Promise<void> {
    // Your test actions here
  }
}
```

### 3. Implement Steps

Add to `step-definitions/steps.ts`:

```typescript
Given('user does something', async function () {
  const myPage = new MyPage(page);
  await myPage.doSomething();
});
```

### 4. Run the Test

```bash
npm run cucumber:all
```

---

## Useful Utilities

### Logger
```typescript
import Logger from '@utils/Logger';

Logger.info('Info message');
Logger.success('Success message');
Logger.error('Error message');
```

### ActionHelper
```typescript
import ActionHelper from '@utils/ActionHelper';

await ActionHelper.click(page, 'button');
await ActionHelper.fill(page, 'input', 'text');
```

### WaitHelper
```typescript
import WaitHelper from '@utils/WaitHelper';

await WaitHelper.waitForElementVisible(page, 'selector');
await WaitHelper.sleep(1000);
```

---

## Troubleshooting

### Test fails with "Element not found"
- Check the selector is correct
- Use `npm run test:ui` for visual debugging
- Take screenshots on failure

### Timeout errors
- Increase TIMEOUT in `.env`
- Use explicit waits instead of sleep
- Check network connectivity

### Browser won't start
```bash
npx playwright install
```

---

## Next Steps

1. Read the full [README.md](README.md) for detailed documentation
2. Check example tests in `features/` and `tests/`
3. Explore utility classes in `utils/`
4. Create your first page object in `pages/`
5. Write your first feature in `features/`

---

## Need Help?

- Check [Playwright Docs](https://playwright.dev)
- Check [Cucumber Docs](https://cucumber.io)
- Review test reports: `npm run test:report`
- Enable debug mode: `npm run test:debug`

Happy Testing! 🎉
