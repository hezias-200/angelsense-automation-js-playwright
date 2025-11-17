import { BasePage } from './../utils/basePage';
import locators from '../data/locators.json' assert { type: 'json' };

/**
 * PaymentPage - Page Object for Payment Form
 * Handles credit card payment interactions
 */
export class PaymentPage extends BasePage {
    constructor(page) {
        super(page);
        
        // Card detail locators from JSON
        this.cardNumberInput = locators.cardDetails.cardNumber;
        this.expDateInput = locators.cardDetails.expDate;
        this.cvcInput = locators.cardDetails.cvc;
        
        // Additional locators
        this.submitButton = '#submit-order';
        this.cardError = '.card-error';
        this.successMessage = '.order-success';
    }

    /**
     * Navigate to payment page
     */
    async goto(url = '/payment') {
        await super.goto(url);
    }

    /**
     * Fill card number
     */
    async fillCardNumber(cardNumber) {
        const frameLocator = this.page.frameLocator('iframe[name*="card"]').first();
        const cardInput = frameLocator.locator(this.cardNumberInput).first();
        
        try {
            await cardInput.fill(cardNumber, { timeout: 3000 });
        } catch {
            await this.page.fill(this.cardNumberInput, cardNumber);
        }
    }

    /**
     * Fill expiration date
     */
    async fillExpDate(expDate) {
        const frameLocator = this.page.frameLocator('iframe[name*="card"]').first();
        const expInput = frameLocator.locator(this.expDateInput).first();
        
        try {
            await expInput.fill(expDate, { timeout: 3000 });
        } catch {
            await this.page.fill(this.expDateInput, expDate);
        }
    }

    /**
     * Fill CVC/CVV code
     */
    async fillCVC(cvc) {
        const frameLocator = this.page.frameLocator('iframe[name*="card"]').first();
        const cvcInput = frameLocator.locator(this.cvcInput).first();
        
        try {
            await cvcInput.fill(cvc, { timeout: 3000 });
        } catch {
            await this.page.fill(this.cvcInput, cvc);
        }
    }

    /**
     * Fill complete card details
     */
    async fillCardDetails(cardData) {
        await this.fillCardNumber(cardData.validCardNumber);
        await this.fillExpDate(cardData.validExpDate);
        await this.fillCVC(cardData.validCVC);
    }

    /**
     * Submit payment/order
     */
    async submitOrder() {
        await this.page.click(this.submitButton);
        await this.waitForPageLoad();
    }

    /**
     * Check if card error is visible
     */
    async hasCardError() {
        return await this.isElementVisible(this.cardError);
    }

    /**
     * Check if order was successful
     */
    async isOrderSuccessful() {
        return await this.isElementVisible(this.successMessage);
    }

    /**
     * Wait for payment processing
     */
    async waitForPaymentProcessing(timeout = 30000) {
        await this.page.waitForLoadState('networkidle', { timeout });
    }
}

