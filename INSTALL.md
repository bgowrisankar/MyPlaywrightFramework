# Installation & Setup Instructions

Complete guide to install and configure the Playwright BDD Automation Testing Framework.

## System Requirements

- **Operating System**: macOS, Linux, or Windows
- **Node.js**: Version 16.x or higher
- **npm**: Version 8.x or higher
- **Disk Space**: ~500MB (including node_modules and browsers)
- **Internet**: Required for npm package installation

## Prerequisites Check

```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version (should be 8+)
npm --version
```

If you need to install Node.js, visit [nodejs.org](https://nodejs.org)

## Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd /Users/gowrisankarbhupathiraju/Documents/Automation/Playwright_Automation
```

### Step 2: Install npm Dependencies

```bash
npm install
```

This will install all packages listed in `package.json`:
- @playwright/test
- @cucumber/cucumber
- typescript
- ts-node
- dotenv
- And all other dependencies

**Expected output**: "added XX packages"

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

This downloads the required browser binaries (Chromium, Firefox, Safari).

**Optional**: Install specific browsers only
```bash
npx playwright install chromium
npx playwright install firefox
```

### Step 4: Verify Installation

```bash
# TypeScript compilation check
npm run lint

# This should succeed with no errors
```

## Configuration

### 1. Environment Variables

Edit `.env` file in the root directory:

```env
# Application Environment
ENVIRONMENT=dev                          # dev, uat1, or pvt
BASE_URL=https://example.com            # Fallback URL

# Dev Environment
DEV_BASE_URL=https://dev.example.com
DEV_USERNAME=dev_user
DEV_PASSWORD=dev_password

# UAT Environment
UAT1_BASE_URL=https://uat1.example.com
UAT1_USERNAME=uat_user
UAT1_PASSWORD=uat_password

# PVT Environment
PVT_BASE_URL=https://pvt.example.com
PVT_USERNAME=pvt_user
PVT_PASSWORD=pvt_password

# Browser and Performance Settings
HEADLESS=true                           # false for headed mode
SLOW_MO=0                               # Milliseconds to slow down actions
TIMEOUT=30000                           # Test timeout in milliseconds
RETRIES=1                               # Retry failed tests
BROWSER=chromium                        # chromium, firefox, or webkit
VIEWPORT_WIDTH=1280
VIEWPORT_HEIGHT=720

# Reporting
REPORT_TYPE=html
ALLURE_REPORT=true
```

### 2. Update Application URLs

Replace placeholder URLs with your actual application URLs:

```env
DEV_BASE_URL=https://your-dev-app.com
UAT1_BASE_URL=https://your-uat-app.com
PVT_BASE_URL=https://your-prod-app.com
```

### 3. Update Credentials

Add your test credentials:

```env
DEV_USERNAME=your_dev_username
DEV_PASSWORD=your_dev_password
```

**Security Note**: Never commit actual credentials to version control. Use environment variables or a secure vault for sensitive data.

## Project Structure

```
Playwright_Automation/
├── features/                    # BDD feature files (.feature)
│   ├── login.feature           # Basic login scenarios
│   └── login-workflow.feature  # Advanced workflow scenarios
│
├── step-definitions/           # Cucumber step implementations
│   └── steps.ts                # All step definitions
│
├── pages/                      # Page Object Models
│   ├── BasePage.ts             # Base class with common methods
│   ├── LoginPage.ts            # Login page object
│   └── DashboardPage.ts        # Dashboard page object
│
├── utils/                      # Helper utilities
│   ├── Logger.ts               # Colored console logging
│   ├── ActionHelper.ts         # Common web actions
│   ├── WaitHelper.ts           # Wait and synchronization
│   └── APIHelper.ts            # API request helper
│
├── config/                     # Configuration
│   └── ConfigManager.ts        # Environment-based config
│
├── tests/                      # Playwright test files
│   ├── login.spec.ts          # Login tests
│   └── dashboard.spec.ts       # Dashboard tests
│
├── reports/                    # Test reports directory
│   └── screenshots/           # Failed test screenshots
│
├── test-results/               # Test execution results
├── playwright-report/          # HTML report output
│
├── Configuration Files
│   ├── playwright.config.ts   # Playwright configuration
│   ├── cucumber.js            # Cucumber configuration
│   ├── tsconfig.json          # TypeScript configuration
│   ├── package.json           # npm packages and scripts
│   ├── .env                   # Environment variables
│   ├── .npmrc                 # npm configuration
│   └── .gitignore             # Git ignore rules
│
├── CI/CD
│   └── .github/workflows/     # GitHub Actions workflows
│       └── e2e-tests.yml      # CI/CD pipeline
│
└── Documentation
    ├── README.md              # Complete documentation
    ├── QUICKSTART.md          # 5-minute quick start
    ├── ADDING_TESTS.md        # How to add new tests
    └── INSTALL.md             # This file
```

## Running Tests

### First Test Run

```bash
# Run all tests
npm test

# Run with specific environment
ENVIRONMENT=dev npm test

# Run in headed mode (see browser)
npm run test:headed

# Run in debug mode (step-by-step debugging)
npm run test:debug

# Run in UI mode (best for debugging)
npm run test:ui
```

### Running Specific Tests

```bash
# By tag
npm run test:tag "@smoke"
npm run test:tag "@login"

# By environment
npm run cucumber:dev
npm run cucumber:uat
npm run cucumber:pvt

# Specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Single file
npm run test:file tests/login.spec.ts
```

### View Reports

```bash
# Open HTML report
npm run test:report

# This opens a local server showing:
# - Test results
# - Execution timeline
# - Screenshots/videos
# - Error details
```

## Troubleshooting Installation Issues

### Issue: npm install fails

**Solution 1**: Clear npm cache
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Solution 2**: Use npm ci instead
```bash
npm ci
```

**Solution 3**: Update npm
```bash
npm install -g npm@latest
```

### Issue: Playwright install fails

**Solution**: Install system dependencies (Linux only)
```bash
npx playwright install-deps
```

### Issue: Port already in use

**Solution**: Find and kill process
```bash
# macOS/Linux
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: EACCES permission denied

**Solution**: Fix npm permissions
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

### Issue: TypeScript errors

**Solution**: Rebuild TypeScript
```bash
npm run lint
npm cache clean --force
npm install
```

## Verify Installation

Run this command to verify everything is set up correctly:

```bash
npm run lint && npm test -- --dry-run
```

Expected output:
- ✅ No TypeScript compilation errors
- ✅ Test list shows without running
- ✅ All browsers listed

## First Time Setup Checklist

- [ ] Node.js and npm installed and verified
- [ ] Project directory created
- [ ] npm dependencies installed
- [ ] Playwright browsers installed
- [ ] .env file configured with URLs and credentials
- [ ] `npm run lint` passes
- [ ] `npm test` runs without errors
- [ ] `npm run test:report` opens HTML report
- [ ] Able to see test results and screenshots

## Development Setup

### Recommended VS Code Extensions

```
extensions.json contains recommended extensions:
- Playwright Test for VS Code
- Cucumber (Gherkin) Full Support
- TypeScript Vue Plugin
- Thunder Client (for API testing)
```

Install them with:
```bash
code --install-extension ms-playwright.playwright
code --install-extension cucumberopen.cucumber-official
```

### IDE Configuration

VS Code will automatically use:
- `tsconfig.json` for TypeScript settings
- `playwright.config.ts` for test configuration
- `.env` for environment variables

## Environment Variables Deep Dive

### Timeouts

```env
TIMEOUT=30000              # 30 seconds for actions
                          # Increase for slow apps
                          # Decrease for fast feedback
```

### Headless Mode

```env
HEADLESS=true            # No browser UI
HEADLESS=false           # See browser (debugging)
```

### Performance Settings

```env
SLOW_MO=0                # Normal speed
SLOW_MO=1000             # 1 second delay per action (debugging)
```

### Retries (for CI only)

```env
RETRIES=0                # No retries (development)
RETRIES=3                # Retry up to 3 times (CI)
```

## Running in CI/CD

### GitHub Actions

The project includes `.github/workflows/e2e-tests.yml` for CI/CD.

```bash
# Simulate CI environment locally
ENVIRONMENT=dev \
HEADLESS=true \
CI=true \
npm test
```

### Docker (Optional)

```dockerfile
FROM mcr.microsoft.com/playwright:v1.40.0-focal

WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "test"]
```

## Performance Tuning

### For Faster Tests

```bash
# Run in parallel (default)
npm test

# Use single worker (slower but more stable)
npm test -- --workers=1
```

### For Stability

```bash
# Increase timeouts
TIMEOUT=60000 npm test

# Use debug mode
npm run test:debug

# Run single test
npm run test:tag "@smoke"
```

## Next Steps

1. **Read Quick Start**: Review [QUICKSTART.md](QUICKSTART.md)
2. **Create First Test**: Follow [ADDING_TESTS.md](ADDING_TESTS.md)
3. **Explore Examples**: Check `features/` and `tests/` directories
4. **Read Full Guide**: See [README.md](README.md)

## Support & Resources

- **Playwright Docs**: https://playwright.dev
- **Cucumber Docs**: https://cucumber.io
- **TypeScript Docs**: https://www.typescriptlang.org
- **npm Docs**: https://docs.npmjs.com

## Quick Commands Reference

```bash
# Setup
npm install                  # Install dependencies
npx playwright install       # Install browsers

# Run tests
npm test                    # Run all tests
npm run test:headed        # With browser visible
npm run test:debug         # Debug mode
npm run test:ui            # Interactive UI mode

# Specific tests
npm run test:tag "@smoke"  # By tag
npm run test:chromium      # Specific browser
npm run cucumber:dev       # By environment

# Reports & Cleanup
npm run test:report        # Open HTML report
npm run clean             # Delete test artifacts

# Development
npm run lint              # Check TypeScript
npm run format            # Format code (if prettier configured)
```

---

**Installation Complete!** 🎉

You're now ready to write and run automation tests. Start with:

```bash
npm run test:ui
```

This opens an interactive UI where you can run tests visually.

For detailed information, read [README.md](README.md) and [QUICKSTART.md](QUICKSTART.md).
