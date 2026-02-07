import { test, expect } from '@playwright/test';
import LoginPage from '@pages/LoginPage';
import DashboardPage from '@pages/DashboardPage';
import ConfigManager from '@config/ConfigManager';
import Logger from '@utils/Logger';

test.describe('Dashboard Tests', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    Logger.section('Test Setup');
    ConfigManager.printConfig();
    
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    
    // Login before each test
    await loginPage.navigateToLoginPage();
    await loginPage.loginWithDefaultCredentials();
  });

  test('@functional @dashboard - Dashboard loads after login', async ({ page }) => {
    Logger.section('Test: Dashboard Load');
    
    const isDashboardLoaded = await dashboardPage.verifyDashboardLoaded();
    expect(isDashboardLoaded).toBe(true);
    
    Logger.success('Dashboard loaded successfully');
  });

  test('@functional @dashboard - User profile is visible', async ({ page }) => {
    Logger.section('Test: User Profile Visibility');
    
    await dashboardPage.waitForDashboardLoad();
    const userName = await dashboardPage.getUserName();
    
    expect(userName).toBeTruthy();
    expect(userName.length).toBeGreaterThan(0);
    
    Logger.success(`User profile visible: ${userName}`);
  });

  test('@regression @dashboard - Welcome message is displayed', async ({ page }) => {
    Logger.section('Test: Welcome Message');
    
    const welcomeMessage = await dashboardPage.getWelcomeMessage();
    expect(welcomeMessage).toContain('Welcome');
    
    Logger.success(`Welcome message: ${welcomeMessage}`);
  });

  test('@functional @dashboard - Sidebar menu is visible', async ({ page }) => {
    Logger.section('Test: Sidebar Menu');
    
    const isSidebarVisible = await dashboardPage.isSidebarVisible();
    expect(isSidebarVisible).toBe(true);
    
    Logger.success('Sidebar menu is visible');
  });

  test('@regression @dashboard - Logout functionality', async ({ page }) => {
    Logger.section('Test: Logout');
    
    await dashboardPage.waitForDashboardLoad();
    await dashboardPage.logout();
    
    // Verify redirected to login page
    const currentURL = await loginPage.getCurrentURL();
    expect(currentURL).toContain('login');
    
    Logger.success('Logout successful');
  });

  test('@functional @dashboard - Menu items are available', async ({ page }) => {
    Logger.section('Test: Menu Items');
    
    await dashboardPage.waitForDashboardLoad();
    const menuItems = await dashboardPage.getMenuItems();
    
    expect(menuItems.length).toBeGreaterThan(0);
    Logger.success(`Menu items found: ${menuItems.length}`);
  });

  test('@regression @dashboard - User is logged in state', async ({ page }) => {
    Logger.section('Test: Logged In State');
    
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBe(true);
    
    const isLogoutVisible = await dashboardPage.isLogoutButtonVisible();
    expect(isLogoutVisible).toBe(true);
    
    Logger.success('User is in logged in state');
  });
});
