@login
Feature: Signup and Login Validations
  As a registered or new user
  I want to access the login and signup page
  So that I can log in, register, and see proper validation messages for invalid inputs

  Background:
    Given I navigate to the Automation Exercise homepage
    When I click on the "Signup / Login" navigation button
    Then the login and signup forms should be displayed

  @smoke @regression
  Scenario: Login User with correct email and password
    When I enter valid login email and valid login password
    And I click on the login button
    Then I should be logged in and see "Logged in as" user label

  @regression
  Scenario: Login User with incorrect email and password
    When I enter login email "invalid_user_9999@testnonexistent.com" and password "WrongPassword!@#"
    And I click on the login button
    Then I should see the login error message "Your email or password is incorrect!"

  @regression
  Scenario: Register User with existing email
    When I enter signup name "Existing User" and existing email "test@test.com"
    And I click on the signup button
    Then I should see the signup error message "Email Address already exist!"

  @regression
  Scenario Outline: Data-driven login validation using Examples table
    When I enter login email "<email>" and password "<password>"
    And I click on the login button
    Then I should see the login error message "<errorMessage>"

    Examples:
      | email                                 | password               | errorMessage                            |
      | invalid_user_101@testnonexistent.com  | WrongPassword123       | Your email or password is incorrect!    |
      | unknown_customer_502@example.com      | AnotherWrongPassword!  | Your email or password is incorrect!    |
      | wrong_credentials_777@fakehost.org    | PasswordMismatch#2024  | Your email or password is incorrect!    |
