@home
Feature: Home Page Validations
  As a customer of Automation Exercise
  I want to browse the homepage and its key components
  So that I can explore categories, products, carousels, and subscribe to newsletters

  Background:
    Given I navigate to the Automation Exercise homepage

  @smoke @regression
  Scenario: Verify Homepage launches successfully and key elements are visible
    Then the homepage should be displayed with title "Automation Exercise"
    And the main navigation header and logo should be visible
    And the home slider carousel should be visible
    And the left category sidebar should be visible
    And the features items section should be visible

  @regression
  Scenario: Verify Subscription in footer with valid email
    When I scroll down to the footer section
    Then the "SUBSCRIPTION" heading should be visible in the footer
    When I enter subscription email "test_subscriber@example.com" and click subscribe
    Then the subscription success message "You have been successfully subscribed!" should be visible

  @regression
  Scenario: Verify category sidebar navigation expands correctly
    When I click on the "Women" category in the sidebar
    Then the "Women" category accordion should expand
    When I click on the "Dress" sub-category link under "Women"
    Then the category title should be "WOMEN - DRESS PRODUCTS"

  @regression
  Scenario: Verify recommended items carousel navigation
    When I scroll down to the recommended items section
    Then the "RECOMMENDED ITEMS" heading should be visible
    When I click the next arrow on the recommended items carousel
    Then the carousel should advance to show active recommended products
