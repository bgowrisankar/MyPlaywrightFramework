# Salesforce Tests - Quick Reference

## 📋 Files Created

| File | Type | Location | Purpose |
|------|------|----------|---------|
| `SalesforceLoginPage.ts` | Page Object | `pages/` | Login page automation |
| `salesforce-login.feature` | Feature File | `features/` | 10 BDD scenarios |
| `salesforce-login.spec.ts` | Test File | `tests/` | 13 Playwright tests |
| `steps.ts` | Steps | `step-definitions/` | 30+ step definitions |
| `SALESFORCE_INTEGRATION.md` | Guide | Root | Complete documentation |

---

## 🚀 Quick Start Commands

### First Time Setup
```bash
cd /Users/gowrisankarbhupathiraju/Documents/Automation/Playwright_Automation

# Install Playwright browsers
npx playwright install

# Edit .env with your Salesforce credentials
nano .env
```

### Run Tests
```bash
# BEST FOR FIRST RUN - Interactive UI
npm run test:ui

# Salesforce tests only
npm run test:tag "@salesforce"

# Salesforce feature file
npm run cucumber:all -- features/salesforce-login.feature

# Salesforce Playwright tests
npm run test:file tests/salesforce-login.spec.ts

# Headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug
```

---

## 🔐 Configuration (.env)

```env
# Salesforce UAT1 Environment
ENVIRONMENT=uat1
UAT1_BASE_URL=https://test.salesforce.com
UAT1_USERNAME=your_email@sandbox.com
UAT1_PASSWORD=your_password

# Or Dev Environment
DEV_BASE_URL=https://test.salesforce.com
DEV_USERNAME=your_email@sandbox.com
DEV_PASSWORD=your_password
```

---

## 📝 Feature File: `features/salesforce-login.feature`

### 10 Scenarios Included:
1. ✅ Successful login with valid credentials (@smoke)
2. ❌ Failed login with invalid credentials (@smoke)
3. ⚠️ Empty username validation (@regression)
4. ⚠️ Empty password validation (@regression)
5. ✅ Login with default credentials (@regression)
6. ☑️ Remember Me checkbox (@functional)
7. 🧹 Clear login form (@regression)
8. 🔗 Forgot password link (@regression)
9. 👁️ Elements verification (@regression)
10. 📊 Data-driven scenarios (@security)

**Run All:**
```bash
npm run cucumber:all -- features/salesforce-login.feature
```

**Run by Tag:**
```bash
npm run cucumber:smoke -- features/salesforce-login.feature
npm run test:tag "@salesforce"
```

---

## 🧪 Test File: `tests/salesforce-login.spec.ts`

### 13 Test Cases:
1. ✅ Page loads verification
2. 👁️ All elements visible
3. 🧹 Clear form fields
4. ☑️ Remember Me toggle
5. 🏷️ Sandbox label visible
6. 📄 Page title verification
7. 🔗 URL verification
8. 🎯 Focus/blur interaction
9. 🖱️ Button clickability
10. ⌨️ Tab navigation
11. 🔤 Special characters input
12. ⚠️ Error message container
13. 🔒 Form validation

**Run All:**
```bash
npm run test:file tests/salesforce-login.spec.ts
```

**Run with UI:**
```bash
npm run test:ui
# Then search for "salesforce"
```

---

## 🔍 XPath Reference

```xpath
/* Username Input */
//input[@id="username"]

/* Password Input */
//input[@id="password"]

/* Login Button */
//input[@id="Login"]

/* Remember Me */
//input[@id="rememberUn"]

/* Error Message */
//div[@id="error"]

/* Forgot Password */
//a[contains(@href, "forgotpassword")]

/* Sandbox Label */
//label[contains(text(), "Sandbox")]
```

---

## 📊 Cucumber Steps (30+)

### Given Steps
```gherkin
Given user is on the Salesforce login page
```

### When Steps
```gherkin
When user enters Salesforce username as "email@sandbox.com"
When user enters Salesforce password as "Password123!"
When user clicks Salesforce login button
When user logs in to Salesforce with default credentials
When user clears Salesforce login form
When user checks Salesforce remember me checkbox
When user clicks Salesforce forgot password link
```

### Then Steps
```gherkin
Then user should be logged in to Salesforce
Then user should see Salesforce error message
Then Salesforce home page should be displayed
Then Salesforce username field should be empty
Then Salesforce password field should be empty
Then user should be "<status>"
Then error message should contain "<text>"
```

---

## 📋 Complete Feature Example

```gherkin
Feature: Salesforce Sandbox Login
  Scenario: Successful login
    Given user is on the Salesforce login page
    When user enters Salesforce username as "user@sandbox.com"
    And user enters Salesforce password as "Pass123!"
    And user clicks Salesforce login button
    Then user should be logged in to Salesforce
    And Salesforce home page should be displayed
```

