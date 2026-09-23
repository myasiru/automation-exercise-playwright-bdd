import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { getPageManager } from '../globalPagesSetup';
import { envConfig } from '../utilities/envConfig';

Given('I navigate to the Automation Exercise homepage', async () => {
  const pm = getPageManager();
  await pm.homePage.navigateToHomePage(envConfig.baseUrl);
});

Then('the homepage should be displayed with title {string}', async (expectedTitle: string) => {
  const pm = getPageManager();
  const actualTitle = await pm.homePage.getTitle();
  if (!actualTitle.includes(expectedTitle)) {
    throw new Error(`Expected page title to include "${expectedTitle}", but got "${actualTitle}"`);
  }
});

Then('the main navigation header and logo should be visible', async () => {
  const pm = getPageManager();
  const isLoaded = await pm.homePage.isHomePageLoaded();
  if (!isLoaded) {
    throw new Error('Home navigation header and logo are not visible');
  }
});

Then('the home slider carousel should be visible', async () => {
  const pm = getPageManager();
  const isVisible = await pm.homePage.isSliderVisible();
  if (!isVisible) {
    throw new Error('Slider carousel is not visible');
  }
});

Then('the left category sidebar should be visible', async () => {
  const pm = getPageManager();
  const isVisible = await pm.homePage.isCategorySidebarVisible();
  if (!isVisible) {
    throw new Error('Left category sidebar is not visible');
  }
});

Then('the features items section should be visible', async () => {
  const pm = getPageManager();
  const isVisible = await pm.homePage.isFeaturesItemsVisible();
  if (!isVisible) {
    throw new Error('Features items section is not visible');
  }
});

When('I scroll down to the footer section', async () => {
  const pm = getPageManager();
  await pm.homePage.scrollToFooter();
});

Then('the {string} heading should be visible in the footer', async (headingText: string) => {
  const pm = getPageManager();
  const isHeadingVisible = await pm.homePage.isSubscriptionHeadingVisible();
  if (!isHeadingVisible) {
    throw new Error(`Footer heading "${headingText}" is not visible`);
  }
});

When('I enter subscription email {string} and click subscribe', async (email: string) => {
  const pm = getPageManager();
  await pm.homePage.subscribeWithEmail(email);
});

Then('the subscription success message {string} should be visible', async (expectedMsg: string) => {
  const pm = getPageManager();
  const isVisible = await pm.homePage.isSubscriptionSuccessVisible();
  if (!isVisible) {
    throw new Error('Subscription success alert was not displayed');
  }
  const actualMsg = await pm.homePage.getSubscriptionSuccessMessage();
  if (!actualMsg.includes(expectedMsg)) {
    throw new Error(`Expected subscription message "${expectedMsg}", but received "${actualMsg}"`);
  }
});

When('I click on the {string} category in the sidebar', async (category: string) => {
  const pm = getPageManager();
  await pm.homePage.clickCategory(category as 'Women' | 'Men' | 'Kids');
});

Then('the {string} category accordion should expand', async (category: string) => {
  const pm = getPageManager();
  const isExpanded = await pm.homePage.isCategoryPanelExpanded(category as 'Women' | 'Men' | 'Kids');
  if (!isExpanded) {
    throw new Error(`Category "${category}" panel did not expand`);
  }
});

When('I click on the {string} sub-category link under {string}', async (subCategory: string, _parentCategory: string) => {
  const pm = getPageManager();
  await pm.homePage.clickSubCategory(subCategory as 'Dress' | 'Tops');
});

Then('the category title should be {string}', async (expectedTitle: string) => {
  const pm = getPageManager();
  const actualTitle = await pm.homePage.getCategoryTitleHeaderText();
  if (actualTitle.toUpperCase() !== expectedTitle.toUpperCase()) {
    throw new Error(`Expected category title "${expectedTitle}", but got "${actualTitle}"`);
  }
});

When('I scroll down to the recommended items section', async () => {
  const pm = getPageManager();
  await pm.homePage.scrollToRecommendedItems();
});

Then('the {string} heading should be visible', async (headingText: string) => {
  const pm = getPageManager();
  const isVisible = await pm.homePage.isRecommendedItemsVisible();
  if (!isVisible) {
    throw new Error(`Section heading "${headingText}" is not visible`);
  }
});

When('I click the next arrow on the recommended items carousel', async () => {
  const pm = getPageManager();
  await pm.homePage.clickRecommendedNext();
});

Then('the carousel should advance to show active recommended products', async () => {
  const pm = getPageManager();
  const activeContent = await pm.homePage.getRecommendedCarouselActiveItemText();
  if (!activeContent || activeContent.length === 0) {
    throw new Error('Active recommended item carousel does not contain product content');
  }
});
