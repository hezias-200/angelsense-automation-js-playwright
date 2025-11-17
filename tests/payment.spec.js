import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/checkout.js';
import { 
    getValidCheckoutData, 
    getValidCardData,
    getInvalidCardData 
} from '../utils/fixtures.js';
import { TestLogger } from '../utils/helpers.js';

/**
 * Test Suite: Payment Form Validation
 */

test.describe('Payment Form - Valid Card Tests', () => {
    let checkoutPage;
    let paymentPage;

    test.beforeEach(async ({ page }) => {
        TestLogger.info('=== Starting payment test ===');
        checkoutPage = new CheckoutPage(page);
                await checkoutPage.goto('https://www.angelsense.com/checkout/?add-to-cart=1450714');

        
        const validData = getValidCheckoutData();
        await checkoutPage.fillShippingForm(validData);
        TestLogger.formFill('Checkout Form', validData);
        
        paymentPage = await checkoutPage.continueToPayment();
        TestLogger.step('Navigated to payment page');
    });

    test('should accept valid credit card details', async ({ page }) => {
        const startTime = Date.now();
        TestLogger.step('Testing valid credit card');
        
        const cardData = getValidCardData();
        await paymentPage.fillCardDetails(cardData);
        TestLogger.info('Card details filled', { 
            cardNumber: cardData.validCardNumber.slice(-4) 
        });
        
        await paymentPage.submitOrder();
        await paymentPage.waitForPaymentProcessing();
        
        const hasError = await paymentPage.hasCardError();
        expect(hasError).toBe(false);
        
        const duration = (Date.now() - startTime) / 1000;
        TestLogger.result('Valid card acceptance', !hasError, duration);
    });

    test('should successfully complete order with valid data', async ({ page }) => {
        const startTime = Date.now();
        TestLogger.step('Testing complete order flow');
        
        const cardData = getValidCardData();
        await paymentPage.fillCardDetails(cardData);
        await paymentPage.submitOrder();
        await paymentPage.waitForPaymentProcessing();
        
        const isSuccessful = await paymentPage.isOrderSuccessful();
        expect(isSuccessful).toBe(true);
        
        const duration = (Date.now() - startTime) / 1000;
        TestLogger.result('Order completion', isSuccessful, duration);
    });
});

test.describe('Payment Form - Invalid Card Tests', () => {
    let checkoutPage;
    let paymentPage;

    test.beforeEach(async ({ page }) => {
        checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto('https://www.angelsense.com/checkout/?add-to-cart=1450714');
        
        const validData = getValidCheckoutData();
        await checkoutPage.fillShippingForm(validData);
        
        paymentPage = await checkoutPage.continueToPayment();
    });

    test('should reject invalid card number', async ({ page }) => {
        TestLogger.step('Testing invalid card number');
        
        const invalidCard = getInvalidCardData();
        await paymentPage.fillCardNumber(invalidCard.invalidCardNumber);
        await paymentPage.fillExpDate(getValidCardData().validExpDate);
        await paymentPage.fillCVC(getValidCardData().validCVC);
        
        TestLogger.validationError('cardNumber', invalidCard.invalidCardNumber);
        
        await paymentPage.submitOrder();
        
        const hasError = await paymentPage.hasCardError();
        expect(hasError).toBe(true);
        
        TestLogger.success('Invalid card number rejected correctly');
    });

    test('should reject expired card', async ({ page }) => {
        TestLogger.step('Testing expired card');
        
        const invalidCard = getInvalidCardData();
        await paymentPage.fillCardNumber(getValidCardData().validCardNumber);
        await paymentPage.fillExpDate(invalidCard.invalidExpDate);
        await paymentPage.fillCVC(getValidCardData().validCVC);
        
        TestLogger.validationError('expDate', invalidCard.invalidExpDate);
        
        await paymentPage.submitOrder();
        
        const hasError = await paymentPage.hasCardError();
        expect(hasError).toBe(true);
        
        TestLogger.success('Expired card rejected correctly');
    });
});

test.describe('Payment Form - Complete E2E Flow', () => {
    test('should complete full checkout to payment flow', async ({ page }) => {
        const startTime = Date.now();
        TestLogger.info('=== Starting E2E Flow Test ===');
        
        const checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto('https://www.angelsense.com/checkout/?add-to-cart=1450714');
        
        const checkoutData = getValidCheckoutData();
        await checkoutPage.fillShippingForm(checkoutData);
        TestLogger.step('Checkout form completed');
        
        const paymentPage = await checkoutPage.continueToPayment();
        TestLogger.step('Navigated to payment page');
        
        const cardData = getValidCardData();
        await paymentPage.fillCardDetails(cardData);
        TestLogger.step('Payment details entered');
        
        await paymentPage.submitOrder();
        await paymentPage.waitForPaymentProcessing();
        TestLogger.step('Order submitted');
        
        const isSuccessful = await paymentPage.isOrderSuccessful();
        expect(isSuccessful).toBe(true);
        
        const duration = (Date.now() - startTime) / 1000;
        TestLogger.result('E2E Flow', isSuccessful, duration);
        TestLogger.info('=== E2E Flow Test Completed ===');
    });
});