Feature: Complete Login Workflow
  As a user
  I want to authenticate myself
  So that I can access protected features

  Background:
    Given user is on the login page

  @smoke @critical @dev @uat1 @pvt
  Scenario: Complete successful login flow
    When user enters username as "valid@example.com"
    And user enters password as "ValidPass123"
    And user clicks the login button
    Then user should see a success message
    And page title should contain "Dashboard"
    And user should be redirected to "dashboard"

  @regression @login @validation
  Scenario: Validate required fields
    When user clicks the login button
    Then user should see an error message
    And error message should contain "required"

  @regression @security
  Scenario: Failed attempt with locked account
    When user enters username as "locked@example.com"
    And user enters password as "password123"
    And user clicks the login button
    Then user should see an error message
    And error message should contain "locked"

  @regression @session
  Scenario: Session timeout handling
    When user enters username as "user@example.com"
    And user enters password as "password123"
    And user clicks the login button
    And user should see a success message
    Then login form should be displayed

  @dev-only @regression
  Scenario: SQL Injection attempt prevention
    When user enters username as "admin' --"
    And user enters password as "password' OR '1'='1"
    And user clicks the login button
    Then user should see an error message
    And error message should contain "Invalid credentials"

  @functional @accessibility
  Scenario: Login form accessibility
    Then login form should be displayed
    And page title should contain "Login"

  @regression @data-driven
  Scenario Outline: Multiple login scenarios
    Given user is on the login page
    When user enters username as "<username>"
    And user enters password as "<password>"
    And user clicks the login button
    Then user should see a "<result>" message
    And user should be redirected to "<redirect_url>"

    Examples:
      | username              | password       | result  | redirect_url |
      | valid@example.com     | correct123     | success | dashboard    |
      | invalid@example.com   | wrongpass      | error   | login        |
      | expired@example.com   | password123    | error   | login        |
      | admin@example.com     | admin123       | success | dashboard    |
      | user@example.com      | pass           | error   | login        |

  @regression @recovery
  Scenario: Password recovery flow
    When user clicks the forgot password link
    Then page title should contain "Reset Password"

  @regression @ui
  Scenario: Remember me functionality
    When user checks the remember me checkbox
    And user enters username as "user@example.com"
    And user enters password as "password123"
    And user clicks the login button
    Then user should see a success message
