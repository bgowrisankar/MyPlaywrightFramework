# Framework Overview & Architecture

## Framework Architecture

```
┌─────────────────────────────────────────────────────────┐
│           Playwright BDD Automation Framework            │
└─────────────────────────────────────────────────────────┘

Layer 1: Test Execution
├─ Playwright Tests (.spec.ts files)
└─ Cucumber/Gherkin Features (.feature files)

Layer 2: Step Definitions & Page Objects
├─ Step Definitions (steps.ts)
├─ Page Object Models (BasePage, LoginPage, etc.)
└─ Scenario implementations

Layer 3: Action & Utility Layer
├─ ActionHelper (click, fill, getText, etc.)
├─ WaitHelper (synchronization & retries)
├─ Logger (colored console output)
└─ APIHelper (API requests)

Layer 4: Configuration Layer
├─ ConfigManager (environment-based config)
├─ .env (environment variables)
├─ playwright.config.ts (Playwright settings)
└─ cucumber.js (Cucumber settings)

Layer 5: Browser/Runtime
└─ Playwright Test Runner + Cucumber
```

## Tech Stack

| Component | Version | Purpose |
|-----------|---------|---------|
| Playwright | 1.58.1+ | Browser automation |
| Cucumber | 11.3.0+ | BDD framework |
| TypeScript | 5.9.3+ | Type safety |
| Node.js | 16+ | Runtime |
| npm | 8+ | Package manager |

## Key Features

### 1. Multi-Environment Support
```
Dev ──► BaseURL, Credentials, Config
  │
UAT1 ──► Different URLs, Different Users
  │
PVT ──► Production-like environment
```

### 2. Cross-Browser Testing
```
Tests can run on:
├─ Chromium
├─ Firefox
├─ Safari
├─ Mobile Chrome
└─ Mobile Safari
```

### 3. Multiple Report Formats
```
Reports generated in:
├─ HTML (interactive)
├─ JSON (machine readable)
├─ JUnit XML (CI integration)
└─ Screenshots/Videos (on failure)
```

### 4. Page Object Model
```
Page Object
├─ Locators (private)
├─ Public methods (user actions)
├─ Validations
└─ Helper methods
```

## File Structure Explained

### features/
**Gherkin feature files** written in plain English:
```
features/
├── login.feature              # Basic login scenarios
└── login-workflow.feature     # Complex workflows
```

### step-definitions/
**Glue code** connecting features to implementation:
```
step-definitions/
└── steps.ts                   # All Given/When/Then implementations
```

### pages/
**Page Object Models** encapsulating page interactions:
```
pages/
├── BasePage.ts               # Common functionality
├── LoginPage.ts              # Login page specific
└── DashboardPage.ts          # Dashboard page specific
```

### utils/
**Reusable helper utilities**:
```
utils/
├── Logger.ts                 # Console logging with colors
├── ActionHelper.ts           # Click, fill, getText, etc.
├── WaitHelper.ts             # Waits and retries
└── APIHelper.ts              # API request helpers
```

### config/
**Configuration management**:
```
config/
└── ConfigManager.ts          # Read environment variables
```

### tests/
**Direct Playwright tests** (without Cucumber):
```
tests/
├── login.spec.ts            # Login test scenarios
└── dashboard.spec.ts        # Dashboard test scenarios
```

### Configuration Files

| File | Purpose |
|------|---------|
| `playwright.config.ts` | Playwright settings, browser config, reporters |
| `cucumber.js` | Cucumber profiles for different environments |
| `tsconfig.json` | TypeScript compiler settings, path aliases |
| `.env` | Environment variables and credentials |
| `package.json` | npm scripts and dependencies |

## Running Tests - Decision Tree

```
Are you using Gherkin/BDD?
├─ YES: npm run cucumber:all
│      or npm run cucumber:dev
│
└─ NO: npm test
       or npm run test:chromium
```

```
Do you need a specific tag?
├─ YES: npm run test:tag "@smoke"
│      or npm run cucumber:smoke
│
└─ NO: npm test
```

