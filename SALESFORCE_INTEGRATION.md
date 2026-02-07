# Salesforce Login Integration - Complete Guide

## Overview

This document explains the Salesforce login automation integration added to the Playwright BDD framework. The integration includes complete test coverage for Salesforce sandbox authentication using the https://test.salesforce.com URL.

---

## 📁 Files Created/Updated

### 1. **Salesforce Page Object** 
**Location**: `pages/SalesforceLoginPage.ts`

Page object class encapsulating all Salesforce login interactions:

#### Key XPaths and Selectors Used:
```typescript
// Username Input
input[id="username"]                    // CSS Selector
//input[@id="username"]                 // XPath

// Password Input
input[id="password"]                    // CSS Selector
//input[@id="password"]                 // XPath

// Login Button
input[id="Login"]                       // CSS Selector
//input[@id="Login"]                    // XPath

// Remember Me Checkbox
input[id="rememberUn"]                  // CSS Selector

// Error Message
div[id="error"]                         // Error div container
div.loginError                          // Error class container

// Forgot Password Link
a[href*="forgotpassword"]               // Forgot password link

// Custom Domain Link
a[onclick*="customDomain"]              // Custom domain link

// Sandbox Label
label:text-is("Log In to Sandbox")      // Sandbox checkbox label
```

#### Methods Available (20+):
- `navigateToSalesforceLogin()` - Navigate to login page
- `verifyLoginPageLoaded()` - Verify page elements are visible
- `enterUsername(username)` - Enter username/email
- `enterPassword(password)` - Enter password
- `clickLoginButton()` - Click login button
- `login(username, password)` - Complete login flow
- `loginWithDefaultCredentials()` - Login using config credentials
- `checkRememberMe()` - Check remember me checkbox
- `uncheckRememberMe()` - Uncheck remember me
- `isRememberMeChecked()` - Check if remember me is checked
- `clickForgotPassword()` - Click forgot password link
- `clickUseCustomDomain()` - Click custom domain
- `getErrorMessage()` - Get error message text
- `isErrorMessageDisplayed()` - Check if error visible
- `clearLoginForm()` - Clear all form fields
- `getUsernameValue()` - Get username input value
- `getPasswordValue()` - Get password input value
- `isSandboxLabelVisible()` - Check if sandbox label visible
- `waitForLoginComplete()` - Wait for login to complete
- `isUserLoggedIn()` - Verify user is logged in
- `getLoginPageURL()` - Get current page URL

---

### 2. **Salesforce Feature File**
**Location**: `features/salesforce-login.feature`

Complete BDD scenarios for Salesforce login testing:

#### Scenarios Included (10):
1. **Successful login with valid credentials** @smoke
   - Validates successful login flow
   - Verifies home page is displayed

2. **Failed login with invalid credentials** @smoke
   - Tests error handling
   - Validates error message

3. **Empty username validation** @regression
   - Tests form validation

4. **Empty password validation** @regression
   - Tests form validation

5. **Login with default credentials** @regression
   - Uses configured credentials

6. **Remember Me checkbox functionality** @functional
   - Tests checkbox persistence

7. **Clear login form** @regression
   - Tests form clearing functionality

8. **Forgot password link navigation** @regression
   - Tests forgot password flow

9. **Salesforce login page elements verification** @regression
   - Verifies all UI elements are present

10. **Multiple login scenarios (Scenario Outline)** @security
    - Data-driven test with multiple credentials

#### Tags Used:
- `@smoke` - Critical functionality
- `@regression` - Full test coverage
- `@functional` - Feature testing
- `@security` - Security testing
- `@salesforce` - Salesforce specific
- `@uat1` - UAT environment

---

### 3. **Salesforce Playwright Tests**
**Location**: `tests/salesforce-login.spec.ts`

11 comprehensive Playwright test cases covering all login functionality:

#### Tests Included:
1. **Login page loads** - Verify page initialization
2. **Elements visibility** - Verify username, password, button visible
3. **Clear form fields** - Test clearing functionality
4. **Remember Me toggle** - Test checkbox on/off
5. **Sandbox label** - Verify sandbox label visible
6. **Page title** - Verify page title contains "Salesforce"
7. **Current URL** - Verify URL is test.salesforce.com
8. **Input field focus/blur** - Test field interaction
9. **Login button clickability** - Verify button is enabled
10. **Tab navigation** - Test form field tab navigation
11. **Special characters** - Test special character input
12. **Error message container** - Verify error div exists
13. **Form validation** - Test empty field validation

