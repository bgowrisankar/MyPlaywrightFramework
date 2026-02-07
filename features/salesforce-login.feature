Feature: Salesforce Sandbox Login
  As a Salesforce user
  I want to login to the sandbox environment
  So that I can access my Salesforce organization

  Background:
    Given user is on the Salesforce login page

  @smoke @salesforce @uat1
  Scenario: Successful login with valid credentials
    When user enters Salesforce username as "valid@sandbox.com"
    And user enters Salesforce password as "ValidPassword123!"
    And user clicks Salesforce login button
    Then user should be logged in to Salesforce
    And Salesforce home page should be displayed

  @smoke @salesforce @uat1
  Scenario: Failed login with invalid credentials
    When user enters Salesforce username as "invalid@sandbox.com"
    And user enters Salesforce password as "WrongPassword123!"
    And user clicks Salesforce login button
    Then user should see Salesforce error message
    And error message should contain "invalid"

  @regression @salesforce @uat1
  Scenario: Empty username validation
    When user enters Salesforce password as "password123"
    And user clicks Salesforce login button
    Then user should see Salesforce error message

  @regression @salesforce @uat1
  Scenario: Empty password validation
    When user enters Salesforce username as "user@sandbox.com"
    And user clicks Salesforce login button
    Then user should see Salesforce error message

  @regression @salesforce @uat1
  Scenario: Login with default credentials
    When user logs in to Salesforce with default credentials
    Then user should be logged in to Salesforce
    And Salesforce home page should be displayed

  @functional @salesforce @uat1
  Scenario: Remember Me checkbox functionality
    When user checks Salesforce remember me checkbox
    And user enters Salesforce username as "user@sandbox.com"
    And user enters Salesforce password as "Password123!"
    And user clicks Salesforce login button
    Then remember me checkbox should remain checked

  @regression @salesforce @uat1
  Scenario: Clear login form
    When user enters Salesforce username as "test@sandbox.com"
    And user enters Salesforce password as "TestPass123!"
    And user clears Salesforce login form
    Then Salesforce username field should be empty
    And Salesforce password field should be empty

  @regression @salesforce @uat1
  Scenario: Forgot password link navigation
    When user clicks Salesforce forgot password link
    Then user should be navigated to password recovery page

  @regression @salesforce @uat1
  Scenario: Salesforce login page elements verification
    Then Salesforce username input should be visible
    And Salesforce password input should be visible
    And Salesforce login button should be visible
    And Salesforce remember me checkbox should be visible
    And Salesforce forgot password link should be visible

  @regression @security @salesforce @uat1
  Scenario Outline: Multiple Salesforce login scenarios
    When user enters Salesforce username as "<username>"
    And user enters Salesforce password as "<password>"
    And user clicks Salesforce login button
    Then user should see Salesforce "<result>" message
    And user should be "<login_status>"

    Examples:
      | username              | password         | result  | login_status |
      | valid@sandbox.com     | ValidPass123!    | success | logged in    |
      | invalid@sandbox.com   | WrongPass123!    | error   | not logged in |
      | test@sandbox.com      | TestPass123!     | error   | not logged in |
