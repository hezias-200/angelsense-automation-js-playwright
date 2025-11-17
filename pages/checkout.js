import { BasePage } from '../utils/basePage.js';
import locators from '../data/locators.json' assert { type: 'json' };

/**
 * CheckoutPage - Page Object for Checkout/Shipping Form
 * Handles all interactions with the checkout form
 */
export class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);

        // Locators from JSON file
        this.emailInput = locators.email;
        this.firstNameInput = locators.first_name;
        this.lastNameInput = locators.last_name;
        this.addressInput = locators.address;
        this.cityInput = locators.city;
        this.postcodeInput = locators.postcode;
        this.phoneInput = locators.phone;

        // Additional locators
        this.continueButton = '#continue-to-payment';
        this.errorMessage = '.error-message';
        this.successMessage = '.success-message';
    }

    /**
     * Navigate to checkout page
     * @param {string} url - Checkout URL (default from config)
     */
    async goto(url = '/checkout') {
        await super.goto(url);
    }


    /**
     * Fill email field
     * @param {string} email - Email address
     */
    async fillEmail(email) {
        await this.page.fill(this.emailInput, email);
    }


    /**
     * Fill first name field
     * @param {string} firstName - First name
     */
    async fillFirstName(firstName) {
        await this.page.fill(this.firstNameInput, firstName);
    }

    /**
     * Fill last name field
     * @param {string} lastName - Last name
     */
    async fillLastName(lastName) {
        await this.page.fill(this.lastNameInput, lastName);
    }

    /**
     * Fill address field
     * @param {string} address - Street address
     */
    async fillAddress(address) {
        await this.page.fill(this.addressInput, address);
    }

    /**
     * Fill city field
     * @param {string} city - City name
     */
    async fillCity(city) {
        await this.page.fill(this.cityInput, city);
    }

    /**
     * Fill postcode field
     * @param {string} postcode - Postal code
     */
    async fillPostcode(postcode) {
        await this.page.fill(this.postcodeInput, postcode);
    }

    /**
     * Fill phone field
     * @param {string} phone - Phone number
     */
    async fillPhone(phone) {
        await this.page.fill(this.phoneInput, phone);
    }

    // ============================================
    // High-level methods (Business logic)
    // ============================================

    /**
     * Fill entire shipping form with data object
     * @param {Object} data - Form data object
     */
    async fillShippingForm(data) {
        await this.fillEmail(data.email);
        await this.page.keyboard.press('Tab');

        await this.fillFirstName(data.first_name);
        await this.page.keyboard.press('Tab');

        await this.fillLastName(data.last_name);
        await this.page.keyboard.press('Tab');

        await this.fillAddress(data.address);
        await this.page.keyboard.press('Tab');

        await this.fillCity(data.city);
        await this.page.keyboard.press('Tab');


        await this.fillPostcode(data.postcode);
        await this.page.keyboard.press('Tab');

        await this.fillPhone(data.phone);
        await this.page.keyboard.press('Tab');

    }

    /**
     * Click continue to payment button
     * @returns {Promise<PaymentPage>} New PaymentPage instance
     */
    async continueToPayment() {
        await this.page.click(this.continueButton);
        const { PaymentPage } = await import('./PaymentPage.js');
        return new PaymentPage(this.page);
    }

    /**
     * Submit the form (trigger validation)
     */
    async submitForm() {
        await this.page.click(this.continueButton);
    }

    // ============================================
    // Validation & Assertion helpers
    // ============================================

    /**
     * Check if email field has error
     */
    async hasEmailError() {
        return await this.hasFieldError(this.emailInput);
    }

    /**
     * Check if first name field has error
     */
    async hasFirstNameError() {
        return await this.hasFieldError(this.firstNameInput);
    }

    /**
     * Check if last name field has error
     */
    async hasLastNameError() {
        return await this.hasFieldError(this.lastNameInput);
    }

    /**
     * Check if address field has error
     */
    async hasAddressError() {
        return await this.hasFieldError(this.addressInput);
    }

    /**
     * Check if postcode field has error
     */
    async hasPostcodeError() {
        return await this.hasFieldError(this.postcodeInput);
    }

    /**
     * Check if phone field has error
     */
    async hasPhoneError() {
        return await this.hasFieldError(this.phoneInput);
    }

    /**
     * Get field value
     */
    async getFieldValue(fieldName) {
        const fieldMap = {
            'email': this.emailInput,
            'first_name': this.firstNameInput,
            'last_name': this.lastNameInput,
            'address': this.addressInput,
            'city': this.cityInput,
            'postcode': this.postcodeInput,
            'phone': this.phoneInput
        };

        const selector = fieldMap[fieldName];
        return await this.page.inputValue(selector);
    }

    /**
     * Clear all form fields
     */
    async clearForm() {
        await this.page.fill(this.emailInput, '');
        await this.page.fill(this.firstNameInput, '');
        await this.page.fill(this.lastNameInput, '');
        await this.page.fill(this.addressInput, '');
        await this.page.fill(this.cityInput, '');
        await this.page.fill(this.postcodeInput, '');
        await this.page.fill(this.phoneInput, '');
    }

    /**
     * Check if form is valid (no errors shown)
     */
    async isFormValid() {
        const hasAnyError = await this.isElementVisible('.error');
        return !hasAnyError;
    }
}

