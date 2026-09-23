import { Page, Locator } from 'playwright';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  // ==========================================
  // LOCATORS
  // ==========================================

  // Page Header & Structure
  private readonly allProductsTitle = '.features_items h2.title';
  private readonly productList = '.features_items .col-sm-4';
  private readonly productCards = '.features_items .single-products';
  private readonly firstProductViewLink = '.choose a[href*="/product_details/"]';

  // Search Elements
  private readonly searchInput = '#search_product';
  private readonly searchButton = '#submit_search';
  private readonly searchedProductsTitle = '.features_items h2.title';
  private readonly searchedProductNames = '.features_items .productinfo p';

  // Product Details Page Locators
  private readonly productDetailName = '.product-information h2';
  private readonly productDetailCategory = '.product-information p:has-text("Category:")';
  private readonly productDetailPrice = '.product-information span span';
  private readonly productDetailAvailability = '.product-information p:has-text("Availability:")';
  private readonly productDetailCondition = '.product-information p:has-text("Condition:")';
  private readonly productDetailBrand = '.product-information p:has-text("Brand:")';
  private readonly productQuantityInput = '#quantity';
  private readonly detailAddToCartButton = 'button.cart';

  // Category & Brand Filter Locators
  private readonly womenCategory = 'a[href="#Women"]';
  private readonly womenDressSubCategory = '#Women a[href="/category_products/1"]';
  private readonly categoryHeaderTitle = '.features_items h2.title';
  private readonly brandList = '.brands-name ul li a';
  private readonly poloBrandLink = '.brands-name a[href="/brand_products/Polo"]';

  // Add to Cart & Modal Locators
  private readonly firstAddToCartButton = '.features_items .productinfo a.add-to-cart';
  private readonly cartModal = '#cartModal';
  private readonly cartModalTitle = '#cartModal .modal-title';
  private readonly cartModalMessage = '#cartModal .modal-body p:first-child';
  private readonly viewCartModalLink = '#cartModal a[href="/view_cart"]';
  private readonly continueShoppingModalButton = '#cartModal .close-modal';

  constructor(page: Page) {
    super(page);
  }

  // ==========================================
  // ALL PRODUCTS & DETAILS ACTIONS
  // ==========================================

  public async isAllProductsPageLoaded(): Promise<boolean> {
    const isTitleVisible = await this.isElementVisible(this.allProductsTitle);
    const titleText = await this.getElementText(this.allProductsTitle);
    return isTitleVisible && titleText.toUpperCase().includes('ALL PRODUCTS');
  }

  public async getProductsCount(): Promise<number> {
    return await this.getElementCount(this.productList);
  }

  public async clickFirstProductView(): Promise<void> {
    const firstView = this.page.locator(this.firstProductViewLink).first();
    await firstView.click();
  }

  public async isProductDetailPageLoaded(): Promise<boolean> {
    const nameVisible = await this.isElementVisible(this.productDetailName);
    const categoryVisible = await this.isElementVisible(this.productDetailCategory);
    const priceVisible = await this.isElementVisible(this.productDetailPrice);
    const availabilityVisible = await this.isElementVisible(this.productDetailAvailability);
    const conditionVisible = await this.isElementVisible(this.productDetailCondition);
    const brandVisible = await this.isElementVisible(this.productDetailBrand);

    return nameVisible && categoryVisible && priceVisible && availabilityVisible && conditionVisible && brandVisible;
  }

  public async getProductDetailName(): Promise<string> {
    return await this.getElementText(this.productDetailName);
  }

  // ==========================================
  // SEARCH ACTIONS
  // ==========================================

  public async searchProduct(keyword: string): Promise<void> {
    await this.fillInput(this.searchInput, keyword);
    await this.clickElement(this.searchButton);
    await this.waitForPageLoad('domcontentloaded');
  }

  public async isSearchedProductsHeaderVisible(): Promise<boolean> {
    try {
      const titleLocator = this.page.locator(this.searchedProductsTitle);
      await titleLocator.filter({ hasText: /SEARCHED PRODUCTS/i }).waitFor({ state: 'visible', timeout: 15000 });
      const titleText = await titleLocator.textContent();
      return titleText ? titleText.toUpperCase().includes('SEARCHED PRODUCTS') : false;
    } catch {
      return false;
    }
  }

  public async getSearchedProductNames(): Promise<string[]> {
    const locators = this.page.locator(this.searchedProductNames);
    const count = await locators.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await locators.nth(i).textContent();
      if (text) names.push(text.trim());
    }
    return names;
  }

  // ==========================================
  // CATEGORY & BRAND FILTER ACTIONS
  // ==========================================

  public async filterByWomenDressCategory(): Promise<void> {
    const womenAccordion = this.page.locator(this.womenCategory);
    await womenAccordion.scrollIntoViewIfNeeded();
    await womenAccordion.click();
    await this.sleep(1000);

    const dressLink = this.page.locator(this.womenDressSubCategory);
    if (!await dressLink.isVisible()) {
      await womenAccordion.click();
      await this.sleep(1000);
    }
    await dressLink.waitFor({ state: 'visible', timeout: 10000 });
    await dressLink.click();
  }

  public async filterByBrand(brandName: string): Promise<void> {
    const brandLocator = this.page.locator(`.brands-name a[href*="/brand_products/${brandName}"]`);
    await brandLocator.scrollIntoViewIfNeeded();
    await brandLocator.waitFor({ state: 'visible', timeout: 10000 });
    await brandLocator.click();
  }

  public async getFilterResultsTitle(): Promise<string> {
    return await this.getElementText(this.categoryHeaderTitle);
  }

  // ==========================================
  // ADD TO CART & MODAL ACTIONS
  // ==========================================

  public async addFirstProductToCart(): Promise<void> {
    const firstProduct = this.page.locator('.features_items .single-products').first();
    await firstProduct.scrollIntoViewIfNeeded();
    await firstProduct.hover();
    await this.sleep(500);

    const overlayAddBtn = firstProduct.locator('.product-overlay a.add-to-cart');
    if (await overlayAddBtn.isVisible()) {
      await overlayAddBtn.click();
    } else {
      const regularAddBtn = firstProduct.locator('.productinfo a.add-to-cart');
      await regularAddBtn.click({ force: true });
    }
  }

  public async isCartModalVisible(): Promise<boolean> {
    try {
      const modal = this.page.locator(this.cartModal);
      await modal.waitFor({ state: 'visible', timeout: 10000 });
      return await modal.isVisible();
    } catch {
      return false;
    }
  }

  public async getCartModalTitle(): Promise<string> {
    return await this.getElementText(this.cartModalTitle);
  }

  public async getCartModalMessage(): Promise<string> {
    return await this.getElementText(this.cartModalMessage);
  }

  public async clickContinueShopping(): Promise<void> {
    await this.clickElement(this.continueShoppingModalButton);
  }

  public async clickViewCartInModal(): Promise<void> {
    await this.clickElement(this.viewCartModalLink);
  }
}
