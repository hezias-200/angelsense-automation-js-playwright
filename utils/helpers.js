/**
 * Test Helper Utilities with Winston Logger
 */

import winston from 'winston';
import path from 'path';

// ============================================
// WINSTON LOGGER CONFIGURATION
// ============================================

const logDir = 'logs';

// Create Winston Logger
const winstonLogger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: winston.format.combine(
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        winston.format.errors({ stack: true }),
        winston.format.splat(),
        winston.format.json()
    ),
    defaultMeta: { service: 'playwright-automation' },
    transports: [
        // Error logs - separate file
        new winston.transports.File({ 
            filename: path.join(logDir, 'error.log'),
            level: 'error',
            maxsize: 5242880, // 5MB
            maxFiles: 5
        }),
        // All logs combined
        new winston.transports.File({ 
            filename: path.join(logDir, 'combined.log'),
            maxsize: 5242880, // 5MB
            maxFiles: 5
        }),
        // Console output (colorized for development)
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.printf(({ timestamp, level, message, ...meta }) => {
                    const metaStr = Object.keys(meta).length 
                        ? `\n${JSON.stringify(meta, null, 2)}` 
                        : '';
                    return `[${timestamp}] ${level}: ${message}${metaStr}`;
                })
            )
        })
    ]
});

// ============================================
// CUSTOM TEST LOGGER CLASS
// ============================================

export class TestLogger {
    /**
     * Info level log
     * @param {string} message - Log message
     * @param {Object} meta - Additional metadata
     */
    static info(message, meta = {}) {
        winstonLogger.info(message, meta);
    }

    /**
     * Error level log
     * @param {string} message - Error message
     * @param {Object} meta - Additional metadata
     */
    static error(message, meta = {}) {
        winstonLogger.error(message, meta);
    }

    /**
     * Warning level log
     * @param {string} message - Warning message
     * @param {Object} meta - Additional metadata
     */
    static warn(message, meta = {}) {
        winstonLogger.warn(message, meta);
    }

    /**
     * Debug level log (only shows if LOG_LEVEL=debug)
     * @param {string} message - Debug message
     * @param {Object} meta - Additional metadata
     */
    static debug(message, meta = {}) {
        winstonLogger.debug(message, meta);
    }

    /**
     * Test step log
     * @param {string} message - Step description
     * @param {Object} meta - Additional metadata
     */
    static step(message, meta = {}) {
        winstonLogger.info(`🧪 STEP: ${message}`, meta);
    }

    /**
     * Success log
     * @param {string} message - Success message
     * @param {Object} meta - Additional metadata
     */
    static success(message, meta = {}) {
        winstonLogger.info(`✅ SUCCESS: ${message}`, meta);
    }

    /**
     * Test result log
     * @param {string} testName - Name of the test
     * @param {boolean} passed - Whether test passed
     * @param {number} duration - Duration in seconds
     */
    static result(testName, passed, duration) {
        const emoji = passed ? '✅' : '❌';
        const level = passed ? 'info' : 'error';
        winstonLogger[level](`${emoji} ${testName}`, {
            testName,
            passed,
            duration,
            status: passed ? 'PASS' : 'FAIL'
        });
    }

    /**
     * Page navigation log
     * @param {string} url - URL navigated to
     * @param {number} loadTime - Load time in ms
     */
    static navigation(url, loadTime) {
        winstonLogger.info(`🌐 Navigated to: ${url}`, {
            url,
            loadTime,
            type: 'navigation'
        });
    }

    /**
     * Form fill log
     * @param {string} formName - Name of the form
     * @param {Object} fields - Fields that were filled
     */
    static formFill(formName, fields = {}) {
        winstonLogger.info(`📝 Filled form: ${formName}`, {
            formName,
            fields: Object.keys(fields),
            type: 'form-fill'
        });
    }

    /**
     * Validation error log
     * @param {string} field - Field with error
     * @param {string} errorMessage - Error message
     */
    static validationError(field, errorMessage) {
        winstonLogger.warn(`⚠️  Validation error on ${field}`, {
            field,
            errorMessage,
            type: 'validation-error'
        });
    }
}

// ============================================
// BACKWARD COMPATIBILITY
// ============================================

/**
 * Legacy function for backward compatibility
 * @param {string} step - Test step description
 */
export function logTestStep(step) {
    TestLogger.step(step);
}

// ============================================
// EXISTING HELPER FUNCTIONS
// ============================================

/**
 * Fill a form dynamically using data object and locators
 */
export async function fillForm(page, data, locators) {
    TestLogger.debug('Filling form', { fields: Object.keys(data) });
    
    for (const [key, value] of Object.entries(data)) {
        if (locators[key] && value !== undefined && value !== null) {
            await page.fill(locators[key], String(value));
        }
    }
    
    TestLogger.success('Form filled successfully');
}

/**
 * Wait for element with custom timeout and state
 */
export async function waitForElement(page, selector, state = 'visible', timeout = 10000) {
    TestLogger.debug(`Waiting for element: ${selector}`, { state, timeout });
    
    try {
        await page.waitForSelector(selector, { state, timeout });
        TestLogger.debug(`Element found: ${selector}`);
    } catch (error) {
        TestLogger.error(`Element not found: ${selector}`, { 
            selector, 
            state, 
            timeout,
            error: error.message 
        });
        throw error;
    }
}

/**
 * Get all error messages on the page
 */
export async function getAllErrors(page) {
    const errorElements = await page.locator('.error, .error-message, [class*="error"]').all();
    const errors = [];
    
    for (const element of errorElements) {
        const isVisible = await element.isVisible();
        if (isVisible) {
            const text = await element.textContent();
            errors.push(text.trim());
        }
    }
    
    if (errors.length > 0) {
        TestLogger.warn('Found validation errors', { 
            errorCount: errors.length,
            errors 
        });
    }
    
    return errors;
}

/**
 * Check if page has any validation errors
 */
export async function hasValidationErrors(page) {
    const errors = await getAllErrors(page);
    return errors.length > 0;
}

/**
 * Generate random string
 */
export function generateRandomString(length = 10) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/**
 * Generate random email
 */
export function generateRandomEmail() {
    const email = `test_${generateRandomString(8)}@example.com`;
    TestLogger.debug('Generated random email', { email });
    return email;
}

/**
 * Generate random phone number
 */
export function generateRandomPhone() {
    const phone = `05${Math.floor(10000000 + Math.random() * 90000000)}`;
    TestLogger.debug('Generated random phone', { phone });
    return phone;
}

/**
 * Get current timestamp
 */
export function getCurrentTimestamp() {
    return new Date().toISOString().replace('T', ' ').split('.')[0];
}

/**
 * Create test data with overrides
 */
export function createTestData(overrides = {}, defaults = {}) {
    return { ...defaults, ...overrides };
}

/**
 * Take screenshot with error handling
 */
export async function takeScreenshot(page, name) {
    try {
        const filename = `screenshots/${name}-${Date.now()}.png`;
        await page.screenshot({ path: filename, fullPage: true });
        TestLogger.info(`Screenshot saved: ${filename}`);
        return filename;
    } catch (error) {
        TestLogger.error('Failed to take screenshot', { 
            name, 
            error: error.message 
        });
    }
}

// Export Winston logger for advanced usage
export { winstonLogger };