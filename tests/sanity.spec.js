// const { test } = require('@playwright/test');
// const { TestContext } = require('../core/testContext');
// const { Checkout } = require('../pages/checkout');

// let testContext;

// test.beforeAll(async () => {
//   testContext = new TestContext();
//   await testContext.initialize();
// });

// test.afterAll(async () => {
//   if (testContext) {
//     await testContext.cleanup();
//   }
// });

// test('Validation Checkout  ', async () => {
//   test.setTimeout(0); 
//   const logger = testContext.logger;

//   logger.info('Starting Simplified  Test Suite');

//   try {
//     const testResults = {};
//     const overallStartTime = Date.now();

//     // Run tests sequentially
//     testResults.checkoutPage = await new Checkout().run(testContext);
    
//     const overallEndTime = Date.now();
//     const totalDuration = overallEndTime - overallStartTime;

//     logger.info('All tests completed successfully', {
//       totalDuration: `${totalDuration}ms`,
//       testResults: Object.values(testResults).map(result => ({
//         name: result.name,
//         duration: result.duration,
//         success: result.success
//       }))
//     });

//   } catch (error) {
//     logger.error('Test suite failed', { error: error.message });
//     throw error;
//   }
// });