---

## 🔧 Page Object Methods (20+)

```typescript
// Navigation
await page.navigateToSalesforceLogin()
await page.waitForLoginComplete()

// Input
await page.enterUsername(username)
await page.enterPassword(password)
await page.clearLoginForm()

// Verification
await page.verifyLoginPageLoaded()
await page.isUserLoggedIn()
await page.isErrorMessageDisplayed()

// Actions
await page.clickLoginButton()
await page.checkRememberMe()
await page.uncheckRememberMe()
await page.clickForgotPassword()

// Getters
await page.getErrorMessage()
await page.getUsernameValue()
await page.getPasswordValue()
await page.getLoginPageURL()
await page.isRememberMeChecked()
```

---

## 🎯 Common Test Scenarios

### Scenario 1: Valid Login
```bash
npm run test:tag "@smoke"
```
✅ Tests successful authentication

### Scenario 2: Invalid Credentials
```bash
npm run test:tag "@regression" "@salesforce"
```
✅ Tests error handling

### Scenario 3: Form Validation
```bash
npm run test:tag "@regression"
```
✅ Tests empty field validation

### Scenario 4: Remember Me
```bash
npm run test:tag "@functional"
```
✅ Tests checkbox persistence

### Scenario 5: All Salesforce
```bash
npm run test:tag "@salesforce"
```
✅ Runs all Salesforce tests

---

## 🚦 Test Execution Examples

### Example 1: Run All Salesforce Tests
```bash
npm run test:tag "@salesforce"
```

### Example 2: Run Smoke Tests Only
```bash
npm run test:tag "@smoke" "@salesforce"
```

### Example 3: Run Salesforce Feature File
```bash
npm run cucumber:all -- features/salesforce-login.feature
```

### Example 4: Run Playwright Tests
```bash
npm run test:file tests/salesforce-login.spec.ts
```

### Example 5: Interactive UI (Recommended)
```bash
npm run test:ui
# Search for: @salesforce
# Click any test to run
```

### Example 6: Debug Specific Test
```bash
npm run test:debug -- tests/salesforce-login.spec.ts
```

### Example 7: Headed Mode
```bash
npm run test:headed
```

---

## 📊 Test Results

### View HTML Report
```bash
npm run test:report
```

Reports include:
- ✅ Test status (pass/fail)
- ⏱️ Execution time
- 📸 Screenshots (on failure)
- 🎬 Video recordings (if enabled)
- 📝 Logs and assertions
- 🔍 Full error details

---

## ⚙️ Environment Variables

```env
# URL
ENVIRONMENT=uat1
UAT1_BASE_URL=https://test.salesforce.com

# Credentials
UAT1_USERNAME=your_email@sandbox.com
UAT1_PASSWORD=your_password

# Browser Settings
HEADLESS=true
SLOW_MO=0
TIMEOUT=30000
BROWSER=chromium

# Viewport
VIEWPORT_WIDTH=1280
VIEWPORT_HEIGHT=720
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Login fails | Verify credentials in .env |
| Timeout error | Increase TIMEOUT in .env |
| Element not found | Run with `npm run test:ui` |
| Browser won't start | Run `npx playwright install` |
| Permission denied | Check file permissions |

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `SALESFORCE_INTEGRATION.md` | Complete Salesforce guide |
| `README.md` | Framework overview |
| `QUICKSTART.md` | 5-minute guide |
| `ADDING_TESTS.md` | How to add tests |

---

## ✅ Checklist Before Running Tests

- [ ] `npx playwright install` completed
- [ ] `.env` file configured with credentials
- [ ] `npm run lint` passes
- [ ] Can access https://test.salesforce.com in browser
- [ ] Salesforce credentials are valid and active

---

## 🎯 Recommended Test Execution Path

### 1. Verify Setup (1 min)
```bash
npm run lint
```

### 2. Run Interactive UI (5 min)
```bash
npm run test:ui
```
Search for: `@salesforce`

### 3. Run Specific Test (2 min)
```bash
npm run test:file tests/salesforce-login.spec.ts
```

### 4. View Results (1 min)
```bash
npm run test:report
```

### 5. Run All Salesforce (5 min)
```bash
npm run test:tag "@salesforce"
```

---

## 📞 Support

### Issues?
1. Check credentials in `.env`
2. Run `npm run test:ui` to debug
3. Read `SALESFORCE_INTEGRATION.md`
4. Check browser console for errors
5. Verify Salesforce account is active

### Need More Info?
- Read full documentation: `SALESFORCE_INTEGRATION.md`
- Check feature file: `features/salesforce-login.feature`
- Review page object: `pages/SalesforceLoginPage.ts`
- Inspect test file: `tests/salesforce-login.spec.ts`

---

**Happy Testing! 🚀**

Salesforce Integration Status: ✅ Ready to Use