```
Do you need visual debugging?
├─ YES: npm run test:ui
│       or npm run test:debug
│       or npm run test:headed
│
└─ NO: npm test (headless)
```

```
Do you need to switch environments?
├─ YES: ENVIRONMENT=uat1 npm test
│
└─ NO: npm test (uses default from .env)
```

## Test Execution Flow

### Playwright Test Flow

```
Start Test
  │
  ├─ Launch Browser
  ├─ Create new page
  ├─ Before Hook (setup)
  │
  ├─ Execute test steps
  │  ├─ Navigate
  │  ├─ Interact with elements
  │  ├─ Assert results
  │
  ├─ After Hook (teardown)
  │  ├─ Take screenshot (if failed)
  │  ├─ Save video (if configured)
  │
  ├─ Close page
  ├─ Close browser
  │
  └─ Report results (HTML/JSON/JUnit)
```

### Cucumber Test Flow

```
Parse Feature Files
  │
  ├─ Read .feature files
  ├─ Extract scenarios
  ├─ Match steps
  │
  ├─ For each scenario:
  │  ├─ Before Hook (setup)
  │  ├─ Execute Given steps
  │  ├─ Execute When steps
  │  ├─ Execute Then steps
  │  ├─ After Hook (teardown)
  │
  └─ Generate Reports (HTML/JSON)
```

## Logging Architecture

```
Logger.info()     ──► Blue text with timestamp
Logger.debug()    ──► Cyan text with timestamp
Logger.warn()     ──► Yellow background
Logger.error()    ──► Red background
Logger.success()  ──► Green text with timestamp
Logger.section()  ──► Large separator header
```

## Error Handling & Reporting

```
Test Execution
  │
  ├─ Success ──► Generate HTML report
  │
  ├─ Failure ──► Screenshot captured
  │           ├─ Error logged
  │           ├─ Stack trace saved
  │           └─ Video recorded (if enabled)
  │
  └─ Error ──► Full error context logged
```

## Environment Configuration Flow

```
1. .env file loaded
2. ConfigManager reads ENVIRONMENT variable
3. Environment-specific config selected:
   ├─ DEV_BASE_URL, DEV_USERNAME, etc.
   ├─ UAT1_BASE_URL, UAT1_USERNAME, etc.
   └─ PVT_BASE_URL, PVT_USERNAME, etc.
4. Config available to all page objects
5. Tests run with selected environment
```

## Page Object Pattern

```
BasePage (Abstract)
  │
  ├─ Common navigation
  ├─ Common element interactions
  ├─ Wait mechanisms
  └─ Logging
     │
     └─ Extends to:
        ├─ LoginPage
        ├─ DashboardPage
        └─ Other pages
```

## Helper Methods Hierarchy

```
ActionHelper
├─ click(selector)
├─ fill(selector, text)
├─ getText(selector)
├─ getValue(selector)
├─ getAttribute(selector, attr)
├─ isVisible(selector)
├─ isEnabled(selector)
├─ hover(selector)
├─ rightClick(selector)
├─ doubleClick(selector)
├─ selectOption(selector, value)
├─ takeScreenshot(filename)
└─ scrollIntoView(selector)

WaitHelper
├─ waitForElementVisible(selector)
├─ waitForElementHidden(selector)
├─ waitForElementEnabled(selector)
├─ waitForURL(pattern)
├─ waitForNavigation()
├─ sleep(ms)
└─ retry(fn, attempts, delay)

Logger
├─ info(message)
├─ debug(message)
├─ warn(message)
├─ error(message, error?)
├─ success(message)
├─ section(title)
└─ separator()

APIHelper
├─ get(url)
├─ post(url, data)
├─ put(url, data)
├─ delete(url)
├─ getJSON(response)
├─ getText(response)
├─ getStatus(response)
└─ isOk(response)
```

## npm Scripts Overview

