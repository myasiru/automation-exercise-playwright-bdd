@products
Feature: Products and Catalog Validations
  As a customer of Automation Exercise
  I want to view products, search for items, filter by categories and brands, and add items to cart
  So that I can find products and complete my shopping journey

  Background:
    Given I navigate to the Automation Exercise homepage
    When I click on the "Products" navigation button
    Then the "ALL PRODUCTS" page should be displayed

  @smoke @regression
  Scenario: Verify All Products page and product detail page navigation
    Given the product list is visible with items
    When I click on "View Product" for the first product
    Then the product detail page should be loaded with name, category, price, availability, condition, and brand

  @regression
  Scenario: Search Product and verify search results
    When I search for product "Top"
    Then the "SEARCHED PRODUCTS" section should be displayed
    And all displayed product cards should be visible in search results

  @regression
  Scenario: Filter products by Category and Brand
    When I filter products by "Women" category and "Dress" sub-category
    Then the product catalog title should be "WOMEN - DRESS PRODUCTS"
    When I filter products by brand "Polo"
    Then the product catalog title should contain "BRAND - POLO PRODUCTS"

  @regression
  Scenario: Add product to cart and verify modal confirmation
    When I add the first product to the cart
    Then the cart confirmation modal should appear with title "Added!"
    And the modal should confirm "Your product has been added to cart."
    When I click on the continue shopping button in the modal
    Then the cart confirmation modal should be closed
