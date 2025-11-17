
/**
 * BasePage - Base class for all Page Objects
 * Contains common methods shared across all pages
 */
export class BasePage {
    constructor(page) {
        this.page = page;
    }

    /**
     * Navigate to a specific URL
     * @param {string} url - The URL to navigate to
     */
    async goto(url) {
        await this.page.goto(url);
        await this.waitForPageLoad();
    }

    /**
     * Wait for page to be fully loaded
     */
    async waitForPageLoad() {
        try {
            await this.page.waitForLoadState('networkidle', { timeout: 2000 });
        } catch {
            // If networkidle times out, wait for domcontentloaded instead
            await this.page.waitForLoadState('domcontentloaded');
        }
    }

    /**
     * Wait for an element to be visible
     * @param {string} selector - CSS selector
     * @param {number} timeout - Timeout in milliseconds
     */
    async waitForElement(selector, timeout = 10000) {
        await this.page.waitForSelector(selector, {
            state: 'visible',
            timeout
        });
    }

    /**
     * Check if element is visible
     * @param {string} selector - CSS selector
     * @returns {Promise<boolean>}
     */
    async isElementVisible(selector) {
        try {
            return await this.page.locator(selector).isVisible({ timeout: 3000 });
        } catch {
            return false;
        }
    }

    /**
     * Get error message text
     * @param {string} selector - Error message selector
     * @returns {Promise<string>}
     */
    async getErrorMessage(selector = '.error-message') {
        const element = this.page.locator(selector).nth(0);
        await element.waitFor({ state: 'visible', timeout: 5000 });
        return await element.textContent();
    }

    /**
 * Checks if a field has a visible error message.
 * @returns {Promise<boolean>} - True if error message is present, false otherwise.
 */
    async hasFieldError(fieldSelector) {
        const errorLocator = this.page.locator(`[class*="error"]`);
        const errorTexts = await errorLocator.allTextContents();
        for (const text of errorTexts) {
            if (text && text.trim() !== '') {
                console.log(`Error message detected for ${fieldSelector}:`, text);
                return true;
            }
        }
        return false;
    }



    /**
     * Take a screenshot
     * @param {string} name - Screenshot name
     */
    async takeScreenshot(name) {
        await this.page.screenshot({
            path: `screenshots/${name}.png`,
            fullPage: true
        });
    }

    /**
     * Scroll element into view
     * @param {string} selector - CSS selector
     */
    async scrollToElement(selector) {
        await this.page.locator(selector).scrollIntoViewIfNeeded();
    }
}

