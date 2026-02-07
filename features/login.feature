Feature: User Login Functionality
  As a user
  I want to login with my credentials
  So that I can access the application

  @smoke @dev @uat1 @pvt @login
  Scenario: Successful login with valid credentials
    Given user is on the login page
    When user enters username as "user@example.com"
    And user enters password as "password123"
    And user clicks the login button
    Then user should see a success message
    And user should be redirected to "dashboard"

  @smoke @dev @uat1 @pvt @login
  Scenario: Unsuccessful login with invalid credentials
    Given user is on the login page
    When user enters username as "invalid@example.com"
    And user enters password as "wrongpassword"
    And user clicks the login button
    Then user should see an error message
    And error message should contain "Invalid credentials"

  @dev @uat1 @pvt @login
  Scenario: Login form validation with empty username
    Given user is on the login page
    When user enters password as "password123"
    And user clicks the login button
    Then user should see an error message

  @dev @uat1 @pvt @login
  Scenario: Login with default credentials
    Given user is on the login page
    When user logs in with default credentials
    Then user should be redirected to "dashboard"

  @regression @login
  Scenario: Remember me functionality
    Given user is on the login page
    When user enters username as "user@example.com"
    And user enters password as "password123"
    And user checks the remember me checkbox
    And user clicks the login button
    Then user should see a success message

  @smoke @dev @uat1 @pvt @login
  Scenario Outline: Multiple credential scenarios
    Given user is on the login page
    When user enters username as "<username>"
    And user enters password as "<password>"
    And user clicks the login button
    Then user should see a "<result>" message

    Examples:
      | username             | password      | result  |
      | valid@example.com    | password123   | success |
      | invalid@example.com  | wrongpassword | error   |
      | user@example.com     | pass123       | error   |