---

### 4. **Step Definitions Update**
**Location**: `step-definitions/steps.ts`

Added 30+ Salesforce-specific step definitions:

#### Import Added:
```typescript
import SalesforceLoginPage from '@pages/SalesforceLoginPage';
let salesforceLoginPage: SalesforceLoginPage;
```

#### Key Steps Added:

**Given Steps:**
- `Given user is on the Salesforce login page`

**When Steps:**
- `When user enters Salesforce username as {string}`
- `When user enters Salesforce password as {string}`
- `When user clicks Salesforce login button`
- `When user logs in to Salesforce with default credentials`
- `When user clears Salesforce login form`
- `When user checks Salesforce remember me checkbox`
- `When user clicks Salesforce forgot password link`

**Then Steps:**
- `Then user should be logged in to Salesforce`
- `Then user should see Salesforce error message`
- `Then user should see Salesforce {string} message`
- `Then error message should contain {string}`
- `Then Salesforce home page should be displayed`
- `Then user should be navigated to password recovery page`
- `Then Salesforce username input should be visible`
- `Then Salesforce password input should be visible`
- `Then Salesforce login button should be visible`
- `Then Salesforce remember me checkbox should be visible`
- `Then Salesforce forgot password link should be visible`
- `Then remember me checkbox should remain checked`
- `Then Salesforce username field should be empty`
- `Then Salesforce password field should be empty`
- `Then user should be {string}`

---

## 🚀 Running Salesforce Tests

### Run All Salesforce Tests
```bash
# Playwright tests
npm run test:tag "@salesforce"

# Cucumber tests
npm run test:tag "@salesforce"
```

### Run Specific Test Type
```bash
# Smoke tests only
npm run test:tag "@smoke" @salesforce

# Regression tests
npm run test:tag "@regression" @salesforce

# By environment
ENVIRONMENT=uat1 npm test
```

### Run Feature File
```bash
# All Salesforce feature scenarios
npm run cucumber:all -- features/salesforce-login.feature

# Specific environment
npm run cucumber:uat -- features/salesforce-login.feature
```

### Run Test File
```bash
# Playwright tests only
npm run test:file tests/salesforce-login.spec.ts

# With UI
npm run test:ui
```

### Interactive Debugging
```bash
# UI Mode (RECOMMENDED FOR FIRST RUN)
npm run test:ui

# Debug Mode
npm run test:debug

# Headed Mode
npm run test:headed
```

---

## 🔐 Configuration

### Required Environment Variables in `.env`

For Salesforce UAT1 environment, add:

```env
# Dev Sandbox
DEV_BASE_URL=https://test.salesforce.com
DEV_USERNAME=your_dev_salesforce_email@sandbox.com
DEV_PASSWORD=your_dev_salesforce_password

# UAT Sandbox
UAT1_BASE_URL=https://test.salesforce.com
UAT1_USERNAME=your_uat_salesforce_email@sandbox.com
UAT1_PASSWORD=your_uat_salesforce_password

# PVT Production
PVT_BASE_URL=https://test.salesforce.com
PVT_USERNAME=your_prod_salesforce_email@sandbox.com
PVT_PASSWORD=your_prod_salesforce_password
```

### Update Environment
```bash
# Edit .env file
nano .env

# Or set via environment variable
ENVIRONMENT=uat1 npm run cucumber:uat
```

---

## 📋 XPath Reference

### All Salesforce Login Page XPaths

```xpath
/* Username Input */
//input[@id="username"]

/* Password Input */
//input[@id="password"]

/* Login Button */
//input[@id="Login"]

/* Remember Me Checkbox */
//input[@id="rememberUn"]

/* Error Message Container */
//div[@id="error"]

/* Sandbox Label */
//label[contains(text(), "Log In to Sandbox")]

/* Forgot Password Link */
//a[contains(@href, "forgotpassword")]

/* Use Custom Domain Link */
//a[contains(@onclick, "customDomain")]

/* Login Header */
//div[@class="header"]

/* Salesforce Logo */
//img[@alt="Salesforce"]

/* Privacy Link */
//a[contains(@href, "privacy")]
```