```
Development Scripts
├─ npm test                    # Run all Playwright tests
├─ npm run test:headed        # Run with browser visible
├─ npm run test:debug         # Debug mode
├─ npm run test:ui            # Interactive UI mode

Environment-Specific
├─ npm run cucumber:dev       # Dev environment tests
├─ npm run cucumber:uat       # UAT environment tests
├─ npm run cucumber:pvt       # PVT environment tests

Browser-Specific
├─ npm run test:chromium      # Chromium only
├─ npm run test:firefox       # Firefox only
├─ npm run test:webkit        # Safari only
├─ npm run test:mobile        # Mobile browsers

Tag-Based
├─ npm run cucumber:smoke     # @smoke tagged tests
├─ npm run cucumber:regression # @regression tagged tests
├─ npm run test:tag "@login"  # Custom tag

Utilities
├─ npm run lint              # TypeScript check
├─ npm run clean             # Clean test artifacts
├─ npm run test:report       # Open HTML report

CI/CD
├─ npm run ci                # Lint + test
```

## Parallel Execution

```
By default, Playwright runs tests in parallel:

Test 1 ──┐
Test 2 ──┼─► Browser 1 (Worker 1)
Test 3 ──┤
         ├─► Browser 2 (Worker 2)
Test 4 ──┤
Test 5 ──┼─► Browser 3 (Worker 3)
Test 6 ──┤
```

Control with:
```env
WORKERS=1    # Sequential (slower, stable)
WORKERS=4    # Parallel (faster, more resources)
```

## Debugging Techniques

| Technique | Command | Use Case |
|-----------|---------|----------|
| UI Mode | `npm run test:ui` | Interactive debugging |
| Debug Mode | `npm run test:debug` | Step-by-step execution |
| Headed Mode | `npm run test:headed` | See what browser sees |
| Logs | Enable Logger.debug() | Understand flow |
| Screenshots | Automatic on failure | See failing state |
| Videos | Enabled in config | Full test recording |

## Best Practices

### ✅ DO

```typescript
// Use page objects
const loginPage = new LoginPage(page);
await loginPage.login(username, password);

// Use explicit waits
await WaitHelper.waitForElementVisible(page, selector);

// Use descriptive locators
private readonly LOGIN_BUTTON = 'button[type="submit"]';

// Use logging
Logger.info('Attempting login...');

// Use environment variables
const username = ConfigManager.getUsername();
```

### ❌ DON'T

```typescript
// Don't interact with page directly in tests
await page.click('button');  // Instead: use page object

// Don't use sleep
await page.waitForTimeout(5000);  // Instead: use WaitHelper

// Don't hardcode values
const username = 'user@example.com';  // Instead: use ConfigManager

// Don't skip logging
// ... (no log statements)  // Instead: use Logger

// Don't use generic selectors
private readonly BTN = 'button';  // Instead: be specific
```

## CI/CD Integration

The framework includes GitHub Actions workflow (`.github/workflows/e2e-tests.yml`):

```
Code Push
  │
  ├─ Trigger CI pipeline
  ├─ Install dependencies
  ├─ Install browsers
  ├─ Run tests (parallel workers=1)
  ├─ Generate reports
  ├─ Upload artifacts
  │  ├─ Test results
  │  ├─ Screenshots (on failure)
  │  └─ Videos (on failure)
  │
  └─ Notify results (email, Slack, etc.)
```

## Extensibility

The framework is designed to be easily extended:

### Add New Page Object
```typescript
export class MyNewPage extends BasePage {
  // Implement page-specific logic
}
```

### Add New Helpers
```typescript
export class MyHelper {
  static async customAction(page: Page) {
    // Implement custom logic
  }
}
```

### Add New Steps
```typescript
When('user does custom action', async function () {
  // Implement custom step
});
```

### Add New Tests
```typescript
test('@custom - My custom test', async ({ page }) => {
  // Implement test
});
```

---

## Summary

This framework provides:
- ✅ **BDD Support** with Cucumber/Gherkin
- ✅ **TypeScript** for type safety
- ✅ **Page Object Model** for maintainability
- ✅ **Multi-Environment** support
- ✅ **Cross-Browser** testing
- ✅ **Comprehensive Reporting**
- ✅ **Reusable Utilities**
- ✅ **CI/CD Ready**
- ✅ **Easy Extensibility**
- ✅ **Best Practices** built-in

Start testing! 🚀
