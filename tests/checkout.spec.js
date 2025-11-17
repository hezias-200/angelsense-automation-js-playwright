import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/checkout.js';
import { 
    getValidCheckoutData, 
    getInvalidEmails, 
    getInvalidPhones,
    getInvalidPostcodes,
    getCheckoutDataWithInvalidField 
} from '../utils/fixtures.js';
import { TestLogger, hasValidationErrors } from '../utils/helpers.js';

/**
 * Test Suite: Checkout Form Validation
 */

test.describe('Checkout Form - Positive Scenarios', () => {
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        TestLogger.info('=== Starting new test ===');
        checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto('https://www.angelsense.com/checkout/?add-to-cart=1450714');
    });

    test('should successfully fill form with valid data', async ({ page }) => {
        const startTime = Date.now();
        TestLogger.step('Filling form with valid data');
        
        const validData = getValidCheckoutData();
        await checkoutPage.fillShippingForm(validData);
        
        TestLogger.formFill('Checkout Form', validData);
        
        expect(await checkoutPage.getFieldValue('email')).toBe(validData.email);
        expect(await checkoutPage.getFieldValue('first_name')).toBe(validData.first_name);
        
        const duration = (Date.now() - startTime) / 1000;
        TestLogger.result('Fill valid form', true, duration);
    });

    test('should allow form submission with valid data', async ({ page }) => {
        const startTime = Date.now();
        TestLogger.step('Testing form submission with valid data');
        
        const validData = getValidCheckoutData();
        await checkoutPage.fillShippingForm(validData);
        await checkoutPage.submitForm();
        
        const hasErrors = await hasValidationErrors(page);
        expect(hasErrors).toBe(false);
        
        const duration = (Date.now() - startTime) / 1000;
        TestLogger.result('Valid form submission', !hasErrors, duration);
    });
});

test.describe('Checkout Form - Email Validation', () => {
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto('https://www.angelsense.com/checkout/?add-to-cart=1450714');
    });

    const invalidEmails = getInvalidEmails();
    
    for (const [index, invalidEmail] of invalidEmails.entries()) {
        test(`should reject invalid email #${index + 1}: "${invalidEmail}"`, async ({ page }) => {
            TestLogger.step(`Testing invalid email: ${invalidEmail}`);
            
            const testData = getCheckoutDataWithInvalidField('email', invalidEmail);
            await checkoutPage.fillShippingForm(testData);
            //await checkoutPage.submitForm();
            
            const hasError = await checkoutPage.hasEmailError();
            
            if (hasError) {
                TestLogger.validationError('email', invalidEmail);
            }
            
            expect(hasError).toBe(true);
            TestLogger.success(`Email validation working for: ${invalidEmail}`);
        });
    }
});

test.describe('Checkout Form - Phone Validation', () => {
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto('https://www.angelsense.com/checkout/?add-to-cart=1450714');
    });

    const invalidPhones = getInvalidPhones();
    
    for (const [index, invalidPhone] of invalidPhones.entries()) {
        test(`should reject invalid phone #${index + 1}: "${invalidPhone}"`, async ({ page }) => {
            TestLogger.step(`Testing invalid phone: ${invalidPhone}`);
            
            const testData = getCheckoutDataWithInvalidField('phone', invalidPhone);
            await checkoutPage.fillShippingForm(testData);
           // await checkoutPage.submitForm();
            
            const hasError = await checkoutPage.hasPhoneError();
            
            if (hasError) {
                TestLogger.validationError('phone', invalidPhone);
            }
            TestLogger.result(`Phone validation for "${invalidPhone}"`, hasError);
            
            
            expect(hasError).toBe(true);
            TestLogger.success(`Phone validation working for: ${invalidPhone}`);
        });
    }
});

test.describe('Checkout Form - Postcode Validation', () => {
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto('https://www.angelsense.com/checkout/?add-to-cart=1450714');
    });

    const invalidPostcodes = getInvalidPostcodes();
    
    for (const [index, invalidPostcode] of invalidPostcodes.entries()) {
        test(`should reject invalid postcode #${index + 1}: "${invalidPostcode}"`, async ({ page }) => {
            TestLogger.step(`Testing invalid postcode: ${invalidPostcode}`);
            
            const testData = getCheckoutDataWithInvalidField('postcode', invalidPostcode);
            await checkoutPage.fillShippingForm(testData);
            //await checkoutPage.submitForm();
            
            const hasError = await checkoutPage.hasPostcodeError();
            
            if (hasError) {
                TestLogger.validationError('postcode', invalidPostcode);
            }
            TestLogger.result(`Postcode validation for "${invalidPostcode}"`, hasError);
            
            expect(hasError).toBe(true);
            TestLogger.success(`Postcode validation working for: ${invalidPostcode}`);
        });
    }
});