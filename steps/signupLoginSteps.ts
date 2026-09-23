import { When, Then } from '@cucumber/cucumber';
import { getPageManager } from '../globalPagesSetup';
import { envConfig } from '../utilities/envConfig';

When('I click on the {string} navigation button', async (buttonName: string) => {
  const pm = getPageManager();
  if (buttonName.includes('Signup / Login')) {
    await pm.homePage.clickSignupLoginLink();
  } else if (buttonName.includes('Products')) {
    await pm.homePage.clickProductsLink();
  } else if (buttonName.includes('Cart')) {
    await pm.homePage.clickCartLink();
  } else {
    throw new Error(`Navigation button "${buttonName}" not recognized`);
  }
});

Then('the login and signup forms should be displayed', async () => {
  const pm = getPageManager();
  const isLoaded = await pm.signupLoginPage.isLoginPageLoaded();
  if (!isLoaded) {
    throw new Error('Login and Signup forms are not visible');
  }
});

When('I enter valid login email and valid login password', async () => {
  const pm = getPageManager();
  const email = envConfig.username || 'test_dev_user@example.com';
  const password = envConfig.password || 'Password123!';
  await pm.signupLoginPage.enterLoginEmail(email);
  await pm.signupLoginPage.enterLoginPassword(password);
});

When('I enter login email {string} and password {string}', async (email: string, pass: string) => {
  const pm = getPageManager();
  await pm.signupLoginPage.enterLoginEmail(email);
  await pm.signupLoginPage.enterLoginPassword(pass);
});

When('I click on the login button', async () => {
  const pm = getPageManager();
  await pm.signupLoginPage.clickLoginButton();
});

Then('I should be logged in and see {string} user label', async (expectedLabel: string) => {
  const pm = getPageManager();
  const isVisible = await pm.signupLoginPage.isLoggedInAsUserVisible();
  if (!isVisible) {
    throw new Error(`Expected "${expectedLabel}" label to be visible, but it was not found`);
  }
  const labelText = await pm.signupLoginPage.getLoggedInUserText();
  if (!labelText.includes(expectedLabel)) {
    throw new Error(`Expected label "${expectedLabel}", but found "${labelText}"`);
  }
});

Then('I should see the login error message {string}', async (expectedMsg: string) => {
  const pm = getPageManager();
  const isVisible = await pm.signupLoginPage.isLoginErrorVisible();
  if (!isVisible) {
    throw new Error('Login error message was not visible');
  }
  const actualMsg = await pm.signupLoginPage.getLoginErrorMessage();
  const cleanActual = actualMsg.replace(/[.!]/g, '').trim().toLowerCase();
  const cleanExpected = expectedMsg.replace(/[.!]/g, '').trim().toLowerCase();
  if (!cleanActual.includes(cleanExpected)) {
    throw new Error(`Expected error message "${expectedMsg}", but got "${actualMsg}"`);
  }
});

When('I enter signup name {string} and existing email {string}', async (name: string, email: string) => {
  const pm = getPageManager();
  await pm.signupLoginPage.enterSignupName(name);
  await pm.signupLoginPage.enterSignupEmail(email);
});

When('I click on the signup button', async () => {
  const pm = getPageManager();
  await pm.signupLoginPage.clickSignupButton();
});

Then('I should see the signup error message {string}', async (expectedMsg: string) => {
  const pm = getPageManager();
  const isVisible = await pm.signupLoginPage.isSignupErrorVisible();
  if (!isVisible) {
    throw new Error('Signup error message element was not visible');
  }
  const actualMsg = await pm.signupLoginPage.getSignupErrorMessage();
  const cleanActual = actualMsg.replace(/[.!]/g, '').trim().toLowerCase();
  const cleanExpected = expectedMsg.replace(/[.!]/g, '').trim().toLowerCase();
  if (!cleanActual.includes(cleanExpected)) {
    throw new Error(`Expected signup error "${expectedMsg}", but got "${actualMsg}"`);
  }
});
