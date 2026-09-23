import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class SignupLoginPage extends BasePage {
  // ==========================================
  // LOCATORS
  // ==========================================

  // Login Form
  private readonly loginHeading = '.login-form h2';
  private readonly loginEmailInput = '[data-qa="login-email"]';
  private readonly loginPasswordInput = '[data-qa="login-password"]';
  private readonly loginButton = '[data-qa="login-button"]';
  private readonly loginErrorMessage = '.login-form form p, .login-form p';

  // Signup Form
  private readonly signupHeading = '.signup-form h2';
  private readonly signupNameInput = '[data-qa="signup-name"]';
  private readonly signupEmailInput = '[data-qa="signup-email"]';
  private readonly signupButton = '[data-qa="signup-button"]';
  private readonly signupErrorMessage = '.signup-form form p, .signup-form p';

  // Logged-in State Elements
  private readonly loggedInAsText = '.shop-menu li a:has-text("Logged in as")';
  private readonly logoutLink = '.shop-menu a[href="/logout"]';
  private readonly deleteAccountLink = '.shop-menu a[href="/delete_account"]';

  constructor(page: Page) {
    super(page);
  }

  // ==========================================
  // PAGE VERIFICATIONS
  // ==========================================

  public async isLoginPageLoaded(): Promise<boolean> {
    try {
      await this.waitForElement(this.loginHeading, 'visible', 15000);
      const isLoginVisible = await this.isElementVisible(this.loginHeading);
      const isSignupVisible = await this.isElementVisible(this.signupHeading);
      return isLoginVisible && isSignupVisible;
    } catch {
      return false;
    }
  }

  public async getLoginHeadingText(): Promise<string> {
    return await this.getElementText(this.loginHeading);
  }

  public async getSignupHeadingText(): Promise<string> {
    return await this.getElementText(this.signupHeading);
  }

  // ==========================================
  // LOGIN ACTIONS
  // ==========================================

  public async enterLoginEmail(email: string): Promise<void> {
    await this.fillInput(this.loginEmailInput, email);
  }

  public async enterLoginPassword(password: string): Promise<void> {
    await this.fillInput(this.loginPasswordInput, password);
  }

  public async clickLoginButton(): Promise<void> {
    await this.clickElement(this.loginButton);
  }

  public async loginWithCredentials(email: string, password: string): Promise<void> {
    await this.enterLoginEmail(email);
    await this.enterLoginPassword(password);
    await this.clickLoginButton();
  }

  public async getLoginErrorMessage(): Promise<string> {
    return await this.getElementText(this.loginErrorMessage);
  }

  public async isLoginErrorVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loginErrorMessage);
  }

  // ==========================================
  // SIGNUP ACTIONS
  // ==========================================

  public async enterSignupName(name: string): Promise<void> {
    await this.fillInput(this.signupNameInput, name);
  }

  public async enterSignupEmail(email: string): Promise<void> {
    await this.fillInput(this.signupEmailInput, email);
  }

  public async clickSignupButton(): Promise<void> {
    await this.clickElement(this.signupButton);
  }

  public async signupWithDetails(name: string, email: string): Promise<void> {
    await this.enterSignupName(name);
    await this.enterSignupEmail(email);
    await this.clickSignupButton();
  }

  public async getSignupErrorMessage(): Promise<string> {
    return await this.getElementText(this.signupErrorMessage);
  }

  public async isSignupErrorVisible(): Promise<boolean> {
    return await this.isElementVisible(this.signupErrorMessage);
  }

  // ==========================================
  // LOGGED-IN STATE & NAVIGATION
  // ==========================================

  public async isLoggedInAsUserVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loggedInAsText);
  }

  public async getLoggedInUserText(): Promise<string> {
    return await this.getElementText(this.loggedInAsText);
  }

  public async clickLogout(): Promise<void> {
    await this.clickElement(this.logoutLink);
  }

  public async isLogoutVisible(): Promise<boolean> {
    return await this.isElementVisible(this.logoutLink);
  }
}
