import { Page, Locator } from 'playwright';

/**
 * BasePage provides generalized Playwright wrapper methods for robust, reusable element interactions,
 * wait strategies, page state inspections, scrolling, and error handling across all page objects.
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Helper to resolve either a selector string or an existing Locator into a Locator instance
   */
  public getLocator(selectorOrLocator: string | Locator): Locator {
    if (typeof selectorOrLocator === 'string') {
      return this.page.locator(selectorOrLocator);
    }
    return selectorOrLocator;
  }

  // ==========================================
  // NAVIGATION ACTIONS
  // ==========================================

  public async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  public async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  public async getTitle(): Promise<string> {
    return await this.page.title();
  }

  public async reloadPage(): Promise<void> {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }

  public async goBack(): Promise<void> {
    await this.page.goBack({ waitUntil: 'domcontentloaded' });
  }

  // ==========================================
  // ELEMENT INTERACTION
  // ==========================================

  public async clickElement(
    selectorOrLocator: string | Locator,
    options?: { timeout?: number; force?: boolean }
  ): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible', timeout: options?.timeout || 15000 });
    await locator.scrollIntoViewIfNeeded();
    await locator.click({ force: options?.force, timeout: options?.timeout || 15000 });
  }

  public async fillInput(
    selectorOrLocator: string | Locator,
    text: string,
    options?: { timeout?: number }
  ): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible', timeout: options?.timeout || 15000 });
    await locator.fill(text, { timeout: options?.timeout || 15000 });
  }

  public async clearAndFill(
    selectorOrLocator: string | Locator,
    text: string,
    options?: { timeout?: number }
  ): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible', timeout: options?.timeout || 15000 });
    await locator.clear();
    await locator.fill(text, { timeout: options?.timeout || 15000 });
  }

  public async selectDropdown(
    selectorOrLocator: string | Locator,
    value: string
  ): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    await locator.selectOption(value);
  }

  public async hoverElement(selectorOrLocator: string | Locator): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    await locator.hover();
  }

  public async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  public async doubleClick(selectorOrLocator: string | Locator): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    await locator.dblclick();
  }

  public async checkElement(selectorOrLocator: string | Locator): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    await locator.check();
  }

  public async uncheckElement(selectorOrLocator: string | Locator): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    await locator.uncheck();
  }

  // ==========================================
  // WAIT STRATEGIES
  // ==========================================

  public async waitForElement(
    selectorOrLocator: string | Locator,
    state: 'attached' | 'detached' | 'visible' | 'hidden' = 'visible',
    timeout = 15000
  ): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state, timeout });
  }

  public async waitForPageLoad(state: 'load' | 'domcontentloaded' | 'networkidle' = 'domcontentloaded'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  public async waitForUrl(urlPattern: string | RegExp, timeout = 15000): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  public async waitForNetworkIdle(timeout = 15000): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  public async sleep(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  // ==========================================
  // SCROLL ACTIONS
  // ==========================================

  public async scrollToElement(selectorOrLocator: string | Locator): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.scrollIntoViewIfNeeded();
  }

  public async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  public async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  // ==========================================
  // ASSERTIONS & INSPECTIONS
  // ==========================================

  public async isElementVisible(
    selectorOrLocator: string | Locator,
    timeout = 5000
  ): Promise<boolean> {
    try {
      const locator = this.getLocator(selectorOrLocator);
      await locator.waitFor({ state: 'visible', timeout });
      return await locator.isVisible();
    } catch {
      return false;
    }
  }

  public async isElementEnabled(selectorOrLocator: string | Locator): Promise<boolean> {
    const locator = this.getLocator(selectorOrLocator);
    return await locator.isEnabled();
  }

  public async getElementText(
    selectorOrLocator: string | Locator,
    timeout = 10000
  ): Promise<string> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible', timeout });
    const text = await locator.textContent();
    return text ? text.trim() : '';
  }

  public async getElementAttribute(
    selectorOrLocator: string | Locator,
    attribute: string
  ): Promise<string | null> {
    const locator = this.getLocator(selectorOrLocator);
    return await locator.getAttribute(attribute);
  }

  public async getElementCount(selectorOrLocator: string | Locator): Promise<number> {
    const locator = this.getLocator(selectorOrLocator);
    return await locator.count();
  }

  // ==========================================
  // UTILITIES & SCREENSHOTS
  // ==========================================

  public async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({
      path: `screenshots/${name}-${Date.now()}.png`,
      fullPage: true
    });
  }

  public getRawPage(): Page {
    return this.page;
  }
}
