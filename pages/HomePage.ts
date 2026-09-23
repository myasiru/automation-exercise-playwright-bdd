import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // ==========================================
  // LOCATORS
  // ==========================================
  private readonly logo = 'div.logo a img';
  private readonly headerMenu = '.shop-menu';
  private readonly homeNavLink = '.shop-menu a[href="/"]';
  private readonly productsNavLink = '.shop-menu a[href="/products"]';
  private readonly cartNavLink = '.shop-menu a[href="/view_cart"]';
  private readonly signupLoginNavLink = '.shop-menu a[href="/login"]';

  // Slider Carousel
  private readonly sliderCarousel = '#slider-carousel';
  private readonly activeSliderItem = '#slider-carousel .carousel-inner .item.active';
  private readonly sliderNextButton = '#slider-carousel .right.control-carousel';
  private readonly sliderPrevButton = '#slider-carousel .left.control-carousel';

  // Category Sidebar
  private readonly categorySidebarTitle = '.category-products';
  private readonly womenCategoryAccordion = 'a[href="#Women"]';
  private readonly menCategoryAccordion = 'a[href="#Men"]';
  private readonly kidsCategoryAccordion = 'a[href="#Kids"]';
  private readonly womenPanel = '#Women';
  private readonly menPanel = '#Men';
  private readonly kidsPanel = '#Kids';
  private readonly womenDressSubCategory = '#Women a[href="/category_products/1"]';
  private readonly womenTopsSubCategory = '#Women a[href="/category_products/2"]';
  private readonly categoryTitleHeader = '.features_items h2.title';

  // Features Items
  private readonly featuresItemsSection = '.features_items';
  private readonly featuresItemsTitle = '.features_items h2.title';
  private readonly productCards = '.features_items .col-sm-4';

  // Footer & Subscription
  private readonly footerSection = '#footer';
  private readonly subscriptionHeading = '.single-widget h2:has-text("Subscription")';
  private readonly subscriptionEmailInput = '#susbscribe_email';
  private readonly subscriptionSubmitButton = '#subscribe';
  private readonly subscriptionSuccessAlert = '#success-subscribe .alert-success';

  // Recommended Items Carousel
  private readonly recommendedItemsSection = '.recommended_items';
  private readonly recommendedItemsTitle = '.recommended_items h2.title';
  private readonly recommendedCarousel = '#recommended-item-carousel';
  private readonly recommendedActiveItem = '#recommended-item-carousel .item.active .productinfo p';
  private readonly recommendedNextControl = '#recommended-item-carousel a.right.recommended-item-control';
  private readonly recommendedPrevControl = '#recommended-item-carousel a.left.recommended-item-control';

  constructor(page: Page) {
    super(page);
  }

  // ==========================================
  // PAGE ACTIONS & VERIFICATIONS
  // ==========================================

  public async navigateToHomePage(baseUrl: string): Promise<void> {
    await this.navigateTo(baseUrl);
  }

  public async isHomePageLoaded(): Promise<boolean> {
    const isLogoVisible = await this.isElementVisible(this.logo);
    const isSliderVisible = await this.isElementVisible(this.sliderCarousel);
    return isLogoVisible && isSliderVisible;
  }

  public async isSliderVisible(): Promise<boolean> {
    return await this.isElementVisible(this.sliderCarousel, 10000);
  }

  public async isCategorySidebarVisible(): Promise<boolean> {
    return await this.isElementVisible(this.categorySidebarTitle, 10000);
  }

  public async isFeaturesItemsVisible(): Promise<boolean> {
    return await this.isElementVisible(this.featuresItemsSection, 10000);
  }

  public async verifyKeyHomeElementsVisible(): Promise<boolean> {
    const logoVisible = await this.isElementVisible(this.logo, 5000);
    const sliderVisible = await this.isElementVisible(this.sliderCarousel, 5000);
    const categoryVisible = await this.isElementVisible(this.categorySidebarTitle, 5000);
    const featuresVisible = await this.isElementVisible(this.featuresItemsSection, 5000);
    return logoVisible && sliderVisible && categoryVisible && featuresVisible;
  }

  public async clickSignupLoginLink(): Promise<void> {
    await this.clickElement(this.signupLoginNavLink);
  }

  public async clickProductsLink(): Promise<void> {
    await this.clickElement(this.productsNavLink);
  }

  public async clickCartLink(): Promise<void> {
    await this.clickElement(this.cartNavLink);
  }

  // ==========================================
  // SUBSCRIPTION METHODS
  // ==========================================

  public async scrollToFooter(): Promise<void> {
    await this.scrollToElement(this.footerSection);
  }

  public async isSubscriptionHeadingVisible(): Promise<boolean> {
    return await this.isElementVisible(this.subscriptionHeading);
  }

  public async subscribeWithEmail(email: string): Promise<void> {
    await this.fillInput(this.subscriptionEmailInput, email);
    await this.clickElement(this.subscriptionSubmitButton);
  }

  public async isSubscriptionSuccessVisible(): Promise<boolean> {
    return await this.isElementVisible(this.subscriptionSuccessAlert, 10000);
  }

  public async getSubscriptionSuccessMessage(): Promise<string> {
    return await this.getElementText(this.subscriptionSuccessAlert);
  }

  // ==========================================
  // CATEGORY SIDEBAR METHODS
  // ==========================================

  public async clickCategory(categoryName: 'Women' | 'Men' | 'Kids'): Promise<void> {
    let selector = this.womenCategoryAccordion;
    if (categoryName === 'Men') selector = this.menCategoryAccordion;
    if (categoryName === 'Kids') selector = this.kidsCategoryAccordion;

    await this.clickElement(selector);
  }

  public async isCategoryPanelExpanded(categoryName: 'Women' | 'Men' | 'Kids'): Promise<boolean> {
    let panelSelector = this.womenPanel;
    if (categoryName === 'Men') panelSelector = this.menPanel;
    if (categoryName === 'Kids') panelSelector = this.kidsPanel;

    const locator = this.getLocator(panelSelector);
    await locator.waitFor({ state: 'visible', timeout: 5000 });
    return await locator.isVisible();
  }

  public async clickSubCategory(subCategory: 'Dress' | 'Tops'): Promise<void> {
    if (subCategory === 'Dress') {
      await this.clickElement(this.womenDressSubCategory);
    } else {
      await this.clickElement(this.womenTopsSubCategory);
    }
  }

  public async getCategoryTitleHeaderText(): Promise<string> {
    return await this.getElementText(this.categoryTitleHeader);
  }

  // ==========================================
  // RECOMMENDED ITEMS CAROUSEL METHODS
  // ==========================================

  public async scrollToRecommendedItems(): Promise<void> {
    await this.scrollToElement(this.recommendedCarousel);
    await this.sleep(800);
  }

  public async isRecommendedItemsVisible(): Promise<boolean> {
    return await this.isElementVisible(this.recommendedItemsSection);
  }

  public async getRecommendedCarouselActiveItemText(): Promise<string> {
    await this.sleep(1200);
    const activeItem = this.page.locator(this.recommendedActiveItem).first();
    await activeItem.waitFor({ state: 'attached', timeout: 10000 });
    const text = await activeItem.textContent();
    return text ? text.trim() : '';
  }

  public async clickRecommendedNext(): Promise<void> {
    await this.clickElement(this.recommendedNextControl);
    await this.sleep(1500);
  }

  public async clickRecommendedPrev(): Promise<void> {
    await this.clickElement(this.recommendedPrevControl);
    await this.sleep(1000);
  }
}
