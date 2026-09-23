import { Page } from 'playwright';
import { BasePage } from './pages/BasePage';
import { HomePage } from './pages/HomePage';
import { SignupLoginPage } from './pages/SignupLoginPage';
import { ProductsPage } from './pages/ProductsPage';

/**
 * PageManager provides lazy-instantiated and centrally managed access to all Page Objects.
 * Step definitions can cleanly access page objects via this central registry.
 */
export class PageManager {
  private page: Page;
  private _basePage?: BasePage;
  private _homePage?: HomePage;
  private _signupLoginPage?: SignupLoginPage;
  private _productsPage?: ProductsPage;

  constructor(page: Page) {
    this.page = page;
  }

  public get basePage(): BasePage {
    if (!this._basePage) {
      this._basePage = new BasePage(this.page);
    }
    return this._basePage;
  }

  public get homePage(): HomePage {
    if (!this._homePage) {
      this._homePage = new HomePage(this.page);
    }
    return this._homePage;
  }

  public get signupLoginPage(): SignupLoginPage {
    if (!this._signupLoginPage) {
      this._signupLoginPage = new SignupLoginPage(this.page);
    }
    return this._signupLoginPage;
  }

  public get productsPage(): ProductsPage {
    if (!this._productsPage) {
      this._productsPage = new ProductsPage(this.page);
    }
    return this._productsPage;
  }
}

// Global page manager reference accessible by step definitions
let globalPageManager: PageManager;

export const setPageManager = (manager: PageManager): void => {
  globalPageManager = manager;
};

export const getPageManager = (): PageManager => {
  if (!globalPageManager) {
    throw new Error('PageManager has not been initialized. Ensure hooks Before hook has run.');
  }
  return globalPageManager;
};
