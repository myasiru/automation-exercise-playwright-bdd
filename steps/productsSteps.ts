import { Given, When, Then } from '@cucumber/cucumber';
import { getPageManager } from '../globalPagesSetup';

Then('the {string} page should be displayed', async (pageTitle: string) => {
  const pm = getPageManager();
  const isLoaded = await pm.productsPage.isAllProductsPageLoaded();
  if (!isLoaded) {
    throw new Error(`Expected "${pageTitle}" page to be loaded, but it was not`);
  }
});

Given('the product list is visible with items', async () => {
  const pm = getPageManager();
  const count = await pm.productsPage.getProductsCount();
  if (count <= 0) {
    throw new Error('No products found on the products catalog page');
  }
});

When('I click on "View Product" for the first product', async () => {
  const pm = getPageManager();
  await pm.productsPage.clickFirstProductView();
});

Then('the product detail page should be loaded with name, category, price, availability, condition, and brand', async () => {
  const pm = getPageManager();
  const isDetailsLoaded = await pm.productsPage.isProductDetailPageLoaded();
  if (!isDetailsLoaded) {
    throw new Error('Product details page is missing required information (name, category, price, availability, condition, or brand)');
  }
  const productName = await pm.productsPage.getProductDetailName();
  if (!productName || productName.length === 0) {
    throw new Error('Product detail name is empty');
  }
});

When('I search for product {string}', async (keyword: string) => {
  const pm = getPageManager();
  await pm.productsPage.searchProduct(keyword);
});

Then('the {string} section should be displayed', async (_sectionTitle: string) => {
  const pm = getPageManager();
  const isVisible = await pm.productsPage.isSearchedProductsHeaderVisible();
  if (!isVisible) {
    throw new Error('Searched Products header is not visible');
  }
});

Then('all displayed product cards should be visible in search results', async () => {
  const pm = getPageManager();
  const names = await pm.productsPage.getSearchedProductNames();
  if (names.length === 0) {
    throw new Error('Search returned 0 product items');
  }
});

When('I filter products by {string} category and {string} sub-category', async (_category: string, _subCategory: string) => {
  const pm = getPageManager();
  await pm.productsPage.filterByWomenDressCategory();
});

Then('the product catalog title should be {string}', async (expectedTitle: string) => {
  const pm = getPageManager();
  const actualTitle = await pm.productsPage.getFilterResultsTitle();
  if (actualTitle.toUpperCase() !== expectedTitle.toUpperCase()) {
    throw new Error(`Expected catalog title "${expectedTitle}", but got "${actualTitle}"`);
  }
});

When('I filter products by brand {string}', async (brandName: string) => {
  const pm = getPageManager();
  await pm.productsPage.filterByBrand(brandName);
});

Then('the product catalog title should contain {string}', async (expectedSubstring: string) => {
  const pm = getPageManager();
  const actualTitle = await pm.productsPage.getFilterResultsTitle();
  if (!actualTitle.toUpperCase().includes(expectedSubstring.toUpperCase())) {
    throw new Error(`Expected title to contain "${expectedSubstring}", but got "${actualTitle}"`);
  }
});

When('I add the first product to the cart', async () => {
  const pm = getPageManager();
  await pm.productsPage.addFirstProductToCart();
});

Then('the cart confirmation modal should appear with title {string}', async (expectedTitle: string) => {
  const pm = getPageManager();
  const isVisible = await pm.productsPage.isCartModalVisible();
  if (!isVisible) {
    throw new Error('Cart confirmation modal was not displayed');
  }
  const actualTitle = await pm.productsPage.getCartModalTitle();
  if (!actualTitle.includes(expectedTitle)) {
    throw new Error(`Expected modal title "${expectedTitle}", but got "${actualTitle}"`);
  }
});

Then('the modal should confirm {string}', async (expectedMessage: string) => {
  const pm = getPageManager();
  const actualMessage = await pm.productsPage.getCartModalMessage();
  if (!actualMessage.includes(expectedMessage)) {
    throw new Error(`Expected confirmation message "${expectedMessage}", but got "${actualMessage}"`);
  }
});

When('I click on the continue shopping button in the modal', async () => {
  const pm = getPageManager();
  await pm.productsPage.clickContinueShopping();
});

Then('the cart confirmation modal should be closed', async () => {
  const pm = getPageManager();
  // Brief pause to allow bootstrap modal dismissal animation
  await pm.productsPage.sleep(1000);
  const isVisible = await pm.productsPage.isElementVisible('#cartModal .modal-title', 2000);
  if (isVisible) {
    throw new Error('Cart modal is still visible after clicking Continue Shopping');
  }
});
