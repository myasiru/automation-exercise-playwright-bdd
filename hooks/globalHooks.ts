import { Before, After, BeforeAll, AfterAll, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, firefox } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';
import { envConfig } from '../utilities/envConfig';
import { PageManager, setPageManager } from '../globalPagesSetup';

// Set default timeout for cucumber steps (60 seconds)
setDefaultTimeout(60 * 1000);

let browser: Browser;
let context: BrowserContext;
let page: Page;

// Ensure output directories exist
BeforeAll(async () => {
  const dirs = ['reports', 'traces', 'screenshots'];
  for (const dir of dirs) {
    const fullPath = path.resolve(process.cwd(), dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  }
});

Before(async function (scenario) {
  const scenarioName = scenario.pickle.name.replace(/[^a-zA-Z0-9_-]/g, '_');

  // ==========================================================================
  // BROWSER INITIALIZATION
  // Default: Chromium / Chrome
  // Firefox configuration is pre-written below. Uncomment to use Firefox.
  // ==========================================================================

  /*
  // --------------------------------------------------------------------------
  // FIREFOX CONFIGURATION (Uncomment below to enable Firefox execution):
  // --------------------------------------------------------------------------
  browser = await firefox.launch({
    headless: envConfig.headless,
    slowMo: envConfig.slowMo,
    args: ['--width=1920', '--height=1080']
  });
  // --------------------------------------------------------------------------
  */

  // Chromium / Chrome Setup (Enabled by default)
  browser = await chromium.launch({
    headless: envConfig.headless,
    slowMo: envConfig.slowMo,
    args: [
      '--disable-dev-shm-usage',
      '--no-sandbox',
      '--disable-gpu',
      '--start-maximized'
    ]
  });

  // Browser Context with tracing and full HD viewport
  context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,
    recordVideo: undefined
  });

  // Enable Playwright Tracing (screenshots, action snapshots, and sources)
  await context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true
  });

  page = await context.newPage();

  // Block intrusive third-party ads that can intercept UI clicks on automationexercise.com
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (
      url.includes('googleads') ||
      url.includes('doubleclick') ||
      url.includes('pagead2') ||
      url.includes('adnxs') ||
      url.includes('analytics')
    ) {
      route.abort();
    } else {
      route.continue();
    }
  });

  // Initialize PageManager and set global instance
  const pageManager = new PageManager(page);
  setPageManager(pageManager);
});

After(async function (scenario) {
  const scenarioName = scenario.pickle.name.replace(/[^a-zA-Z0-9_-]/g, '_');
  const timestamp = Date.now();

  try {
    // Capture screenshot on scenario failure
    if (scenario.result?.status === Status.FAILED) {
      const screenshotPath = path.resolve(process.cwd(), `screenshots/${scenarioName}-${timestamp}.png`);
      const screenshotBuffer = await page.screenshot({
        path: screenshotPath,
        fullPage: true
      });

      // Attach screenshot to the Cucumber HTML report
      this.attach(screenshotBuffer, 'image/png');

      // Stop and export Playwright trace for debugging
      const tracePath = path.resolve(process.cwd(), `traces/${scenarioName}-FAILED-${timestamp}.zip`);
      await context.tracing.stop({ path: tracePath });
      this.attach(`Playwright Trace saved: ${tracePath}`, 'text/plain');
    } else {
      // Save trace on success for full visibility
      const tracePath = path.resolve(process.cwd(), `traces/${scenarioName}-PASSED-${timestamp}.zip`);
      await context.tracing.stop({ path: tracePath });
      this.attach(`Playwright Trace saved: ${tracePath}`, 'text/plain');
    }
  } catch (err) {
    console.error('Error during After hook cleanup/trace collection:', err);
  } finally {
    // Clean up browser resources
    if (page && !page.isClosed()) {
      await page.close();
    }
    if (context) {
      await context.close();
    }
    if (browser) {
      await browser.close();
    }
  }
});