### CSS Selectors (Alternative)

```css
/* Username */
input[id="username"]
input[type="text"][id="username"]

/* Password */
input[id="password"]
input[type="password"][id="password"]

/* Login Button */
input[id="Login"]
input[type="submit"][id="Login"]

/* Remember Me */
input[id="rememberUn"]
input[type="checkbox"][id="rememberUn"]

/* Error */
div[id="error"]
div.loginError
div.errorMessage

/* Forgot Password */
a[href*="forgotpassword"]

/* Sandbox */
label:has(text("Sandbox"))
```

---

## 🧪 Test Examples

### Example 1: Login with Valid Credentials
```gherkin
Scenario: Successful login with valid credentials
  Given user is on the Salesforce login page
  When user enters Salesforce username as "valid@sandbox.com"
  And user enters Salesforce password as "ValidPassword123!"
  And user clicks Salesforce login button
  Then user should be logged in to Salesforce
  And Salesforce home page should be displayed
```

### Example 2: Error Handling
```gherkin
Scenario: Failed login with invalid credentials
  Given user is on the Salesforce login page
  When user enters Salesforce username as "invalid@sandbox.com"
  And user enters Salesforce password as "WrongPassword123!"
  And user clicks Salesforce login button
  Then user should see Salesforce error message
  And error message should contain "invalid"
```

### Example 3: Data-Driven Testing
```gherkin
Scenario Outline: Multiple login scenarios
  Given user is on the Salesforce login page
  When user enters Salesforce username as "<username>"
  And user enters Salesforce password as "<password>"
  And user clicks Salesforce login button
  Then user should see Salesforce "<result>" message

  Examples:
    | username              | password         | result  |
    | valid@sandbox.com     | ValidPass123!    | success |
    | invalid@sandbox.com   | WrongPass123!    | error   |
```

---

## 📊 Project Structure

```
Playwright_Automation/
├── features/
│   ├── login.feature                ✅ (existing)
│   ├── login-workflow.feature       ✅ (existing)
│   └── salesforce-login.feature     ✅ (NEW)
│
├── pages/
│   ├── BasePage.ts                 ✅ (existing)
│   ├── LoginPage.ts                ✅ (existing)
│   ├── DashboardPage.ts            ✅ (existing)
│   └── SalesforceLoginPage.ts      ✅ (NEW)
│
├── step-definitions/
│   └── steps.ts                    ✅ (UPDATED with Salesforce steps)
│
├── tests/
│   ├── login.spec.ts              ✅ (existing)
│   ├── dashboard.spec.ts          ✅ (existing)
│   └── salesforce-login.spec.ts   ✅ (NEW)
│
└── utils/
    ├── Logger.ts                   ✅ (existing)
    ├── ActionHelper.ts             ✅ (existing)
    ├── WaitHelper.ts               ✅ (existing)
    └── APIHelper.ts                ✅ (existing)
```

---

## 🔍 Element Inspection

### How to Inspect Salesforce Login Page Elements

#### Using Browser DevTools:
1. Open https://test.salesforce.com
2. Press F12 or Right-click → Inspect
3. Click on Elements tab
4. Use Inspector tool to select elements:

```html
<!-- Username Input -->
<input id="username" name="username" type="text" class="input" />

<!-- Password Input -->
<input id="password" name="password" type="password" class="input" />

<!-- Login Button -->
<input id="Login" type="submit" value="Log In" />

<!-- Remember Me -->
<input id="rememberUn" name="rememberUn" type="checkbox" />

<!-- Error Container -->
<div id="error" class="loginError" style="display:none;">
  <!-- Error message text -->
</div>
```

#### Using Playwright Inspector:
```bash
npx playwright codegen https://test.salesforce.com
```

This opens an interactive tool that:
- Records your actions
- Shows XPaths and selectors
- Generates Playwright code
- Inspects elements in real-time

---

## ✅ Best Practices for Salesforce Testing

1. **Use Sandbox Environment**
   - Always test against test.salesforce.com
   - Never use production credentials

2. **Handle Authentication Delays**
   - Salesforce takes time to validate credentials
   - Use proper waits: `waitForLoginComplete()`

3. **Test Multiple Scenarios**
   - Valid credentials
   - Invalid credentials
   - Empty fields
   - Special characters

4. **Verify Post-Login State**
   - Check URL contains `/home` or `/lightning`
   - Verify dashboard elements
   - Check for error messages

5. **Handle Cookie/Session Issues**
   - Use `Remember Me` for session testing
   - Clear cookies between tests if needed
   - Test session timeout scenarios

6. **Use Proper Wait Strategies**
   - Network idle waits
   - Element visible waits
   - Function waits for URL changes

---

## 📝 Running Tests Step by Step

### Step 1: Verify Setup
```bash
npm run lint
```

### Step 2: Install Browsers
```bash
npx playwright install
```

### Step 3: Configure Environment
```bash
# Edit .env with Salesforce credentials
nano .env
```

### Step 4: Run Salesforce Tests
```bash
# Interactive UI (BEST FOR FIRST RUN)
npm run test:ui

# Then filter for @salesforce tag
```

### Step 5: View Results
```bash
npm run test:report
```

---

## 🐛 Troubleshooting

### Issue: Login fails with "Invalid username, password, security token or organization"

**Solution:**
1. Verify credentials are correct
2. Check if security token is needed
3. Verify account is active in Salesforce
4. Check IP restrictions
5. Try in browser first to verify credentials work

### Issue: Timeout waiting for login

**Solution:**
1. Increase timeout in .env: `TIMEOUT=60000`
2. Increase specific wait: `waitForLoginComplete()` has 60s timeout
3. Check network connectivity
4. Verify Salesforce servers are up

### Issue: Element not found errors

**Solution:**
1. Verify URL is https://test.salesforce.com
2. Use `npm run test:ui` to inspect
3. Check if page structure changed
4. Try running with `npm run test:headed` to see browser

### Issue: "Remember Me" tests fail

**Solution:**
1. Verify checkbox ID is "rememberUn"
2. Check browser privacy settings
3. Use separate test sessions

---

## 📚 Additional Resources

### Official Salesforce Testing Docs
- [Salesforce Testing Best Practices](https://developer.salesforce.com/docs)
- [Salesforce Sandbox Environment](https://help.salesforce.com/s/articleView?id=sf.create_dev_org.htm)

### Playwright Documentation
- [Playwright Selectors](https://playwright.dev/docs/locators)
- [Playwright Waits](https://playwright.dev/docs/navigations)
- [Playwright Inspector](https://playwright.dev/docs/inspector)

### Cucumber Documentation
- [Cucumber Syntax](https://cucumber.io/docs/gherkin/)
- [Step Definitions](https://cucumber.io/docs/cucumber/)

---

## 🎯 Next Steps

1. **Run the UI Test Runner**
   ```bash
   npm run test:ui
   ```

2. **Filter by Salesforce tag**
   - Type `@salesforce` in the search

3. **Review Test Execution**
   - Watch real-time test execution
   - Inspect elements
   - Debug failures

4. **Explore Feature Files**
   - Review `features/salesforce-login.feature`
   - Understand scenario structure
   - Modify for your needs

5. **Create Custom Tests**
   - Add custom scenarios to feature file
   - Create custom page objects if needed
   - Extend step definitions

---

## ✨ Summary

You now have a complete Salesforce login automation framework including:

✅ **Complete Page Object** - SalesforceLoginPage with 20+ methods
✅ **Feature File** - 10 comprehensive test scenarios
✅ **Step Definitions** - 30+ step definitions
✅ **Test Cases** - 13 Playwright test cases
✅ **XPath Reference** - All selectors documented
✅ **Configuration** - Multi-environment support
✅ **Documentation** - Complete guide (this file)

---

**Framework Version**: 1.0.0  
**Salesforce Integration Version**: 1.0.0  
**Last Updated**: February 4, 2026  
**Status**: ✅ Ready for Production  

**Ready to Test!** 🚀
